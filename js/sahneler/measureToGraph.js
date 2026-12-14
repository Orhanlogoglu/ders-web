// `measureToGraph` sahnesi (9. sınıf Fizik Bilimi: "Su ısınırken: ölçümden grafiğe"; program içi, hesap yok).
// Yalnızca web. Altı evre: düzenek, ölçüm (tabloya satır eklenir), noktalar, doğru çizgi, kaynama (yatay), kapanış.
// Beher, ocak ve termometre 3B laboratuvarda (enerji3d.js); tablo, eksenler, noktalar ve yazılar 2B üst katmanda.
// Veri, hemen sonraki grafik slaydıyla aynıdır (örnek veri, gerçek ölçüm değildir). `ortam === null` iken sürekli titreşim yok.
import { yazi, yumusat, sinirla, pencere, yuvarlakDikdortgen, alfaRenk, nicelikTR } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "setup", duration: 3.0 },
  { name: "measure", duration: 6.0 },
  { name: "points", duration: 3.5 },
  { name: "line", duration: 3.0 },
  { name: "boil", duration: 4.0 },
  { name: "close", duration: 3.0 },
];

/** Örnek veri: dakika k için sıcaklık (°C). */
export const VERI = [20, 36, 52, 68, 84, 100, 100, 100];
/** Zamana (dk, 0–7) göre sıcaklık: ölçüm noktaları arasında doğrusal (su düzenli ısınır, 100 °C'de sabit). Örn. sicaklik(2,5)=60. */
export function sicaklik(dk) {
  const t = sinirla(dk, 0, VERI.length - 1), i = Math.min(Math.floor(t), VERI.length - 2);
  return VERI[i] + (VERI[i + 1] - VERI[i]) * (t - i);
}
/** Faz ilerlemelerinden geçen zaman (dk): ölçüm evresinde 0→5, kaynama evresinde 5→7. */
export function dakika(kare) { return 5 * kare.ilerleme("measure") + 2 * pencere(kare.ilerleme("boil"), 0, 0.85); }

const INK = tema.yazi, IKINCIL = tema.ikincil, SICAK = tema.sicak, SOGUK = tema.soguk;
const PX0 = 358, PX1 = 568, PY0 = 92, PY1 = 285; // grafik alanı
const gx = (dk) => PX0 + (PX1 - PX0) * dk / 7;
const gy = (T) => PY1 - (PY1 - PY0) * T / 100;
const TABLO_X = 176, SATIR = 26, TABLO_Y = 62, TABLO_W = 124;

function dolu(ctx, x, y, w, h, r, c, ciz) { yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); if (ciz) { ctx.strokeStyle = ciz; ctx.lineWidth = 2; ctx.stroke(); } }

function dusenAlan(ctx, w, h) {
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
}

function duzenek(ctx, lab, d, ortam) {
  const x = 86, r = 46, ust = 104, alt = 246, seviye = 140, tY = ust - 18;
  const termSev = (alt - 14) - (alt - 14 - tY - 8) * sinirla((d.T - 20) / 80);
  const kayn = d.T >= 100 && d.boyle;
  const boyutlu = lab?.ciz(ctx, (g) => {
    g.ocak(x, r * 1.16, alt + 2, alt + 18, d.isi ? 1 : 0);
    g.beher(x, r, ust, alt, seviye, 1, 0x75c7d0, 1);
    g.olcer(x + r * 0.55, tY, alt - 10, termSev, 1, 0, 0xd85948, 4.5);
    if (d.isi) g.tasinim(x,r,seviye,alt,ortam??0,1);
    if(kayn) for(let i=0;i<7;i++) {
      const f=((ortam??0)*.56+i*.43)%1;
      g.top(x+21*Math.sin(i*7+f),ust-5-f*47,1,2+4*f,0x8eafc8,.5*(1-f));
    }
    if (kayn) for (let i = 0; i < 12; i++) {
      const f = ortam === null ? (i * 0.618) % 1 : (ortam * 0.8 + i * 0.618) % 1, dx = Math.sin(i * 7.3) * r * 0.62;
      g.top(x + dx, alt - 6 - f * (alt - seviye - 10), r * 0.3, 1.5 + f * 3, 0xe5fbff, 0.85);
    }
  });
  if (!boyutlu) { // 2B yedek
    ctx.save();
    dolu(ctx, x - 62, alt + 4, 124, 16, 4, d.isi ? "#E58A5A" : "#9AA2AB", "#47546A");
    dolu(ctx, x - r, ust, 2 * r, alt - ust, 6, "rgba(138,197,222,0.3)", "#47546A");
    dolu(ctx, x - r + 2, seviye, 2 * r - 4, alt - seviye - 2, 4, "rgba(117,199,208,0.6)");
    const tx = x + r * 0.55; dolu(ctx, tx - 4, tY, 8, alt - 10 - tY, 4, "#E6EEF3", "#6F99B0");
    dolu(ctx, tx - 2.5, termSev, 5, alt - 12 - termSev, 2, "#D85948");
    ctx.restore();
  }
}

function okumalar(ctx, d) {
  yazi(ctx, "Kronometre: " + nicelikTR(Math.round(d.dk), "dk", 0), 8, 312, { boyut: 20, kalin: true, renk: INK });
  yazi(ctx, "Termometre: " + nicelikTR(Math.round(d.T), "°C", 0), 8, 336, { boyut: 20, kalin: true, renk: SICAK });
}

function tablo(ctx, d) {
  const a = yumusat(d.tabloA);
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  const son = d.satirSayisi;
  dolu(ctx, TABLO_X, TABLO_Y, TABLO_W, SATIR * 9 + 4, 8, "rgba(255,252,246,0.9)", INK);
  yazi(ctx, "dk", TABLO_X + 32, TABLO_Y + 18, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
  yazi(ctx, "°C", TABLO_X + 90, TABLO_Y + 18, { boyut: 20, kalin: true, renk: SICAK, hiza: "center" });
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(TABLO_X + 6, TABLO_Y + SATIR); ctx.lineTo(TABLO_X + TABLO_W - 6, TABLO_Y + SATIR); ctx.stroke();
  for (let k = 0; k < Math.min(son, VERI.length); k++) {
    const y = TABLO_Y + SATIR * (k + 1) + 20;
    const yeni = k === son - 1 && d.yeniSatir > 0;
    if (yeni) { ctx.fillStyle = alfaRenk("#F2C14E", 0.45); ctx.fillRect(TABLO_X + 4, y - 18, TABLO_W - 8, SATIR - 1); }
    yazi(ctx, String(k), TABLO_X + 32, y, { boyut: 20, renk: INK, hiza: "center" });
    yazi(ctx, String(VERI[k]), TABLO_X + 90, y, { boyut: 20, renk: INK, hiza: "center" });
  }
  ctx.restore();
}

function grafik(ctx, d) {
  const a = yumusat(d.grafikA);
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.lineWidth = 1; ctx.strokeStyle = tema.kalin;
  for (let T = 0; T <= 100; T += 20) { ctx.beginPath(); ctx.moveTo(PX0, gy(T)); ctx.lineTo(PX1, gy(T)); ctx.stroke(); }
  for (let k = 0; k <= 7; k++) { ctx.beginPath(); ctx.moveTo(gx(k), PY0); ctx.lineTo(gx(k), PY1); ctx.stroke(); }
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(PX0, PY0 - 6); ctx.lineTo(PX0, PY1); ctx.lineTo(PX1 + 6, PY1); ctx.stroke();
  for (let T = 0; T <= 100; T += 20) yazi(ctx, String(T), PX0 - 6, gy(T) + 7, { boyut: 20, renk: INK, hiza: "right" });
  for (let k = 0; k <= 7; k++) yazi(ctx, String(k), gx(k), PY1 + 24, { boyut: 20, renk: INK, hiza: "center" });
  yazi(ctx, "Zaman (dk)", (PX0 + PX1) / 2, PY1 + 48, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
  ctx.save(); ctx.translate(318, (PY0 + PY1) / 2); ctx.rotate(-Math.PI / 2);
  yazi(ctx, "Sıcaklık (°C)", 0, 0, { boyut: 20, kalin: true, renk: INK, hiza: "center" }); ctx.restore();
  // çizgi: 0'dan d.cizgiDk'ye kadar
  if (d.cizgiDk > 0) {
    ctx.strokeStyle = SOGUK; ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(gx(0), gy(VERI[0]));
    const kes = Math.floor(d.cizgiDk);
    for (let k = 1; k <= kes; k++) ctx.lineTo(gx(k), gy(VERI[k]));
    if (d.cizgiDk > kes && kes < 7) ctx.lineTo(gx(d.cizgiDk), gy(sicaklik(d.cizgiDk)));
    ctx.stroke();
  }
  for (let k = 0; k < VERI.length; k++) {
    const s = d.nokta[k]; if (s <= 0) continue;
    ctx.beginPath(); ctx.arc(gx(k), gy(VERI[k]), 4 + 4 * (1 - s) + 1.5, 0, Math.PI * 2);
    ctx.globalAlpha = a * s; ctx.fillStyle = SICAK; ctx.fill(); ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = a;
  }
  if (d.etiketDuz > 0) yazi(ctx, "Düzenli artış", 462, 238, { boyut: 20, kalin: true, renk: SOGUK, hiza: "center" });
  ctx.restore();
  if (d.etiketSabit > 0) { ctx.save(); ctx.globalAlpha = d.etiketSabit; yazi(ctx, "Kaynıyor: sabit", PX1, 66, { boyut: 20, kalin: true, renk: SICAK, hiza: "right" }); ctx.restore(); }
}

export function durum(kare) {
  const pt = kare.ilerleme("points"), ln = kare.ilerleme("line"), cl = kare.ilerleme("close");
  const dk = dakika(kare), T = sicaklik(dk), olcum = kare.basladi("measure");
  const satirSayisi = olcum ? Math.min(VERI.length, Math.floor(dk + 1e-9) + 1) : 0; // k. satır, dk = k olunca eklenir
  const nokta = VERI.map((_, k) => k <= 5 ? yumusat(pencere(pt, k * 0.13, k * 0.13 + 0.3)) : yumusat(pencere(dk, k - 0.3, k)));
  const cizgiDk = kare.basladi("boil") ? dk : kare.basladi("line") ? 5 * ln : 0;
  return {
    dk, T, satirSayisi, yeniSatir: dk % 1 < 0.35 && dk < 7 ? 1 : 0, boyle: kare.basladi("boil"), isi: olcum,
    tabloA: olcum ? pencere(kare.ilerleme("measure"), 0, 0.04) + (kare.basladi("points") ? 1 : 0) : 0,
    grafikA: pencere(pt, 0, 0.2),
    nokta, cizgiDk, etiketDuz: pencere(ln, 0.7, 1) * (1 - pencere(kare.ilerleme("boil"), 0, 0.3)),
    etiketSabit: pencere(kare.ilerleme("boil"), 0.6, 0.9), kapanis: pencere(cl, 0, 0.35),
  };
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  ctx.save();
  dusenAlan(ctx, w, h);
  yazi(ctx, "Su ısınırken: ölçümden grafiğe", w / 2, 32, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  duzenek(ctx, lab, d, ortam);
  okumalar(ctx, d);
  tablo(ctx, d);
  grafik(ctx, d);
  if (d.kapanis > 0) {
    const a = yumusat(d.kapanis);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 8);
    yuvarlakDikdortgen(ctx, 40, 352, 505, 36, 10); ctx.fillStyle = "rgba(255,252,246,0.96)"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    yazi(ctx, "Fizik ölçer, matematik grafikle anlatır.", w / 2, 377, { boyut: 22, kalin: true, renk: INK, hiza: "center" });
    ctx.restore();
  }
  ctx.restore();
}
