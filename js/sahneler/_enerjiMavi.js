// 10. sınıf Enerji sahnelerinin ortak çizimleri (mavi teknik çizim, 2026-12-24): enerji çubukları, çöp insan, sandık, çanak pist.
import { TC, kalem, alfaRenk } from "../anim/teknikCizim.js";
import { yazi } from "./_manyetikKuvvet.js";
import { ond } from "./_yol.js";
export const EN = { kinetik: TC.hiz, potansiyel: TC.konum, isi: TC.ivme, esneklik: TC.surtunme, kimyasal: TC.kuvvet };
export const dolu = (ctx, nk, renk, a = 0.3) => { ctx.beginPath(); nk.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.closePath(); ctx.fillStyle = alfaRenk(renk, a); ctx.fill(); };
export const kutucuk = (ctx, x, y, w, h, renk = TC.cizgi, a = 0.25, kal = 2.2) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; dolu(ctx, P, renk, a); kalem(ctx, [...P, P[0]], renk, kal); };
/** Dikey enerji çubukları. L: [[ad, değer, renk, (yazı)]]; k: {x, y (taban), w (çubuk), ara, h (en çok değerin boyu), cok, birim}. */
export function cubuklar(ctx, k, L) {
  const { x, y, w = 38, ara = 22, h, cok, birim = "", boyut = 15 } = k; kalem(ctx, [[x - 10, y], [x + L.length * (w + ara) - ara + 10, y]], TC.cizgi, 2);
  L.forEach(([ad, d, renk, m], i) => { const q = x + i * (w + ara), b = h * Math.max(d, 0) / cok; if (b > 1) kutucuk(ctx, q, y - b, w, b, renk, 0.45); yazi(ctx, ad, q + w / 2, y + 15, { hiza: "center", boyut, renk, ag: 700 }); yazi(ctx, m ?? ond(d) + birim, q + w / 2, y - b - 13, { hiza: "center", boyut, renk, ag: 700 }); });
}
/** Yatay yığılmış çubuk: toplam boy w'ye karşılık gelir. */
export function yigin(ctx, x, y, w, h, toplam, L) { let q = x; for (const [d, renk] of L) { const b = w * Math.max(d, 0) / toplam; if (b > 1) kutucuk(ctx, q, y, b, h, renk, 0.45, 1.6); q += b; } kalem(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], TC.cizgi, 2); }
const cember = (ctx, x, y, r, renk, kal = 2) => kalem(ctx, Array.from({ length: 21 }, (_, i) => [x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]), renk, kal);
export { cember };
/** Kolları ileri uzanan insan (iten, çeken, tutan). el: ellerin yeri [x, y]; egik: gövdenin öne eğimi. */
export function insan(ctx, x, y, { renk = TC.cizgi, yon = 1, el = null, egik = 0, adim = null, s = 1 } = {}) { const a = adim == null ? 0.4 : Math.sin(adim * 2 * Math.PI), O = [x + yon * egik * 0.9, y - 46 * s], K = [x, y - 24 * s]; cember(ctx, O[0] + yon * egik * 0.25, O[1] - 9 * s, 7.5 * s, renk, 2.2); kalem(ctx, [O, K], renk, 2.8); for (const k of [-1, 1]) kalem(ctx, [K, [x + k * a * 7 * s, y - 12 * s], [x + k * a * 13 * s, y]], renk, 2.6); const E = el ?? [x + yon * 16 * s, y - 28 * s]; kalem(ctx, [O, [(O[0] + E[0]) / 2, (O[1] + E[1]) / 2 + 3], E], renk, 2.4); }
/** Çanak pist: x −1…1 → [px, py]; merkez cx, taban y, yarı genişlik A, kenar yüksekliği H. */
export const canak = (cx, y, A, H) => (u) => [cx + A * u, y - H * u * u];
export const canakCiz = (ctx, P) => { const L = Array.from({ length: 41 }, (_, i) => P(-1.08 + 2.16 * i / 40)); kalem(ctx, L, TC.cizgi, 3); };
export const kizak = (ctx, [x, y], renk = TC.konum) => { kalem(ctx, [[x - 15, y - 4], [x + 15, y - 4]], renk, 3); cember(ctx, x, y - 13, 8, renk, 2.4); };
