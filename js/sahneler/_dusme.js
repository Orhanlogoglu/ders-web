// Serbest düşme ve sürtünme animasyon sahneleri için ortak yerel yardımcılar.
// Swift karşılıkları: SceneStyle (drawGlow, drawShadedBall, drawPhotoBackdrop, drawPaperCard, drawRuler, drawVector halo'lu),
// PlotMapping, SceneSpace, ArrowPaths, Text(...).measure; sahne modelinin window/stagger işlevleri.
import { RENK, sinirla, yumusat, yuvarlakDikdortgen, alfaRenk, ok } from "../anim/cizim.js";

export const R = {
  mürekkep: "#2A313B", ikincil: "#5B6470", hale: "#FFFFFF", kagit: "#FBFAF4",
  izgara: "#9CCBD6", izgaraKoyu: "#6FB3C4",
  hiz: "#0066E6", hizKoyu: "#3EA6FF", ivme: "#A65A00", ivmeKoyu: "#FFA94D", kuvvet: "#CC1F3A", dogru: "#1B7A3A",
  labUst: "#F5F6F7", labAlt: "#E7E9EC",
};
export const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Swift `window`. */
export function pencere(ilerleme, bas, son) {
  if (!(son > bas)) return ilerleme >= son ? 1 : 0;
  return sinirla((ilerleme - bas) / (son - bas));
}
/** Swift `stagger`: sırayla beliren öğeler. */
export function sirala(ilerleme, indeks, sayi, pen, son = 1) {
  if (!(sayi > 1)) return pencere(ilerleme, 0, son);
  const genislik = pen * son, bas = indeks * (son - genislik) / (sayi - 1);
  return pencere(ilerleme, bas, bas + genislik);
}

// ---------- Yazı ----------
const SATIR = 1.2; // SwiftUI satır yüksekliği ≈ 1,2 × boyut (20 pt → 24)
export const satirYuksekligi = (boyut = 20) => Math.round(boyut * SATIR);

function parcala(metin) {
  return String(metin).split(/(\*[^*]+\*)/).filter(Boolean)
    .map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { t: p.slice(1, -1), i: true } : { t: p, i: false }));
}
const yaziTipi = (i, ag, boyut) => `${i ? "italic " : ""}${ag} ${boyut}px ${AILE}`;
/** Metnin genişliği (*eğik* işaretli parçalar dahil). ag: font ağırlığı (500 medium, 600 semibold, 700 bold, 800 heavy). */
export function olc(ctx, metin, ag = 500, boyut = 20) {
  let g = 0;
  for (const p of parcala(metin)) { ctx.font = yaziTipi(p.i, ag, boyut); g += ctx.measureText(p.t).width; }
  return g;
}
/** SwiftUI `context.draw(text, at:, anchor:)`. capa: leading, trailing, center, top, topLeading, topTrailing, bottom, bottomLeading, bottomTrailing. */
export function yaz(ctx, metin, x, y, { ag = 500, boyut = 20, renk = R.mürekkep, capa = "leading" } = {}) {
  const yatay = /railing|Trailing/.test(capa) ? "right" : /eading/.test(capa) ? "left" : "center";
  const dikey = /^top/.test(capa) ? "top" : /^bottom/.test(capa) ? "bottom" : "middle";
  const parcalar = parcala(metin);
  let toplam = 0;
  for (const p of parcalar) { ctx.font = yaziTipi(p.i, ag, boyut); p.g = ctx.measureText(p.t).width; toplam += p.g; }
  let cx = yatay === "center" ? x - toplam / 2 : yatay === "right" ? x - toplam : x;
  ctx.textAlign = "left"; ctx.textBaseline = dikey; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = yaziTipi(p.i, ag, boyut); ctx.fillText(p.t, cx, y); cx += p.g; }
  return toplam;
}

// ---------- Genel çizim ----------
export function daire(ctx, x, y, r, renk) {
  ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
/** Çizgi dizisi. */
export function cizgi(ctx, noktalar, renk, kalinlik, { kesik = null, uc = "round" } = {}) {
  if (noktalar.length < 2) return;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(noktalar[0][0], noktalar[0][1]);
  for (let i = 1; i < noktalar.length; i++) ctx.lineTo(noktalar[i][0], noktalar[i][1]);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = "round";
  if (kesik) ctx.setLineDash(kesik);
  ctx.stroke(); ctx.restore();
}
/** Grup saydamlığı: `ctx.opacity = a` (mutlak, çarpmaz: Swift `layer.opacity = a`). */
export function katman(ctx, a, cizici) {
  ctx.save(); ctx.globalAlpha = sinirla(a); try { cizici(); } finally { ctx.restore(); }
}
/** Swift `drawLayer` + opacity: grubu tek parça olarak çizip saydamlıkla bindirir (a < 1 iken ekran dışı tuval kullanır). */
export function grup(ctx, a, cizici) {
  a = sinirla(a);
  if (a >= 1) { cizici(ctx); return; }
  if (!(a > 0)) return;
  const cv = ctx.canvas, off = document.createElement("canvas");
  off.width = cv.width; off.height = cv.height;
  const o = off.getContext("2d");
  o.setTransform(ctx.getTransform());
  cizici(o);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= a; ctx.drawImage(off, 0, 0); ctx.restore();
}
/** Swift `opacity *= a`: çarpar. */
export function katmanCarp(ctx, a, cizici) {
  ctx.save(); ctx.globalAlpha *= sinirla(a); try { cizici(); } finally { ctx.restore(); }
}
export function grad(ctx, x0, y0, x1, y1, duraklar) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [t, c] of duraklar) g.addColorStop(t, c);
  return g;
}

/** Işık halesi (drawGlow): merkezde renk, kenarda saydam. */
export function isik(ctx, x, y, r, hex, opaklik = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, alfaRenk(hex, opaklik)); g.addColorStop(1, alfaRenk(hex, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
/** Gölgeli top (drawShadedBall): taban renk, kenarda koyulaşma, sol üstte ışık. */
export function golgeliTop(ctx, x, y, r, hex, opaklik = 1) {
  ctx.save(); ctx.globalAlpha *= opaklik;
  const disk = () => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };
  disk(); ctx.fillStyle = hex; ctx.fill();
  let g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  disk(); ctx.fillStyle = g; ctx.fill();
  const lx = x - r * 0.35, ly = y - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  disk(); ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}
/** Cismin altındaki yumuşak gölge (drawSoftShadow: bulanık elips). */
export function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik = 0.22) {
  ctx.save();
  ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
/** Stroboskop fotoğrafı karanlığı (drawPhotoBackdrop). */
export function fotoZemin(ctx, x, y, w, h, r = 14) {
  ctx.save();
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = grad(ctx, 0, y, 0, y + h, [[0, "#262B34"], [1, "#0C0E12"]]); ctx.fill();
  const mx = x + w * 0.45, my = y + h * 0.45, er = Math.max(w, h) * 0.8;
  const g = ctx.createRadialGradient(mx, my, 0, mx, my, er);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}
/** Kareli kâğıt kartı (drawPaperCard): gölgeli, köşe 12. */
export function kagitKarti(ctx, x, y, w, h, r = 12) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}
/** Pirinç cetvel (drawRuler). ticks: [{y, major}]. */
export function cetvel(ctx, x, y, w, h, ticks) {
  ctx.save();
  yuvarlakDikdortgen(ctx, x, y, w, h, 3);
  ctx.fillStyle = grad(ctx, x, 0, x + w, 0, [[0, "rgb(185,137,44)"], [0.45, "rgb(243,210,126)"], [1, "rgb(168,122,34)"]]); ctx.fill();
  ctx.beginPath();
  for (const t of ticks) { ctx.moveTo(x, t.y); ctx.lineTo(x + (t.major ? w * 0.55 : w * 0.32), t.y); }
  ctx.strokeStyle = "rgb(74,50,8)"; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
  ctx.restore();
}
/** Haleli vektör oku (SceneStyle.drawVector(halo:)): halenin rengi verilir. */
export function haleliOk(ctx, x0, y0, x1, y1, renk, hale, kalinlik = 4) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.hypot(dx, dy);
  if (uz <= kalinlik * 2) return;
  const ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  const uc = () => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari); ctx.closePath(); };
  const govde = (c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by); ctx.stroke(); };
  govde(hale, kalinlik + 5); ctx.fillStyle = hale; uc(); ctx.fill();
  uc(); ctx.strokeStyle = hale; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke();
  govde(renk, kalinlik); ctx.fillStyle = renk; uc(); ctx.fill();
}
/** Halesiz ok (ArrowPaths.draw / drawVector). */
export function duzOk(ctx, x0, y0, x1, y1, renk, kalinlik = 4) {
  ok(ctx, x0, y0, x1, y1, { renk, kalinlik, hale: false });
}

/** PlotMapping: dünya → ekran. rect {x,y,w,h}. */
export function harita(rect, xa, xb, ya, yb) {
  const m = {
    rect, xa, xb, ya, yb,
    sx: (v) => rect.x + rect.w * (xb > xa ? (v - xa) / (xb - xa) : 0),
    sy: (v) => rect.y + rect.h - rect.h * (yb > ya ? (v - ya) / (yb - ya) : 0),
    p: (x, y) => [m.sx(x), m.sy(y)],
  };
  return m;
}

/** Etiketleri üst üste binmesin diye aşağı kaydırır (spread). */
export function yay(istenen, yukseklik, bosluk = 2) {
  const s = [];
  for (const v of istenen) s.push(s.length ? Math.max(v, s[s.length - 1] + yukseklik + bosluk) : v);
  return s;
}

export { RENK, sinirla, yumusat, alfaRenk, yuvarlakDikdortgen };
