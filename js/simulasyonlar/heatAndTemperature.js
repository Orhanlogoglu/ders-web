// Isı ve sıcaklık değişimi (FİZ.9.4.2): tezgâhta beherde su ya da sıvı yağ (ya da iki delikli alüminyum blok), içine daldırılmış
// ısıtıcı ve cam termometre; üstte kronometre, termometre ve ısıtıcı göstergeleri.
// Birebir taşıma: FizikKit/Simulations/HeatAndTemperature/HeatAndTemperatureExperiment.swift (model, serbest mod)
// ve FizikDers/Simulations/HeatAndTemperature/HeatAndTemperatureScene.swift (çizim). Serbest mod: canlandırma döngüyle oynar,
// göstergeler hatasız modeli yazar (ölçüm hatası yalnızca deney modundadır, web'de yok).
import * as model from "../anim/isiSim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, yaziGenisligi, zenginYazi, yuvarlakDikdortgen, kesikli, ok } from "../anim/cizim.js";

// ---- Model (HeatAndTemperatureExperiment) ----
const MADDELER = [
  { ad: "Su", ozIsi: 1.0, yogunluk: 1.0, kati: false, termometreEnCok: 100 },
  { ad: "Sıvı yağ", ozIsi: 0.5, yogunluk: 0.92, kati: false, termometreEnCok: 150 },
  { ad: "Alüminyum", ozIsi: 0.21, yogunluk: 2.7, kati: true, termometreEnCok: 350 },
];
const ISITICI_GUCU = 10, ILK_SICAKLIK = 20, HIZLANDIRMA = 100;
const TUR_SONU_BEKLEME = 1.5;

export const ayarlar = [
  { id: "mass", ad: "Kütle *m*", min: 100, max: 500, adim: 50, varsayilan: 200, birim: "g", ondalik: 0 },
  { id: "material", ad: "Madde", tur: "secim", secenekler: MADDELER.map((m) => m.ad), varsayilan: 0 },
  { id: "heatingTime", ad: "Isıtma süresi *t*", min: 30, max: 600, adim: 30, varsayilan: 300, birim: "s", ondalik: 0 },
];
export const zamanli = true;
export const formuller = ["*Q* = *P*·*t*", "*Q* = *m*·*c*·Δ*T*", "*C* = *m*·*c*"];

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): eksik/sonlu olmayan varsayılanı alır, aralığa sıkıştırılır, madde sırası yuvarlanır. */
function kur(deger) {
  const al = (a) => { const ham = deger[a.id]; return Number.isFinite(ham) ? sinir(ham, a.min, a.max) : a.varsayilan; };
  const kutle = al(ayarlar[0]), sure = al(ayarlar[2]);
  const ham = Number.isFinite(deger.material) ? deger.material : 0;
  const sira = sinir(Math.round(sinir(ham, 0, MADDELER.length - 1)), 0, MADDELER.length - 1);
  const madde = MADDELER[sira];
  const sigasi = kutle * madde.ozIsi;
  const isi = isiVer(sure);
  const degisim = sicaklikDegisimi(isi, sigasi);
  return { kutle, sira, sure, madde, sigasi, isi, degisim, sonSicaklik: ILK_SICAKLIK + degisim };
}
const isiVer = (sn) => (Number.isFinite(sn) && sn > 0 ? ISITICI_GUCU * sn : 0);
const sicaklikDegisimi = (isi, sigasi) => (sigasi > 0 && Number.isFinite(isi) ? isi / sigasi : 0);
const canlandirmaSuresi = (s) => s.sure / HIZLANDIRMA;

/** State(setup, at: time). */
function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? Math.max(zaman, 0) : 0;
  const toplam = s.sure, gecen = Math.min(t * HIZLANDIRMA, toplam);
  const bitti = gecen >= toplam - 1e-9;
  const verilen = isiVer(gecen), artis = sicaklikDegisimi(verilen, s.sigasi);
  return {
    t, gecen: bitti ? toplam : gecen, isi: bitti ? s.isi : verilen,
    sicaklik: bitti ? s.sonSicaklik : ILK_SICAKLIK + artis, isitiyor: t > 0 && !bitti, bitti,
  };
}

// ---- Biçim (TRFormat) ----
const DAR = " ", EKSI = "−";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  const carpan = 10 ** Math.max(0, Math.min(ond, 9)), olcekli = Math.round(Math.abs(v) * carpan);
  const tam = Math.floor(olcekli / carpan), kes = olcekli % carpan, duz = String(tam);
  let r = duz.length > 4 ? duz.replace(/\B(?=(\d{3})+(?!\d))/g, DAR) : duz;
  if (ond > 0 && kes > 0) r += "," + String(kes).padStart(ond, "0").replace(/0+$/, "");
  return (v < 0 && olcekli > 0 ? EKSI : "") + r;
}
const nicelik = (v, birim, ond) => sayi(v, ond) + DAR + birim;

// ---- Döngü zamanı (ExperimentFreeMode.scene): ayar değişince tur baştan, turun sonunda 1,5 s bekleme ----
function turZamani(durum, toplamSure) {
  if (durum.azHareket) return toplamSure;   // Hareketi Azalt: son durum
  const y = durum.yerel, hiz = durum.hiz;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.turBasi = durum.t; y.hiz = hiz; }
  if (y.hiz !== hiz) {
    const eski = toplamSure + TUR_SONU_BEKLEME * y.hiz;
    y.turBasi = durum.t - (((durum.t - y.turBasi) % eski) + eski) % eski;
    y.hiz = hiz;
  }
  if (durum.t < y.turBasi) y.turBasi = durum.t;   // Sıfırla
  const tur = toplamSure + TUR_SONU_BEKLEME * hiz;
  return Math.min((((durum.t - y.turBasi) % tur) + tur) % tur, toplamSure);
}

// ---- Göstergeler (okumalar): serbest modda hatasız model değerleri ----
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Son sıcaklık *T*", deger: sayi(s.sonSicaklik, 1), birim: "°C" },
    { ad: "Sıcaklık değişimi Δ*T*", deger: sayi(s.degisim, 1), birim: "°C" },
    { ad: "Verilen ısı *Q*", deger: sayi(s.isi, 0), birim: "cal" },
    { ad: `${s.madde.ad}: *c*`, deger: sayi(s.madde.ozIsi, 2), birim: "" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `${s.madde.kati ? "Alüminyum blokta" : "Beherdeki sıvıda"} daldırma ısıtıcısı ve termometre. Madde ${s.madde.ad}, kütle ${nicelik(s.kutle, "gram", 0)}.`;
}

// ---- Çizim ----
const KENAR = RENK.cizgi;
const satirY = (boyut) => Math.round(boyut * 1.2);

export function ciz(ctx, W, H, durum) {
  const lab = durum.lab;
  model.zemin(ctx,W,H);
  const s = kur(durum.deger);
  const t = turZamani(durum, canlandirmaSuresi(s));
  const d = durumHesapla(s, t);
  const aralik = 8;

  // Üstte göstergeler (başlıksız kutular: simge ve değer, sağa yaslı); altta düzenek.
  const kutuW = (W - 2 * aralik) / 3, ic = kutuW - 16;
  const metinler = [nicelik(d.gecen, "s", 0), nicelik(d.sicaklik, "°C", 1), nicelik(ISITICI_GUCU, "cal/s", 0)];
  const simge = 28;
  const gerek = (k) => Math.max(...metinler.map((m) => simge * k + 6 + yaziGenisligi(ctx, m, 28 * k, true)));
  let k = 1;
  if (gerek(1) > ic) k = Math.max(20 / 28, ic / gerek(1));
  const kutuH = satirY(28 * k) + 16;

  const okundu = d.bitti;   // serbest modda bitince termometre tablodaki (hatasız) değeri gösterir: vurgulu
  const kutular = [
    { kenar: null, renk: RENK.yazi, simge: "kronometre" },
    { kenar: okundu ? RENK.vurgu : null, renk: okundu ? RENK.vurgu : RENK.yazi, simge: "termometre" },
    { kenar: d.isitiyor ? RENK.kuvvet : null, renk: d.isitiyor ? RENK.kuvvet : RENK.yazi, simge: d.isitiyor ? "alev-dolu" : "alev" },
  ];
  kutular.forEach((kt, i) => {
    const x = i * (kutuW + aralik);
    yuvarlakDikdortgen(ctx, x, 0, kutuW, kutuH, 20);
    ctx.fillStyle = RENK.yuzey; ctx.fill();
    ctx.strokeStyle = kt.kenar ?? KENAR; ctx.lineWidth = kt.kenar ? 3 : 1.5; ctx.stroke();
    // İçerik sağa yaslı: simge ve değer.
    const gw = yaziGenisligi(ctx, metinler[i], 28 * k, true), toplam = simge * k + 6 + gw;
    const bx = x + kutuW - 8 - toplam;
    simgeCiz(ctx, kt.simge, bx + simge * k / 2, kutuH / 2, simge * k, kt.renk);
    yazi(ctx, metinler[i], bx + simge * k + 6, kutuH / 2, { boyut: 28 * k, kalin: true, renk: kt.renk, taban: "middle" });
  });

  ctx.save();
  ctx.translate(0, kutuH + aralik);
  ctx.beginPath(); ctx.rect(0, 0, W, H - kutuH - aralik); ctx.clip();
  duzenek(ctx, W, H - kutuH - aralik, s, d, okundu, lab, t);
  ctx.restore();
}

function simgeCiz(ctx, tur, cx, cy, b, renk) {
  ctx.save(); ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = Math.max(b / 14, 1.5); ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (tur === "kronometre") {
    const r = b * 0.38, my = cy + b * 0.06;
    ctx.beginPath(); ctx.arc(cx, my, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, my - r); ctx.lineTo(cx, my - r - b * 0.12); ctx.moveTo(cx - b * 0.1, my - r - b * 0.12); ctx.lineTo(cx + b * 0.1, my - r - b * 0.12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(cx + r * 0.5, my - r * 0.5); ctx.stroke();
  } else if (tur === "termometre") {
    const ust = cy - b * 0.46, alt = cy + b * 0.22, r = b * 0.2;
    ctx.beginPath(); ctx.moveTo(cx - r * 0.45, alt - r * 0.5); ctx.lineTo(cx - r * 0.45, ust + r * 0.45);
    ctx.arc(cx, ust + r * 0.45, r * 0.45, Math.PI, 0); ctx.lineTo(cx + r * 0.45, alt - r * 0.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, alt + r * 0.35, r, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, alt); ctx.lineTo(cx, cy - b * 0.1); ctx.stroke();
  } else {
    // Alev (içi dolu ya da yalnız çizgi).
    const ust = cy - b * 0.46, alt = cy + b * 0.42, gen = b * 0.3;
    ctx.beginPath(); ctx.moveTo(cx, ust);
    ctx.bezierCurveTo(cx + gen * 0.2, cy - b * 0.15, cx + gen, cy - b * 0.05, cx + gen, cy + b * 0.18);
    ctx.bezierCurveTo(cx + gen, alt, cx - gen, alt, cx - gen, cy + b * 0.18);
    ctx.bezierCurveTo(cx - gen, cy - b * 0.02, cx - gen * 0.3, cy - b * 0.12, cx, ust);
    ctx.closePath();
    if (tur === "alev-dolu") ctx.fill(); else ctx.stroke();
  }
  ctx.restore();
}

/** Tezgâh, beher (sıvı) ya da alüminyum blok, daldırma ısıtıcısı, cam termometre ve ölçeği, ΔT oku, hızlandırma notu. */
function duzenek(ctx, width, height, s, d, okunan, lab, an) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, sicak = RENK.kuvvet, vurgu = RENK.vurgu;
  const maddeRenkleri = [RENK.vurgu, RENK.enerji, RENK.genel];
  const md = s.madde, dolgu = maddeRenkleri[sinir(s.sira, 0, 2)];
  const olcekMax = md.termometreEnCok;
  const gosterilen = sinir(d.sicaklik, 0, olcekMax);
  const kati = md.kati;
  const hacim = s.kutle / md.yogunluk, dolgu_orani = Math.min(hacim / (kati ? 220 : 650), 1);
  const isitiyor = d.isitiyor, basladi = true;
  const isaretRenk = okunan ? vurgu : sicak;
  const aciklamaMetni = `${md.ad}, ${nicelik(s.kutle, "g", 0)}`;
  const hizNotu = `${HIZLANDIRMA} kat hızlı`;
  const cizgi = 3, okKalin = 4;
  const kenar = 8, tezgahY = height - kenar;

  const kapH = Math.max(Math.min(height * 0.48, 300), 40);
  const kapW = Math.max(Math.min(width * 0.34, kapH * 1.15), 50);
  const cx = Math.max(width * 0.36, kapW / 2 + kenar + 20);
  const sol = cx - kapW / 2, sag = cx + kapW / 2, ust = tezgahY - kapH;
  const isiticiX = cx - kapW * 0.2, termoX = cx + kapW * 0.2, ampulY = tezgahY - 10;
  const olcekUst = kenar + 14, olcekAlt = Math.max(ust - 34, olcekUst + 40);
  const yOf = (c) => olcekAlt - (c / olcekMax) * (olcekAlt - olcekUst);

  // Tezgâh.
  ctx.beginPath(); ctx.moveTo(0, tezgahY); ctx.lineTo(width, tezgahY);
  ctx.strokeStyle = ink; ctx.lineWidth = cizgi; ctx.stroke();

  if (!lab?.ciz(ctx, g => model.isitma(g,cx,kapW,ust,tezgahY,s,dolgu_orani,isitiyor,an,isiticiX,termoX,olcekUst,yOf(gosterilen)))) {
    // Madde: beherde sıvı ya da tezgâhta blok (içinde ısıtıcı ve termometre delikleri).
    const icH = kapH - 6;
    if (kati) {
      const blokH = Math.max(icH * dolgu_orani, 24);
      const bx = sol + 4, by = tezgahY - blokH, bw = kapW - 8;
      yuvarlakDikdortgen(ctx, bx, by, bw, blokH, 4); ctx.fillStyle = alfaRenk(dolgu, 0.55); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = alfaRenk(ikincil, 0.35);
      for (const x of [isiticiX, termoX]) ctx.fillRect(x - 8, by, 16, blokH - 4);
    } else {
      const sH = Math.max(icH * dolgu_orani, 26), sx = sol + 2, sy = tezgahY - 2 - sH, sw = kapW - 4;
      ctx.fillStyle = alfaRenk(dolgu, 0.35); ctx.fillRect(sx, sy, sw, sH);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sw, sy); ctx.strokeStyle = dolgu; ctx.lineWidth = 2; ctx.stroke();
      // Beher: cam çeper ve ağız.
      ctx.beginPath(); ctx.moveTo(sol - 6, ust); ctx.lineTo(sol, ust + 6); ctx.lineTo(sol, tezgahY - 2); ctx.lineTo(sag, tezgahY - 2); ctx.lineTo(sag, ust);
      ctx.strokeStyle = ikincil; ctx.lineWidth = cizgi; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }

    // Daldırma ısıtıcısı: üstte sap ve kablo, aşağıda bobin. Çalışırken bobin kızarır.
    const sapY = kenar, sapH = 26;
    yuvarlakDikdortgen(ctx, isiticiX - 9, sapY, 18, sapH, 4); ctx.fillStyle = ink; ctx.fill();
    ctx.beginPath(); ctx.moveTo(isiticiX - 9, sapY + 6); ctx.quadraticCurveTo(kenar + 6, sapY + 4, kenar, sapY + 30);
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
    const bobinAlt = tezgahY - 8, bobinUst = bobinAlt - 14;
    ctx.beginPath(); ctx.moveTo(isiticiX, sapY + sapH); ctx.lineTo(isiticiX, bobinUst);
    ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.stroke();
    if (isitiyor) {
      ctx.beginPath(); ctx.ellipse(isiticiX, bobinUst - 6 + (bobinAlt - bobinUst + 12) / 2, 16, (bobinAlt - bobinUst + 12) / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = alfaRenk(sicak, 0.3); ctx.fill();
    }
    ctx.beginPath(); ctx.moveTo(isiticiX, bobinUst);
    const tur = 4;
    for (let i = 0; i < tur; i++) {
      const y = bobinUst + (i + 1) * (bobinAlt - bobinUst) / tur;
      ctx.lineTo(isiticiX + (i % 2 === 0 ? 7 : -7), y - (bobinAlt - bobinUst) / (2 * tur));
      ctx.lineTo(isiticiX, y);
    }
    ctx.strokeStyle = isitiyor ? sicak : ink; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();

    // Termometre: cam gövde, hazne, sıvı sütunu.
    yuvarlakDikdortgen(ctx, termoX - 5, olcekUst - 8, 10, ampulY - olcekUst + 8, 5);
    ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.stroke();
    const sutunUst = yOf(gosterilen);
    ctx.fillStyle = sicak; ctx.fillRect(termoX - 2, sutunUst, 4, Math.max(ampulY - sutunUst, 0));
    ctx.beginPath(); ctx.arc(termoX, ampulY, 7, 0, Math.PI * 2); ctx.fill();
  }

  // Ölçek: beşte birde etiketli çentik, onda birde kısa çentik; en üst etiket birimli.
  const buyukAdim = olcekMax / 5, seyrek = (olcekAlt - olcekUst) / 5 < 30;
  ctx.beginPath();
  let etiketSag = termoX + 18;
  const etiketler = [];
  for (let i = 0; i <= 10; i++) {
    const deger = i * buyukAdim / 2, y = yOf(deger);
    const buyuk = seyrek ? (i === 0 || i === 5 || i === 10) : i % 2 === 0;
    ctx.moveTo(termoX + 5, y); ctx.lineTo(termoX + (buyuk ? 14 : 10), y);
    if (buyuk) {
      const m = i === 10 ? nicelik(deger, "°C", 0) : sayi(deger, 0);
      etiketSag = Math.max(etiketSag, termoX + 18 + yaziGenisligi(ctx, m, 20));
      etiketler.push([m, termoX + 18, y]);
    }
  }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.lineCap = "butt"; ctx.stroke();
  for (const [m, x, y] of etiketler) yazi(ctx, m, x, y, { boyut: 20, renk: ikincil, taban: "middle" });

  // ΔT oku: ilk sıcaklıktan o anki sıcaklığa (ölçüm başladıysa ve yer varsa).
  const ilkY = yOf(ILK_SICAKLIK), simdiY = yOf(gosterilen), okX = etiketSag + 12;
  const deltaGenislik = yaziGenisligi(ctx, "ΔT", 21);
  if (basladi && ilkY - simdiY >= 16 && okX + 10 + deltaGenislik <= width) {
    ctx.beginPath();
    for (const y of [ilkY, simdiY]) { ctx.moveTo(termoX + 6, y); ctx.lineTo(okX + 8, y); }
    ctx.strokeStyle = alfaRenk(isaretRenk, 0.8); ctx.lineWidth = 1.5;
    kesikli(ctx, [5, 4], () => ctx.stroke());
    const orta = (ilkY + simdiY) / 2;
    ok(ctx, okX, orta, okX, simdiY, { renk: isaretRenk, kalinlik: okKalin, hale: false });
    ok(ctx, okX, orta, okX, ilkY, { renk: isaretRenk, kalinlik: okKalin, hale: false });
    zenginYazi(ctx, "Δ*T*", okX + 10, orta, { boyut: 21, renk: isaretRenk, taban: "middle" });
  }

  // Kabın altında madde ve kütle; sağ altta canlandırmanın hızlandırma notu.
  const aciklamaW = yaziGenisligi(ctx, aciklamaMetni, 20), notW = yaziGenisligi(ctx, hizNotu, 20);
  const sigasiMetni = `*C* = ${nicelik(s.sigasi, "cal/°C", 1)}`, sigasiW = yaziGenisligi(ctx, sigasiMetni.replace(/\*/g, ""), 20);
  const metinX = sag + 12;
  if (metinX + sigasiW <= width - kenar) zenginYazi(ctx, sigasiMetni, metinX, tezgahY - 34, { boyut: 20, renk: ink, taban: "bottom" });
  if (metinX + aciklamaW <= width - kenar) {
    yazi(ctx, aciklamaMetni, metinX, tezgahY - 6, { boyut: 20, renk: ink, taban: "bottom" });
    if (basladi && metinX + aciklamaW + 16 + notW <= width - kenar) yazi(ctx, hizNotu, width - kenar, tezgahY - 6, { boyut: 20, renk: ikincil, hiza: "right", taban: "bottom" });
    else if (basladi) yazi(ctx, hizNotu, metinX, tezgahY - 62, { boyut: 20, renk: ikincil, taban: "bottom" });
  } else if (basladi && sag + 12 + notW <= width - kenar) {
    yazi(ctx, hizNotu, width - kenar, tezgahY - 6, { boyut: 20, renk: ikincil, hiza: "right", taban: "bottom" });
  }
}
