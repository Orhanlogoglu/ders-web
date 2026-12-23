// `skatersPush` sahnesi (11. sınıf, Newton'ın Hareket Yasaları): buzda birbirini iten iki patenci (3. yasa, 2. yasa).
// Swift: FizikKit/.../Animations/SkatersPush.swift (model) + FizikDers/.../Views/Animations/SkatersPushView.swift (çizim).
// Görsel stil: mavi teknik çizim (anim/teknikCizim.js, 2026-12-23); model, evreler ve sayılar değişmedi.
import { nicelikTR } from "../anim/cizim.js";
import { TC, zemin, kalem, ok as tcOk, alfaRenk, tebesir, tebesirCiz } from "../anim/teknikCizim.js";
// Yazı tebeşir dokulu: renk desene çevrilir.
const yaz = (c, metin, x, y, sec = {}) => duzYaz(c, metin, x, y, { ...sec, renk: tebesir(c, sec.renk ?? TC.cizgi, "yazi") });
const okCiz = (c, x0, y0, x1, y1, { renk = TC.kuvvet, kalinlik = 4 } = {}) => tcOk(c, x0, y0, x1, y1, renk, kalinlik * 0.8);
import { pencere, sirali, yumusat, yaz as duzYaz, olc, daire, patenKolEgik, grupCiz } from "./_kuvvet.js";

// ---------- Model (SkatersPush.swift) ----------
const KUTLE = { a: 60, b: 30 }, YON = { a: -1, b: 1 }, TEMAS_KUVVETI = 120, TEMAS_SURESI = 0.5, KAYMA_SURESI = 1, OYNATMA = 0.25;
const toplamSure = TEMAS_SURESI + KAYMA_SURESI;
const kisit = (t) => (Number.isFinite(t) ? Math.min(Math.max(t, 0), toplamSure) : 0);
const ivme = (s) => TEMAS_KUVVETI / KUTLE[s];
const sonHiz = (s) => ivme(s) * TEMAS_SURESI;
const temasta = (t) => kisit(t) <= TEMAS_SURESI + 1e-9;
const hizB = (s, t) => ivme(s) * Math.min(kisit(t), TEMAS_SURESI);
const yol = (s, t) => { const x = kisit(t), it = Math.min(x, TEMAS_SURESI); return 0.5 * ivme(s) * it * it + sonHiz(s) * Math.max(x - TEMAS_SURESI, 0); };
const kuvvetOn = (s, t) => (temasta(t) ? YON[s] * TEMAS_KUVVETI : 0);
const temasAcilmasi = yol("a", TEMAS_SURESI) + yol("b", TEMAS_SURESI);
const SATIRLAR = ["mass", "force", "acceleration", "speed"];
const oran = (r) => ({ mass: KUTLE.a / KUTLE.b, force: 1, acceleration: ivme("a") / ivme("b"), speed: sonHiz("a") / sonHiz("b") })[r];
function tamOran(v) {
  if (!(Number.isFinite(v) && v > 0)) return null;
  for (let sag = 1; sag <= 9; sag++) { const sol = v * sag; if (Math.abs(sol - Math.round(sol)) < 1e-9 && Math.round(sol) >= 1) return [Math.round(sol), sag]; }
  return null;
}

function durum(kare) {
  const it = kare.ilerleme("push"), kay = kare.ilerleme("glide");
  const zaman = it * TEMAS_SURESI + kay * KAYMA_SURESI;
  const itiyor = kare.basladi("forces");
  const kA = itiyor ? kuvvetOn("a", zaman) : 0, kB = itiyor ? kuvvetOn("b", zaman) : 0;
  const kuvv = kare.ilerleme("forces"), denge = kare.ilerleme("balance"), oranE = kare.ilerleme("ratio");
  return {
    zaman, yerA: YON.a * yol("a", zaman), yerB: YON.b * yol("b", zaman), hizA: YON.a * hizB("a", zaman), hizB: YON.b * hizB("b", zaman),
    kuvvetA: kA, kuvvetB: kB, ivmeA: kA / KUTLE.a, ivmeB: kB / KUTLE.b, temasta: temasta(zaman),
    gorunum: pencere(kare.ilerleme("setup"), 0, 0.6), kuvvetOklari: pencere(kuvv, 0, 0.45), kuvvetSatiri: pencere(kuvv, 0.45, 0.8),
    hayaletYuksel: pencere(denge, 0, 0.09), soru: pencere(denge, 0.05, 0.14), capraz: pencere(denge, 0.16, 0.25),
    hayaletDon: pencere(denge, 0.76, 0.86), hukum: pencere(denge, 0.86, 0.97),
    hareketOklari: pencere(it, 0, 0.12), temasSonrasi: pencere(kay, 0, 0.1), kolGevse: pencere(kay, 0, 0.1),
    oranlar: SATIRLAR.map((_, i) => sirali(oranE, i, SATIRLAR.length, 0.35, 0, 0.6)), vurgu: pencere(oranE, 0.65, 0.95),
  };
}

// ---------- Çizim (SkatersPushView.swift) ----------
const C = { kuvvet: TC.kuvvet, hiz: TC.hiz, ivme: TC.ivme, ink: TC.cizgi, ikincil: TC.soluk, uzakta: TC.cisim };
const KENAR_X = 12, KENAR_Y = 10, YAZI_ARA = 6, KUYRUK_ARA = 3, TAHTA_YUK = 34, TAHTA_ARA = 8, YANSIMA_DER = 20, NOKTA_YARI = 6, CAPRAZ_YARI = 18;
const N_METRE = 0.01, A_METRE = 0.35, V_METRE = 1.0, KUVVET_SERIDI = 0.62, IVME_SERIDI = 0.46, HIZ_SERIDI = 0.30;
const BIRIM_BOY = 152, B_ORAN = 0.8, GEVSEK_ERISIM = 0.5, GEVSEK_EGIM = 52, AVUC_KAYMA = 4, BAS_X = 5;
const ON_OMUZ = [9, -115];
const onEl = (r) => [31 + 20 * r, -109 + 7 * r];
const yazOpt = { kalin: true };

function arkaKenar(yuk) {
  const o = [[16, -23.6], [24, -20.7], [32, -17.8], [40, -16.35], [48, -15.25], [56, -14.15], [64, -13.1], [72, -12.85], [80, -12.3], [88, -13.1], [96, -14.45], [104, -14.8], [112, -14.3], [120, -13.0]];
  if (!(yuk > o[0][0])) return o[0][1];
  for (let i = 0; i < o.length - 1; i++) {
    const [h0, x0] = o[i], [h1, x1] = o[i + 1];
    if (yuk <= h1) return x0 + (x1 - x0) * (yuk - h0) / (h1 - h0);
  }
  return o[o.length - 1][1];
}
function temasDurusu(erisim) {
  const sA = 1, sB = B_ORAN, om = ON_OMUZ, el = onEl(erisim);
  const dx = el[0] + AVUC_KAYMA - om[0], dy = el[1] - om[1];
  const a = (sA + sB) * dx, b = (sA - sB) * dy, c = -(sA - sB) * om[1];
  const phi = Math.asin(Math.min(c / Math.max(Math.hypot(a, b), 1e-9), 1)) - Math.atan2(b, a);
  const cs = Math.cos(phi), sn = Math.sin(phi);
  return { egim: phi * 180 / Math.PI, uA: sA * (om[0] + dx * cs - dy * sn + AVUC_KAYMA), uB: sB * (om[0] + dx * cs + dy * sn + AVUC_KAYMA), aralik: 0 };
}
const durusAralik = (r) => { const d = temasDurusu(r); return d.uA + d.uB; };
function temasErisimi(aralik) {
  let alt = 0, ust = 1;
  for (let i = 0; i < 24; i++) { const o = (alt + ust) / 2; if (durusAralik(o) < aralik) alt = o; else ust = o; }
  return (alt + ust) / 2;
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare);
  const gor = yumusat(d.gorunum);
  const bas24 = { boyut: 24, kalin: false, agirlik: 600 };
  const baslikYuk = olc(ctx, "Dengeler mi?", bas24).y, notYuk = 24, adYuk = 24;
  const rowFont = { kalin: false, agirlik: 600 };
  const satirAdim = olc(ctx, "60 kg", rowFont).y + 1;
  const baslikY = KENAR_Y + baslikYuk / 2, notY = baslikY + baslikYuk / 2 + 6 + notYuk / 2, adY = notY + notYuk / 2 + 10 + adYuk / 2;
  const adAlt = adY + adYuk / 2, buzUstY = adAlt + TAHTA_ARA + TAHTA_YUK;
  const satirSayisi = SATIRLAR.length;
  const tabloUst = h - 6 - satirSayisi * satirAdim, cizgiY = tabloUst - 3, zeminY = cizgiY - YANSIMA_DER, basUst = adAlt + 6;

  // Yatay ölçek
  const bukuk = temasDurusu(0), duz = temasDurusu(1);
  const birimMetre = (durusAralik(1) - durusAralik(0)) / temasAcilmasi;
  const olcekler = [1, B_ORAN];
  const hizArka = olcekler.map((o) => -arkaKenar(HIZ_SERIDI * BIRIM_BOY / o) * o);
  const solErisim = yol("a", toplamSure) + sonHiz("a") * V_METRE, sagErisim = yol("b", toplamSure) + sonHiz("b") * V_METRE;
  const geometrik = (solErisim + sagErisim) * birimMetre + durusAralik(0) + hizArka[0] + hizArka[1];
  const sonYazi = ["a", "b"].map((s) => olc(ctx, nicelikTR(sonHiz(s), "m/s", 2)).g);
  const yazisal = 2 * (KUYRUK_ARA + YAZI_ARA) + sonYazi[0] + sonYazi[1];
  const olcek = Math.max(Math.min((zeminY - basUst) / BIRIM_BOY, (w - 2 * KENAR_X - yazisal) / geometrik), 0.05);
  const ptMetre = birimMetre * olcek, kullanilan = geometrik * olcek + yazisal;
  const baslaA = KENAR_X + (w - 2 * KENAR_X - kullanilan) / 2 + sonYazi[0] + YAZI_ARA + solErisim * ptMetre + KUYRUK_ARA + hizArka[0] * olcek;
  const baslaB = baslaA + durusAralik(0) * olcek;
  const boylar = olcekler.map((o) => BIRIM_BOY * olcek * o);
  const ayak = [baslaA + ptMetre * d.yerA, baslaB + ptMetre * d.yerB], bakislar = [1, -1];

  // Duruş
  let erisim, egimler;
  if (d.temasta) {
    erisim = temasErisimi((ayak[1] - ayak[0]) / olcek);
    const e = temasDurusu(erisim).egim; egimler = [e, -e];
  } else {
    const g = yumusat(d.kolGevse);
    erisim = 1 + (GEVSEK_ERISIM - 1) * g;
    egimler = [duz.egim, -duz.egim].map((e) => e + (GEVSEK_EGIM - e) * g);
  }
  const posel = { armReach: erisim, kneeBend: 0.4, lean: 0 };

  // Pist
  zemin(ctx, w, h);
  kalem(ctx, [[KENAR_X, zeminY], [w - KENAR_X, zeminY]], TC.cizgi, 2); // buz yüzeyi
  for (let x = KENAR_X + 8; x < w - KENAR_X; x += 16) kalem(ctx, [[x, zeminY + 2], [x - 6, zeminY + 8]], alfaRenk(TC.cizgi, 0.35), 1);

  // Tablo
  ctx.beginPath(); ctx.moveTo(KENAR_X, cizgiY); ctx.lineTo(w - KENAR_X, cizgiY);
  ctx.lineCap = "butt"; tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.4), 1);
  tablo(ctx, w, tabloUst, satirAdim, d, rowFont);

  // Patenciler
  if (gor > 0) {
    // Silüetler teknik çizimde tek renk: ayrı katmanda çizilip beyaza boyanır.
    grupCiz(ctx, 0, 0, w, h, gor, 0, (c) => {
      for (let i = 0; i < 2; i++) patenKolEgik(c, ayak[i], zeminY, boylar[i], bakislar[i], posel, egimler[i]);
      c.globalCompositeOperation = "source-in"; c.fillStyle = tebesir(c, TC.soluk, "yazi"); c.fillRect(0, 0, w, h);
    });
  }

  // Oklar
  const seritler = [KUVVET_SERIDI, IVME_SERIDI, HIZ_SERIDI].map((k) => zeminY - k * boylar[0]);
  const kuyruk = (i, serit) => {
    const bir = boylar[i] / BIRIM_BOY, geri = arkaKenar((zeminY - serit) / bir) * bir - KUYRUK_ARA;
    return [ayak[i] + bakislar[i] * geri, serit];
  };
  const kuvvetler = [d.kuvvetA, d.kuvvetB], ivmeler = [d.ivmeA, d.ivmeB], hizlar = [d.hizA, d.hizB];
  const kuvvetEtiket = ["−F", "F"], hizMetin = [d.hizA, d.hizB].map((v) => nicelikTR(Math.abs(v), "m/s", 2));
  const kuvvetGos = yumusat(d.kuvvetOklari), hareketGos = yumusat(d.hareketOklari);
  for (let i = 0; i < 2; i++) {
    const vek = [
      [kuvvetler[i] * N_METRE, kuvvetGos, seritler[0], C.kuvvet, kuvvetEtiket[i]],
      [ivmeler[i] * A_METRE, hareketGos, seritler[1], C.ivme, "a"],
      [hizlar[i] * V_METRE, 1, seritler[2], C.hiz, hizMetin[i]],
    ];
    for (const [metre, gos, serit, renk, etiket] of vek) {
      if (!(gos > 0 && Math.abs(metre) > 1e-9)) continue;
      const uz = ptMetre * metre * gos;
      if (!(Math.abs(uz) > 8)) continue;
      const [bx, by] = kuyruk(i, serit), ux = bx + uz;
      okCiz(ctx, bx, by, ux, by, { renk });
      const dis = uz < 0 ? -1 : 1;
      yaz(ctx, etiket, ux + dis * YAZI_ARA, by, { renk, bag: [dis < 0 ? 1 : 0, 0.5], opaklik: gos });
    }
  }

  // Adlar
  if (gor > 0) {
    const adlar = ["A · " + nicelikTR(KUTLE.a, "kg", 0), "B · " + nicelikTR(KUTLE.b, "kg", 0)];
    const gen = adlar.map((a) => olc(ctx, a).g);
    let merkez = [0, 1].map((i) => ayak[i] + bakislar[i] * BAS_X * olcek * (boylar[i] / boylar[0]));
    const gerek = (gen[0] + gen[1]) / 2 + 16;
    if (merkez[1] - merkez[0] < gerek) { const orta = (merkez[0] + merkez[1]) / 2; merkez = [orta - gerek / 2, orta + gerek / 2]; }
    merkez[0] = Math.max(merkez[0], KENAR_X + gen[0] / 2); merkez[1] = Math.min(merkez[1], w - KENAR_X - gen[1] / 2);
    for (let i = 0; i < 2; i++) yaz(ctx, adlar[i], merkez[i], adY, { renk: C.uzakta, opaklik: gor });
    yaz(ctx, "×¼ yavaş", w - KENAR_X, notY, { kalin: false, renk: C.uzakta, bag: [1, 0.5], opaklik: 0.85 * gor });
  }

  // Sayaç
  if (hareketGos > 0) {
    const temas = Math.min(d.zaman, TEMAS_SURESI);
    yaz(ctx, "temas süresi *t* = " + nicelikTR(temas, "s", 2), KENAR_X, notY, { kalin: false, renk: C.uzakta, bag: [0, 0.5], opaklik: 0.85 * hareketGos });
  }

  // Yanılgı
  const yuksel = yumusat(d.hayaletYuksel), don = yumusat(d.hayaletDon);
  const bulus = [baslaA + bukuk.uA * olcek, baslikY];
  const kuvvetUz = ptMetre * TEMAS_KUVVETI * N_METRE;
  const hayEtiket = ["−F", "F"], hayGen = hayEtiket.map((e) => olc(ctx, e).g);
  if (d.hayaletYuksel > 0 && d.hayaletDon < 1) {
    const kaldir = yuksel * (1 - don);
    for (let i = 0; i < 2; i++) {
      const yonu = i === 0 ? -1 : 1, ev = kuyruk(i, seritler[0]);
      const bx = ev[0] + (bulus[0] - ev[0]) * kaldir, by = ev[1] + (bulus[1] - ev[1]) * kaldir, ux = bx + yonu * kuvvetUz;
      okCiz(ctx, bx, by, ux, by, { renk: C.kuvvet });
      yaz(ctx, hayEtiket[i], ux + yonu * YAZI_ARA, by, { renk: C.uzakta, bag: [i === 0 ? 1 : 0, 0.5], opaklik: kaldir });
    }
    ctx.save(); ctx.globalAlpha = kaldir; daire(ctx, bulus[0], bulus[1], NOKTA_YARI); ctx.fillStyle = C.uzakta; ctx.fill(); ctx.restore();
  }
  const soruGos = yumusat(d.soru) * (1 - don);
  if (soruGos > 0) {
    const sg = olc(ctx, "Dengeler mi?", bas24).g;
    const sag = bulus[0] + kuvvetUz + YAZI_ARA + hayGen[1] + 18;
    if (sag + sg <= w - KENAR_X) yaz(ctx, "Dengeler mi?", sag, baslikY, { ...bas24, renk: C.uzakta, bag: [0, 0.5], opaklik: soruGos });
    else yaz(ctx, "Dengeler mi?", bulus[0] - kuvvetUz - YAZI_ARA - hayGen[0] - 18, baslikY, { ...bas24, renk: C.uzakta, bag: [1, 0.5], opaklik: soruGos });
  }
  if (d.capraz > 0 && don < 1) capraz(ctx, bulus, CAPRAZ_YARI, d.capraz, C.uzakta, 1 - don);
  const hukumGos = yumusat(d.hukum);
  if (hukumGos > 0) {
    const m = "Dengelemez: biri A'ya, biri B'ye etki eder";
    const secenek = [bas24, { boyut: 20, kalin: false, agirlik: 600 }];
    const sec = secenek.find((o) => olc(ctx, m, o).g <= w - 2 * KENAR_X) ?? secenek[1];
    yaz(ctx, m, w / 2, baslikY, { ...sec, renk: C.uzakta, opaklik: hukumGos });
  }
}

function capraz(c, m, yari, ilerleme, renk, opak) {
  const cizgiler = [[[m[0] - yari, m[1] - yari], [m[0] + yari, m[1] + yari]], [[m[0] + yari, m[1] - yari], [m[0] - yari, m[1] + yari]]];
  c.save(); c.globalAlpha = opak;
  cizgiler.forEach(([a, b], k) => {
    const g = yumusat(Math.min(Math.max(ilerleme * 2 - k, 0), 1));
    if (!(g > 0)) return;
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g);
    c.lineCap = "round"; tebesirCiz(c, renk, 5);
  });
  c.restore();
}

function tablo(c, w, ust, adim, d, rowFont) {
  const satirY = (i) => ust + adim * (i + 0.5);
  const NOT = ["temas", "sürerken"], noteOpt = { kalin: false };
  const adlar = ["*m*", "*F*", "*a* = *F*/*m*", "*v* = *a*·*t*"];
  const degerler = [
    ["a", "b"].map((s) => nicelikTR(KUTLE[s], "kg", 0)),
    ["a", "b"].map(() => nicelikTR(TEMAS_KUVVETI, "N", 0)),
    ["a", "b"].map((s) => nicelikTR(ivme(s), "m/s²", 2)),
    [d.hizA, d.hizB].map((v) => nicelikTR(Math.abs(v), "m/s", 2)),
  ];
  const sablonlar = ["60 kg", "120 N", "4 m/s²", "0,88 m/s"];
  const oranlar = SATIRLAR.map((r) => { const t = tamOran(oran(r)); return t ? `${t[0]} : ${t[1]}` : ""; });
  const notGen = Math.max(...NOT.map((m) => olc(c, m, noteOpt).g)), ayracGen = 8;
  const adGen = Math.max(...adlar.map((m) => olc(c, m, rowFont).g));
  const harfGen = Math.max(...["A", "B"].map((m) => olc(c, m).g));
  const kutleGen = Math.max(...degerler[0].map((m) => olc(c, m, rowFont).g));
  const degerGen = Math.max(Math.max(...sablonlar.map((m) => olc(c, m, rowFont).g)), harfGen + 6 + kutleGen);
  const oranKutu = Math.max(...oranlar.map((m) => olc(c, m, { kalin: false, agirlik: 800 }).g)) + 16;
  const araliklar = [6, 10, 16, 20, 16], sabit = notGen + ayracGen + adGen + 2 * degerGen + oranKutu, oda = w - 2 * KENAR_X;
  const sik = Math.min(1, Math.max(0.4, (oda - sabit) / araliklar.reduce((a, b) => a + b, 0)));
  const ar = araliklar.map((a) => a * sik), toplam = sabit + ar.reduce((a, b) => a + b, 0);
  const sol = Math.max(KENAR_X, (w - toplam) / 2), ayracX = sol + notGen + ar[0], adX = ayracX + ayracGen + ar[1];
  const degerSag = [adX + adGen + ar[2] + degerGen, adX + adGen + ar[2] + 2 * degerGen + ar[3]], oranX = degerSag[1] + ar[4] + oranKutu / 2;

  const renkler = [C.ink, C.kuvvet, C.ivme, C.hiz];
  const sonuk = 1 - 0.45 * yumusat(d.temasSonrasi);
  const gos = [yumusat(d.gorunum), yumusat(d.kuvvetSatiri) * sonuk, yumusat(d.hareketOklari) * sonuk, yumusat(d.hareketOklari)];
  for (let r = 0; r < SATIRLAR.length; r++) {
    if (!(gos[r] > 0)) continue;
    const y = satirY(r);
    yaz(c, adlar[r], adX, y, { ...rowFont, renk: renkler[r], bag: [0, 0.5], opaklik: gos[r] });
    for (let i = 0; i < 2; i++) {
      if (r === 0) yaz(c, ["A", "B"][i], degerSag[i] - degerGen, y, { renk: C.ink, bag: [0, 0.5], opaklik: gos[r] });
      yaz(c, degerler[r][i], degerSag[i], y, { ...rowFont, renk: renkler[r], bag: [1, 0.5], opaklik: gos[r] });
    }
  }

  const notGos = yumusat(d.temasSonrasi);
  if (notGos > 0) {
    const ust2 = satirY(1) - adim / 2 + 3, alt2 = satirY(2) + adim / 2 - 3;
    c.save(); c.globalAlpha = notGos;
    c.beginPath(); c.moveTo(ayracX + ayracGen, ust2); c.lineTo(ayracX, ust2); c.lineTo(ayracX, alt2); c.lineTo(ayracX + ayracGen, alt2);
    c.lineCap = "round"; c.lineJoin = "round"; tebesirCiz(c, C.ikincil, 2);
    c.restore();
    NOT.forEach((k, i) => yaz(c, k, ayracX - ar[0], satirY(1 + i), { kalin: false, renk: C.ikincil, bag: [1, 0.5], opaklik: notGos }));
  }

  const vurgu = yumusat(d.vurgu);
  oranlar.forEach((m, r) => {
    const g = yumusat(d.oranlar[r]);
    if (!(g > 0)) return;
    const y = satirY(r), gen = olc(c, m, { kalin: false, agirlik: 800 }).g;
    if ((r === 0 || r === 3) && vurgu > 0) {
      const x = oranX - gen / 2 - 8, yy = y - adim / 2 + 1, ww = gen + 16, hh = adim - 2;
      c.save(); c.globalAlpha = g * vurgu;
      c.beginPath(); c.roundRect(x, yy, ww, hh, 8); c.fillStyle = alfaRenk(TC.cizgi, 0.1); c.fill();
      tebesirCiz(c, alfaRenk(TC.cizgi, 0.7), 1.5);
      c.restore();
    }
    yaz(c, m, oranX, y, { kalin: false, agirlik: 800, renk: C.ink, opaklik: g });
  });
}

export const model = { ivme, sonHiz, yol, kuvvetOn, temasAcilmasi, oran, tamOran, durum };
