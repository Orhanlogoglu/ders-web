// 10. sınıf Elektrik: tehlike ve topraklama sahnelerinin ortak çizimleri (mavi teknik çizim, 2026-12-24).
import { TC, saydam, kalem, alfaRenk } from "../anim/teknikCizim.js";
import { yazi } from "./_manyetikKuvvet.js";
import { kutucuk, cember, dolu } from "./_enerjiMavi.js";
export const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
/** Sağ sütun: [[yazı, renk, sıra]…] */
export const satir = (ctx, e, L, x = 366, y0 = 84, adim = 30) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.2 + 0.13 * (s ?? i)), t, x, y0 + adim * i, r || TC.cizgi));
export const TOPRAK = TC.ivme;
/** Zemin çizgisi ve altında tarama. */
export function toprak(ctx, x0, x1, y) { kalem(ctx, [[x0, y], [x1, y]], TOPRAK, 3); for (let x = x0 + 8; x < x1; x += 20) kalem(ctx, [[x, y + 3], [x - 8, y + 12]], alfaRenk(TOPRAK, 0.6), 1.6); }
/** Çamaşır makinesi; sol üst köşe (x, y). */
export function makine(ctx, x, y, w = 92, h = 110, renk = TC.cizgi) { kutucuk(ctx, x, y, w, h, renk, 0.12, 3); kalem(ctx, [[x, y + 22], [x + w, y + 22]], renk, 1.8); cember(ctx, x + w / 2, y + h * 0.6, w * 0.27, renk, 2.4); cember(ctx, x + w - 14, y + 11, 4, renk, 2); }
/** Küçük uyarı şimşeği. */
export function yildirim(ctx, x, y, s = 1, renk = TC.kuvvet) { const P = [[4, -16], [-8, 2], [0, 2], [-4, 16], [9, -4], [1, -4]].map(([a, b]) => [x + a * s, y + b * s]); dolu(ctx, P, renk, 0.7); kalem(ctx, [...P, P[0]], renk, 1.8); }
