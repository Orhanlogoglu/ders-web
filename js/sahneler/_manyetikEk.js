// 11. sınıf manyetizma eklerinin (öğretmen notu 2026-12-24) ortak çizimleri: alan bölgesi, satır yazıları, kapalı eğri üstünde akım yönü.
import { TC, saydam, evre, kalem, ok, alfaRenk } from "../anim/teknikCizim.js";
import { yazi, sayfaSimge, ucOk, ALAN, AKIM } from "./_manyetikKuvvet.js";
export const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
/** Sağ sütun: [metin, renk, sıra]. */
export const satir = (ctx, p, L, x = 366, y0 = 76, adim = 29) => L.forEach(([t, r, s], i) => m(ctx, evre(p, 0.06 + 0.13 * (s ?? i), 0.18 + 0.13 * (s ?? i)), t, x, y0 + adim * i, r || TC.cizgi));
/** Sayfaya dik düzgün alan bölgesi; isaret + ⊙, − ⊗. */
export function bolge(ctx, x0, y0, x1, y1, isaret, { adim = 42, a = 0.5, ad = true } = {}) { kalem(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], alfaRenk(ALAN, 0.55), 1.4, { kesik: [7, 6] }); const nx = Math.max(Math.floor((x1 - x0) / adim), 1), ny = Math.max(Math.floor((y1 - y0) / adim), 1); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) sayfaSimge(ctx, x0 + (x1 - x0) * (i + 0.5) / nx, y0 + (y1 - y0) * (j + 0.5) / ny, isaret, { r: 6.5, a }); if (ad) yazi(ctx, isaret > 0 ? "*B* ⊙" : "*B* ⊗", x0 + 4, y0 - 15, { renk: ALAN, ag: 700, boyut: 17 }); }
/** Kapalı nokta dizisi üstünde n akım oku; yon +1 dizinin yönünde. */
export function akimlar(ctx, P, yon, n = 4, a = 1) { if (a < 0.03 || !yon) return; const L = P.length; saydam(ctx, a, () => { for (let k = 0; k < n; k++) { const i = Math.floor((k + 0.5) * L / n) % L, q = P[i], r = P[(i + 1) % L]; const d = yon > 0 ? [r[0] - q[0], r[1] - q[1]] : [q[0] - r[0], q[1] - r[1]]; ucOk(ctx, (q[0] + r[0]) / 2, (q[1] + r[1]) / 2, Math.atan2(-d[1], d[0]), 16, AKIM); } }); }
export const cemberNk = (x, y, rx, ry = rx, n = 48) => Array.from({ length: n }, (_, i) => [x + rx * Math.cos(i * 2 * Math.PI / n), y - ry * Math.sin(i * 2 * Math.PI / n)]);
export const kapali = (P) => [...P, P[0]];
