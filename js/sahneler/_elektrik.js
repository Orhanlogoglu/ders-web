// 10. sınıf Elektrik animasyon sahnelerinin (electronDriftCircuit, chargeCurrentGraphs, varyingCurrentCharge, wetDrySkinSafety,
// ohmLawSlope, bulbVsResistorVI, groundingCurrentSplit, batteryLifeCompare) ortak Swift karşılıkları: SceneStyle (laboratuvar zemini,
// kâğıt kartı, parlama, gölgeli top), PlotMapping, TRFormat, Text(anchor:) ve eksen/grafik çizimi. Swift'te aynı kod 8 görünümde yinelenir.
// Not: SwiftUI `g.opacity *= x` çarpar; Canvas `globalAlpha` ile aynı: `kat`.
import { RENK, yuvarlakDikdortgen, dikeyGrad, ok as okCiz, yumusat, alfaRenk } from "../anim/cizim.js";

export const R = {
  // SceneStyle.Palette (açık)
  labUst: "#F5F6F7", labAlt: "#E7E9EC", murekkep: "#2A313B", ikincil: "#5B6470", hale: "#FFFFFF",
  celikUst: "#E3E6E9", celikAlt: "#9AA2AB", demirKenar: "#7D858F", kagit: "#FBFAF4",
  // Theme.Palette
  hiz: RENK.vurgu, ivme: RENK.uyari, dogru: RENK.dogru, yanlis: RENK.kuvvet,
};

export const DAR = " "; // TRFormat.narrowSpace
const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Swift `TRFormat.number` (sondaki sıfırlar atılır; 4 haneli sayılar gruplanmaz). */
export function sayi(deger, ondalik = 2) {
  if (!Number.isFinite(deger)) return "—";
  const olcek = 10 ** Math.max(0, Math.min(ondalik, 9));
  const olcekli = Math.round(Math.abs(deger) * olcek);
  const tam = Math.floor(olcekli / olcek), kes = olcekli % olcek;
  let s = String(tam);
  if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, DAR);
  if (ondalik > 0 && kes > 0) s += "," + String(kes).padStart(Math.max(0, Math.min(ondalik, 9)), "0").replace(/0+$/, "");
  if (deger < 0 && olcekli > 0) s = "−" + s;
  return s;
}
/** Swift `TRFormat.quantity`. */
export const nicelik = (deger, birim, ondalik = 2) => sayi(deger, ondalik) + DAR + birim;

/** Swift `context.draw(Text(...).font(...), at:, anchor:)`: 20 pt; `agirlik` 500 (plainFont) ya da 700 (boldFont).
 *  `anchor`: "tl" topLeading, "t" top, "tr" topTrailing, "l" leading, "c" center, "r" trailing, "bl", "b", "br".
 *  Metinde *eğik* parçalar `RichText.attributed` gibi italik çizilir. Genişliği döndürür. */
export function yaz(ctx, metin, x, y, anchor = "c", renk = R.murekkep, agirlik = 700) {
  const parcalar = String(metin).split(/(\*[^*]+\*)/).filter(Boolean)
    .map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { t: p.slice(1, -1), i: true } : { t: p, i: false }));
  const font = (i) => `${i ? "italic " : ""}${agirlik} 20px ${AILE}`;
  let toplam = 0;
  for (const p of parcalar) { ctx.font = font(p.i); p.g = ctx.measureText(p.t).width; toplam += p.g; }
  const yatay = ["tl", "l", "bl"].includes(anchor) ? "l" : ["tr", "r", "br"].includes(anchor) ? "r" : "c";
  const dikey = anchor[0] === "t" ? "top" : anchor[0] === "b" ? "bottom" : "middle";
  let cx = yatay === "c" ? x - toplam / 2 : yatay === "r" ? x - toplam : x;
  ctx.textAlign = "left"; ctx.textBaseline = dikey; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = font(p.i); ctx.fillText(p.t, cx, y); cx += p.g; }
  return toplam;
}
export const kalin = (ctx, m, x, y, a, renk) => yaz(ctx, m, x, y, a, renk, 700);
export const duz = (ctx, m, x, y, a, renk) => yaz(ctx, m, x, y, a, renk, 500);

/** Saydamlığı ÇARPAN katman (Swift `var g = context; g.opacity *= a`). */
export function kat(ctx, a, cizici) {
  ctx.save(); ctx.globalAlpha *= a;
  try { cizici(); } finally { ctx.restore(); }
}

/** Laboratuvar duvarı (drawLabBackdrop). */
export function labZemini(ctx, w, h) {
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt);
  ctx.fillRect(0, 0, w, h);
}

/** Kâğıt kartı (drawPaperCard): gölgeli, köşe yarıçapı 12. */
export function kagitKarti(ctx, k, yaricap = 12) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, k.x, k.y, k.w, k.h, yaricap);
  ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}

/** Dikdörtgen (CGRect) yardımcısı. */
export const dik = (x, y, w, h) => ({ x, y, w, h, minX: x, minY: y, maxX: x + w, maxY: y + h, midX: x + w / 2, midY: y + h / 2 });

/** Dolu daire (fillCircle). `renk` CSS rengi. */
export function daire(ctx, cx, cy, r, renk) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
}

/** Işık halesi (drawGlow): merkezde `renk` (r,g,b dizisi) × opaklık, kenarda saydam. */
export function parlama(ctx, cx, cy, r, rgb, opaklik) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${opaklik})`); g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
}

/** Gölgeli top (drawShadedBall): taban renk, kenarda koyulaşma, sol üstte ışık. */
export function golgeliTop(ctx, cx, cy, r, renk) {
  daire(ctx, cx, cy, r, renk);
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
}

/** Çizgi dizisi çizer (Swift stroke): uç "butt"/"round", isteğe bağlı kesik. */
export function cizgi(ctx, noktalar, renk, kalinlik, { uc = "butt", birlesim = "miter", kesik = null } = {}) {
  ctx.save();
  ctx.beginPath(); noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = birlesim;
  if (kesik) ctx.setLineDash(kesik);
  ctx.stroke(); ctx.restore();
}

/** Yuvarlak köşeli dikdörtgenin dolgusu ve/veya çizgisi. */
export function kutu(ctx, k, yaricap, { dolgu = null, cizgiRenk = null, kalinlik = 1 } = {}) {
  yuvarlakDikdortgen(ctx, k.x, k.y, k.w, k.h, yaricap);
  if (dolgu) { ctx.fillStyle = dolgu; ctx.fill(); }
  if (cizgiRenk) { ctx.strokeStyle = cizgiRenk; ctx.lineWidth = kalinlik; ctx.stroke(); }
}

/** PlotMapping(rect:xRange:yRange:): doğrusal eşleme (x, y aralıkları dikdörtgeni doldurur). */
export function eslem(rect, xa, ya) {
  const sx = (x) => rect.minX + rect.w * ((xa[1] - xa[0]) > 0 ? (x - xa[0]) / (xa[1] - xa[0]) : 0);
  const sy = (y) => rect.maxY - rect.h * ((ya[1] - ya[0]) > 0 ? (y - ya[0]) / (ya[1] - ya[0]) : 0);
  return { sx, sy, p: (x, y) => [sx(x), sy(y)] };
}

/** Grafik eksenleri: halesiz, ink, kalınlık 2 (Swift `g.drawVector(... color: palette.ink, lineWidth: 2)`). */
export function eksenler(ctx, plot) {
  ctx.save();
  okCiz(ctx, plot.minX, plot.maxY, plot.maxX, plot.maxY, { renk: R.murekkep, kalinlik: 2, hale: false });
  okCiz(ctx, plot.minX, plot.maxY, plot.minX, plot.minY, { renk: R.murekkep, kalinlik: 2, hale: false });
  ctx.restore();
}

/** Haleli (palette.halo) ya da halesiz ok. */
export function ok(ctx, x0, y0, x1, y1, renk, kalinlik, hale = true) {
  ctx.save(); okCiz(ctx, x0, y0, x1, y1, { renk, kalinlik, hale }); ctx.restore();
}

export { yumusat, alfaRenk };
