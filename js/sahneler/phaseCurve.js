import { tema } from "../anim/enerjiTema.js";
import { termometre, isiticiCiz, kabarcik, cam, buz, kilavuz, tasinim } from "../anim/isi.js";
// `phaseCurve` sahnesi (9. sınıf Enerji, "Hâl Değişimi"): buz → su → buhar, sıcaklık–verilen ısı grafiği.
// Swift: FizikKit/.../Animations/PhaseCurve.swift (model) + FizikDers/.../Views/Animations/PhaseCurveView.swift (çizim).
import { RENK, sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, pencere, ok, nicelikTR, sayiTR } from "../anim/cizim.js";

// ---------- Model (PhaseCurve.swift) ----------
const NOKTALAR = [
  { isi: 0, sicaklik: -20 }, { isi: 1, sicaklik: 0 }, { isi: 9, sicaklik: 0 },
  { isi: 19, sicaklik: 100 }, { isi: 73, sicaklik: 100 }, { isi: 73.96, sicaklik: 120 },
];
const SICAKLIK_MIN = -20, SICAKLIK_MAX = 120, SICAKLIK_ADIM = 20, ISI_MAX = 75, ISI_ADIM = 25;
// Bölümler: 0 buz (katı), 1 erime, 2 su, 3 kaynama, 4 buhar
const BOLUM_FAZ = ["ice", "melt", "water", "boil", "steam"];
const bolumYatay = (b) => b === 1 || b === 3;
const bolumIsi = (b) => [NOKTALAR[b].isi, NOKTALAR[b + 1].isi];

function sicaklikOf(isi) {
  const q = sinirla(isi, NOKTALAR[0].isi, NOKTALAR[NOKTALAR.length - 1].isi);
  for (let i = 0; i < NOKTALAR.length - 1; i++) {
    if (q <= NOKTALAR[i + 1].isi) {
      const a = NOKTALAR[i], b = NOKTALAR[i + 1];
      if (!(b.isi > a.isi)) return b.sicaklik;
      return a.sicaklik + (b.sicaklik - a.sicaklik) * (q - a.isi) / (b.isi - a.isi);
    }
  }
  return NOKTALAR[NOKTALAR.length - 1].sicaklik;
}

const KALIPLAR = [
  { x: -0.64, sira: 0, egim: -3 }, { x: -0.24, sira: 0, egim: 2 }, { x: 0.66, sira: 0, egim: 3 }, { x: -0.44, sira: 1, egim: -2 },
];
const KALIP_KENAR = 0.34, DOLU_SEVIYE = 0.40;
const kalipOlcegi = (buzKesri) => Math.cbrt(sinirla(buzKesri));

const KABARCIKLAR = [
  { serit: -0.82, salinim: 0.035, hiz: 1.3, periyot: 1.7, kayma: 0.00 },
  { serit: -0.58, salinim: 0.030, hiz: 1.1, periyot: 2.1, kayma: 0.41 },
  { serit: -0.34, salinim: 0.040, hiz: 1.5, periyot: 1.9, kayma: 0.78 },
  { serit: -0.10, salinim: 0.030, hiz: 1.2, periyot: 2.3, kayma: 0.23 },
  { serit: 0.60, salinim: 0.035, hiz: 1.4, periyot: 2.0, kayma: 0.62 },
  { serit: 0.88, salinim: 0.030, hiz: 1.0, periyot: 2.4, kayma: 0.09 },
];
const KABARCIK_YARICAP = 0.062, KABARCIK_BUYUME = 1.2, KABARCIK_KUCULME = 0.7;
const BUHARLAR = [
  { serit: -0.68, salinim: 0.10, hiz: 1.1, periyot: 3.1, kayma: 0.00 },
  { serit: -0.30, salinim: 0.12, hiz: 0.9, periyot: 3.7, kayma: 0.35 },
  { serit: 0.04, salinim: 0.10, hiz: 1.2, periyot: 3.3, kayma: 0.70 },
  { serit: 0.52, salinim: 0.12, hiz: 1.0, periyot: 3.9, kayma: 0.20 },
  { serit: 0.84, salinim: 0.08, hiz: 1.3, periyot: 3.5, kayma: 0.55 },
];

/** PhaseCurve.state(frame, ambient:) */
function durum(kare, ortam) {
  // time(of:): önceki evrelerin süreleri + oynayan evrenin ilerlemesi · süresi
  let zaman = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) zaman += f.duration; });
  if (kare.fazlar[kare.indeks]) zaman += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  const saat = ortam ?? zaman;
  let isi = 0;
  for (let b = 0; b < 5; b++) { const [a, z] = bolumIsi(b); isi += (z - a) * kare.ilerleme(BOLUM_FAZ[b]); }
  const sicaklik = sicaklikOf(isi);
  const kurulum = kare.ilerleme("setup"), buz = kare.ilerleme("ice"), erime = kare.ilerleme("melt"),
    kaynama = kare.ilerleme("boil"), buhar = kare.ilerleme("steam");

  const [e0, e1] = bolumIsi(1), [k0, k1] = bolumIsi(3);
  const erimis = pencere(isi, e0, e1), kaynamis = pencere(isi, k0, k1);
  const sivi = erimis * (1 - kaynamis);

  const indeks = kare.indeks;
  const bolum = sinirla(indeks - 1, 0, 4);
  const karisim = pencere(kare.oynayanIlerleme, 0, 0.15);
  const vurgu = [0, 1, 2, 3, 4].map((b) => {
    const oynayan = b + 1;
    if (indeks === oynayan) return karisim;
    if (indeks === oynayan + 1) return 1 - karisim;
    return 0;
  });

  const isitici = pencere(buz, 0, 0.1);
  const titreme = 0.85 + 0.15 * Math.sin(2 * Math.PI * saat / 1.7);
  const yatayNot = Math.max(vurgu[1], vurgu[3]);

  const siddet = (0.6 * pencere(sicaklik, 70, 100) + 0.4 * pencere(kaynamis, 0, 0.1)) * pencere(sivi, 0, 0.1) * isitici;
  const kabarciklar = KABARCIKLAR.map((k) => {
    const tur = saat / k.periyot + k.kayma, yuksel = tur - Math.floor(tur);
    const sonme = pencere(yuksel, 0, 0.08) * (1 - pencere(yuksel, 0.88, 1));
    return { x: k.serit + k.salinim * Math.sin(2 * Math.PI * tur * k.hiz), yuksel, opaklik: siddet * sonme,
      olcek: KABARCIK_KUCULME + (KABARCIK_BUYUME - KABARCIK_KUCULME) * yuksel };
  });
  const buharYogunlugu = pencere(kaynamis, 0, 0.15);
  const buharlar = BUHARLAR.map((k) => {
    const tur = saat / k.periyot + k.kayma, yuksel = tur - Math.floor(tur);
    const sonme = pencere(yuksel, 0, 0.18) * (1 - pencere(yuksel, 0.65, 1));
    return { x: k.serit + k.salinim * Math.sin(2 * Math.PI * tur * k.hiz), yuksel, opaklik: buharYogunlugu * sonme, olcek: 0.6 + 0.8 * yuksel };
  });

  return {
    saat, zaman, isi, sicaklik, bolum, vurgu,
    beher: pencere(kurulum, 0, 0.5), gosterge: pencere(kurulum, 0.4, 0.8), grafik: pencere(kurulum, 0.2, 0.6),
    ilkNokta: pencere(kurulum, 0.7, 1), zamanNotu: pencere(buz, 0, 0.3), isitici, parilti: isitici * titreme,
    erimis, kaynamis, buharYogunlugu, yatayNot,
    erimeEtiketi: pencere(erime, 0.5, 1), kaynamaEtiketi: pencere(kaynama, 0.5, 1), buharEtiketi: pencere(buhar, 0.5, 1),
    kabarciklar, buharlar, buzKesri: 1 - erimis, siviKesri: sivi,
  };
}

// ---------- Çizim (PhaseCurveView.swift) ----------
const P = {
  ink: tema.yazi, ikincil: tema.ikincil, labUst: tema.ust, labAlt: tema.alt, kagit: "#FFFFFF", izgara: tema.ince, izgaraKoyu: tema.kalin,
  isi: tema.sicak, seri: [tema.soguk, "#00796B", "#645887", "#986020", "#7B3FA0"],
  suUst: "#D6F4EB", suAlt: "#87BFCB",
  kabarcikKenar: "#6C8FB4", sis: "#C2D0DF",
};
const SATIR = 24; // SwiftUI 20 pt kalın satır yüksekliği ≈ 24
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Yazı: agirlik "700" kalın, "500" orta; hiza ve taban Swift anchor'ına karşılık gelir. */
function yz(ctx, metin, x, y, renk, agirlik, hiza = "center") {
  ctx.font = `${agirlik} 20px ${FONT}`; ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}
const genislik = (ctx, metin, agirlik) => { ctx.font = `${agirlik} 20px ${FONT}`; return ctx.measureText(metin).width; };

function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik) {
  ctx.save(); ctx.globalAlpha *= opaklik; ctx.translate(cx, cy); ctx.scale(gen / 2, yuk / 2 + 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.55, "rgba(0,0,0,0.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
const daire = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };

function yerlesim(w, h) {
  const noteTop = h - 4 - 2 * SATIR, solGen = Math.round(0.38 * w), merkez = solGen / 2;
  const gostergeUst = 4 + SATIR + 2, termometreUst = gostergeUst + 30 + 6, isiticiAlt = noteTop - 10;
  const beherAlt = isiticiAlt - 20 - 22;
  const agiz = termometreUst + 0.22 * (beherAlt - termometreUst);
  const beherGen = Math.min(solGen - 12 - 12, 0.86 * (beherAlt - agiz), 160);
  const kartX = solGen + 4;
  const kart = { x: kartX, y: 6, w: w - 8 - kartX, h: noteTop - 12 };
  return { w, h, noteTop, solGen, merkez, gostergeUst, termometreUst, isiticiAlt, beherAlt, agiz, beherGen, kart,
    eksenX: kart.x + 54, sagSinir: kart.x + kart.w - 24, ustSinir: kart.y + 46, altSinir: kart.y + kart.h - 58 };
}

function beherCiz(ctx, L, d) {
  const gorun = yumusat(d.beher);
  if (!(gorun > 0.003)) return;

  const xc = L.merkez, alt = L.beherAlt, agiz = L.agiz, govde = alt - agiz, yarim = L.beherGen / 2;
  const isiticiAlt = L.isiticiAlt, isiticiUst = isiticiAlt - 20, plakaGen = L.beherGen + 24;
  ctx.save(); ctx.globalAlpha = 1;
  // Isıtıcı
  yumusakGolge(ctx, xc, isiticiAlt + 3, plakaGen + 8, 9, 0.28 * gorun);
  ctx.globalAlpha = gorun;
  isiticiCiz(ctx, xc, isiticiUst, plakaGen, 20, d.parilti, alt);

  // Sıvı
  const sivi = d.siviKesri, yuzey = alt - govde * (DOLU_SEVIYE * sivi);
  if (sivi > 0.004) {
    ctx.fillStyle = dikeyGrad(ctx, yuzey, alt, P.suUst, P.suAlt);
    ctx.fillRect(xc - yarim + 1, yuzey, L.beherGen - 2, alt - yuzey - 1);
    ctx.beginPath(); ctx.moveTo(xc - yarim + 1, yuzey); ctx.lineTo(xc + yarim - 1, yuzey);
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; ctx.stroke();
  }
  tasinim(ctx, xc, yarim, yuzey, alt, d.saat, d.isitici * d.erimis);
  // Buz kalıpları
  if (d.buzKesri > 0.004) {
    const kenar = KALIP_KENAR * yarim * kalipOlcegi(d.buzKesri);
    for (const k of KALIPLAR) {
      // Üstteki kalıp su yükselirken iki grup arasındaki boşluğa kayar.
      const ayrilma = yumusat(pencere(d.erimis, .05, .36));
      const cx = xc + (k.x + k.sira * .66 * ayrilma) * yarim;
      const dalga = Math.sin(d.saat * 2 + k.x * 4);
      const taban = alt - 1.5 - kenar * (k.sira + .5);
      const sira = k.sira * (1 - yumusat(pencere(ayrilma, .83, 1)));
      const y = Math.min(taban + (k.sira - sira) * kenar, yuzey + kenar * (.4 - sira) + dalga * 1.5);
      buz(ctx, cx, y, kenar, (k.egim + dalga * 6 * d.erimis) * Math.PI / 180);
    }
  }
  // Kabarcıklar
  for (const b of d.kabarciklar) {
    if (!(b.opaklik > 0.02)) continue;
    const r = KABARCIK_YARICAP * b.olcek * yarim, cx = xc + b.x * yarim, cy = alt - 4 - b.yuksel * Math.max(alt - yuzey - 8, 0);
    kabarcik(ctx, cx, cy, r, b.opaklik);
  }
  // Buhar
  const buharBas = sivi > 0.004 ? yuzey - 4 : alt - 10, buharSon = agiz - 28;
  for (const b of d.buharlar) {
    if (!(b.opaklik > 0.02)) continue;
    const r = 0.18 * b.olcek * yarim, cx = xc + b.x * yarim, cy = buharBas - b.yuksel * (buharBas - buharSon);
    const sis = ctx.createRadialGradient(cx, cy, 0, cx, cy, 2*r);
    sis.addColorStop(0, alfaRenk(P.sis, .56*b.opaklik));
    sis.addColorStop(1, alfaRenk(P.sis, 0));
    ctx.fillStyle = sis;
    ctx.fillRect(cx-2*r, cy-2*r, 4*r, 4*r);
  }
  const kesir = (d.sicaklik - SICAKLIK_MIN) / (SICAKLIK_MAX - SICAKLIK_MIN);
  termometre(ctx, xc + .44 * yarim, L.termometreUst, alt - 12, kesir);
  cam(ctx, xc, yarim, agiz, alt, yuzey, d.saat, d.isitici * d.erimis);
  ctx.restore();

  // Isı oku
  const isitici = yumusat(d.isitici);
  if (isitici > 0.01) {
    ctx.save(); ctx.globalAlpha = gorun * isitici;
    const x = xc - 0.3 * L.beherGen;
    ok(ctx, x, isiticiUst - 2, x, alt + 2, { renk: P.isi, kalinlik: 4 });
    ctx.restore();
  }
}

function gostergeCiz(ctx, L, d) {
  const gorun = yumusat(d.beher), xc = L.merkez, renk = P.seri[d.bolum];
  // Hâl adı ve sıcaklık göstergesi
  ctx.save(); ctx.globalAlpha = gorun;
  yz(ctx, ["katı", "katı + sıvı", "sıvı", "sıvı + gaz", "gaz"][d.bolum], xc, 4 + SATIR / 2, renk, "700");
  ctx.restore();
  const g = yumusat(d.gosterge);
  if (g > 0.003) {
    ctx.save(); ctx.globalAlpha = g;
    const kx = xc - 59, ky = L.gostergeUst;
    yuvarlakDikdortgen(ctx, kx, ky, 118, 30, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill();
    ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.stroke();
    yz(ctx, sicaklikMetni(d.sicaklik), kx + 59, ky + 15, renk, "700");
    ctx.restore();
  }
}

function sicaklikMetni(v) { const r = Math.round(v); return nicelikTR(r === 0 ? 0 : r, "°C", 0); }

function notCiz(ctx, L, satirlar, renk, agirlik, x, y, opaklik) {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= opaklik;
  const enGeniş = Math.max(...satirlar.map((s) => genislik(ctx, s, agirlik)));
  yuvarlakDikdortgen(ctx, x - 6, y - SATIR / 2 - 1, enGeniş + 12, SATIR * satirlar.length + 2, 6);
  ctx.fillStyle = alfaRenk(P.kagit, 0.92); ctx.fill();
  satirlar.forEach((s, k) => yz(ctx, s, x, y + SATIR * k, renk, agirlik, "left"));
  ctx.restore();
}

function grafikCiz(ctx, L, d) {
  const gorun = yumusat(d.grafik);
  if (!(gorun > 0.003)) return;
  ctx.save(); ctx.globalAlpha = gorun;
  const k = L.kart, ex = L.eksenX, sag = L.sagSinir, ust = L.ustSinir, alt = L.altSinir, aralik = SICAKLIK_MAX - SICAKLIK_MIN;
  const px = (isi) => ex + (sag - ex) * (isi / ISI_MAX);
  const py = (t) => alt - (alt - ust) * ((t - SICAKLIK_MIN) / aralik);
  // Kâğıt kartı (gölgeli)
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, k.x, k.y, k.w, k.h, 12); ctx.fillStyle = P.kagit; ctx.fill(); ctx.restore();

  // Izgara
  const ince = new Path2D(), kalin = new Path2D();
  for (let i = 0; i <= 6; i++) {
    const v = i * ISI_ADIM / 2; if (v > ISI_MAX) break;
    (i % 2 === 0 ? kalin : ince).moveTo(px(v), ust); (i % 2 === 0 ? kalin : ince).lineTo(px(v), alt);
  }
  for (let i = 0; i <= 14; i++) {
    const v = SICAKLIK_MIN + i * SICAKLIK_ADIM / 2; if (v > SICAKLIK_MAX) break;
    (i % 2 === 0 ? kalin : ince).moveTo(ex, py(v)); (i % 2 === 0 ? kalin : ince).lineTo(sag, py(v));
  }
  ctx.strokeStyle = alfaRenk(P.izgara, 0.5); ctx.lineWidth = 0.6; ctx.stroke(ince);
  ctx.strokeStyle = alfaRenk(P.izgaraKoyu, 0.7); ctx.lineWidth = 1; ctx.stroke(kalin);

  // Eksenler ve ok uçları
  ctx.beginPath(); ctx.moveTo(ex, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(ex, alt); ctx.lineTo(ex, ust - 6);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(ex, ust - 10); ctx.lineTo(ex - 5, ust - 1); ctx.lineTo(ex + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = P.ink; ctx.fill();

  // Sayılar
  for (let v = SICAKLIK_MIN; v <= SICAKLIK_MAX; v += SICAKLIK_ADIM) yz(ctx, sayiTR(v, 0), ex - 14, py(v), P.ikincil, "500", "right");
  for (let v = 0; v <= ISI_MAX; v += ISI_ADIM) yz(ctx, sayiTR(v, 0), px(v), alt + 14, P.ikincil, "500", "center");
  yz(ctx, "Verilen ısı (kcal)", sag, alt + 44, P.ink, "700", "right");
  yz(ctx, "Sıcaklık (°C)", ex + 12, k.y + 20, P.ink, "700", "left");

  if (d.isi > 0) kilavuz(ctx, ex, alt, px(d.isi), py(d.sicaklik), P.seri[d.bolum]);
  // Notlar
  const notX = px(NOKTALAR[3].isi) + 10;
  notCiz(ctx, L, ["Zaman ölçeği", "evreye göre değişir."], P.ikincil, "500", notX, py(34), yumusat(d.zamanNotu));
  for (const b of [1, 3]) notCiz(ctx, L, [b === 1 ? "Erime" : "Kaynama", "Isı alır, sıcaklığı", "sabit kalır."], P.seri[b], "700", notX, py(86), yumusat(d.vurgu[b]));

  // Bölümler
  const isiSimdi = d.isi;
  const bolumYolu = (b) => {
    const [a, z] = bolumIsi(b);
    if (!(isiSimdi > a)) return null;
    const son = Math.min(isiSimdi, z), adim = bolumYatay(b) ? 1 : Math.max(Math.trunc((son - a) / 2), 2);
    const noktalar = [];
    for (let i = 0; i <= adim; i++) { const q = a + (son - a) * i / adim; noktalar.push([px(q), py(sicaklikOf(q))]); }
    return noktalar;
  };
  const ciz = (noktalar, renk, kalinlik) => {
    ctx.beginPath(); noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  };
  for (let b = 0; b < 5; b++) {
    const a = yumusat(d.vurgu[b]), yol = bolumYolu(b);
    if (a > 0.003 && yol) ciz(yol, alfaRenk(P.seri[b], 0.24 * a), 16);
  }
  for (let b = 0; b < 5; b++) { const yol = bolumYolu(b); if (yol) ciz(yol, P.seri[b], 5); }

  // Kırılma noktaları
  for (const n of NOKTALAR.slice(1, -1)) {
    if (isiSimdi >= n.isi) {
      daire(ctx, px(n.isi), py(n.sicaklik), 6.5); ctx.fillStyle = "#FFFFFF"; ctx.fill();
      daire(ctx, px(n.isi), py(n.sicaklik), 4); ctx.fillStyle = P.ink; ctx.fill();
    }
  }
  // Eğrinin ucundaki nokta
  const nokta = yumusat(d.ilkNokta);
  if (nokta > 0.003) {
    ctx.save(); ctx.globalAlpha = gorun * nokta;
    daire(ctx, px(isiSimdi), py(d.sicaklik), 10); ctx.fillStyle = "#FFFFFF"; ctx.fill();
    daire(ctx, px(isiSimdi), py(d.sicaklik), 7.5); ctx.fillStyle = P.seri[d.bolum]; ctx.fill();
    ctx.restore();
  }
  // Uç etiketleri
  const etiket = (metin, x, y, hiza, renk, op) => {
    const e = yumusat(op); if (!(e > 0.003)) return;
    ctx.save(); ctx.globalAlpha = gorun * e; yz(ctx, metin, x, y, renk, "700", hiza); ctx.restore();
  };
  etiket(sicaklikMetni(0), px(NOKTALAR[2].isi) + 14, py(0) + 2, "left", P.seri[1], d.erimeEtiketi);
  etiket(sicaklikMetni(100), px(NOKTALAR[3].isi) + 12, py(100) - 20, "left", P.seri[3], d.kaynamaEtiketi);
  etiket(sicaklikMetni(120), sag + 6, py(120) - 17, "right", P.seri[4], d.buharEtiketi);
  ctx.restore();
}

export async function ekSahneKur(tuval) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const { laboratuvar } = await import("./phaseLab.js");
  return laboratuvar(tuval, canvas, gl);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, P.labUst, P.labAlt); ctx.fillRect(0, 0, w, h);
  if (!lab?.ciz(ctx, L, d)) beherCiz(ctx, L, d);
  gostergeCiz(ctx, L, d);
  grafikCiz(ctx, L, d);
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.noteTop + SATIR / 2, P.ikincil, "500", "left");
  yz(ctx, "Yaklaşık değerler, deniz seviyesinde.", 8, L.noteTop + SATIR * 1.5, P.ikincil, "500", "left");
  ctx.restore();
}

// Sınama için (konsol)
export const model = { sicaklikOf, durum, NOKTALAR };
