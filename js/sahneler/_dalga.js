// 10. sınıf Dalgalar sahnelerinin ortak çizimleri: sarkaç, yay, dalga çizgisi, atma (mavi teknik çizim, 2026-12-24).
import { TC, kalem, disk, alfaRenk } from "../anim/teknikCizim.js";
import { cember, dolu } from "./_enerjiMavi.js";
export const PI2 = 2 * Math.PI;
/** y = F(x) eğrisinin noktaları. */
export const egri = (F, x0, x1, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, F(x)]; });
export const sinus = (y, A, lam, faz = 0) => (x) => y - A * Math.sin(PI2 * (x / lam - faz));
/** Çan biçimli atma: yükseklik A, yarı genişlik g, tepe x0. */
export const can = (x0, A, g = 26) => (x) => A * Math.exp(-(((x - x0) / g) ** 2));
export function tavan(ctx, x0, x1, y) { kalem(ctx, [[x0, y], [x1, y]], TC.cizgi, 3); for (let x = x0 + 6; x < x1; x += 14) kalem(ctx, [[x, y - 2], [x + 8, y - 10]], alfaRenk(TC.cizgi, 0.55), 1.5); }
/** Sarkaç; cismin merkezini döndürür. */
export function sarkac(ctx, x, y, L, a, { r = 13, renk = TC.konum, ip = TC.cizgi } = {}) { const X = x + L * Math.sin(a), Y = y + L * Math.cos(a); kalem(ctx, [[x, y], [X, Y]], ip, 2); disk(ctx, x, y, 4, TC.cizgi); disk(ctx, X, Y, r, renk); cember(ctx, X, Y, r, TC.cizgi, 2); return [X, Y]; }
/** Düşey yay. */
export function yay(ctx, x, y0, y1, { n = 8, g = 13, renk = TC.surtunme, kal = 2.6 } = {}) { const a = y0 + 10, b = y1 - 10; kalem(ctx, [[x, y0], [x, a], ...Array.from({ length: 2 * n }, (_, i) => [x + (i % 2 ? -g : g), a + (b - a) * (i + 0.5) / (2 * n)]), [x, b], [x, y1]], renk, kal); }
/** Yatay sarmal yay: halka yerleri X. */
export const halkalar = (ctx, X, y, h = 26, renk = TC.cizgi) => { X.forEach((x) => { ctx.beginPath(); ctx.ellipse(x, y, 6, h, 0, 0, 7); ctx.strokeStyle = renk; ctx.lineWidth = 2.2; ctx.stroke(); }); };
export const kutle = (ctx, x, y, b, renk = TC.konum) => { const P = [[x - b, y], [x + b, y], [x + b, y + 2 * b], [x - b, y + 2 * b]]; dolu(ctx, P, renk, 0.4); kalem(ctx, [...P, P[0]], renk, 2.6); };
