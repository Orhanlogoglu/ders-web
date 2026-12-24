// Tork ve denge sahnelerinin ortak çizimleri (12. sınıf Maarif; web'e özel, 2026-12-24).
import { TC, kalem, ok, disk, alfaRenk } from "../anim/teknikCizim.js";
import { dolu, kutucuk } from "./_enerjiMavi.js";
import { daire, kure } from "./_gok.js";
/** Anahtar: cıvata (x, y)'de, kol a açısında (ekran, + aşağı), boy L. Ucunu döndürür. */
export function anahtar(ctx, x, y, L, a = 0, renk = TC.cizgi) { const d = [Math.cos(a), Math.sin(a)], n = [-d[1], d[0]], P = (q, z) => [x + q * d[0] + z * n[0], y + q * d[1] + z * n[1]], K = [P(18, -7), P(L + 8, -9), P(L + 8, 9), P(18, 7)]; dolu(ctx, K, renk, 0.22); kalem(ctx, [...K, K[0]], renk, 2.4); kure(ctx, x, y, 20, renk, 0.22); kalem(ctx, Array.from({ length: 7 }, (_, i) => [x + 11 * Math.cos(a + i * Math.PI / 3), y + 11 * Math.sin(a + i * Math.PI / 3)]), TC.konum, 2.4); return P(L, 0); }
/** Çubuk: ortası (x, y), eğim a (rad, + saat yönü), yarı boy L; P(q): ortadan q uzaktaki nokta. */
export function cubuk(ctx, x, y, L, a = 0, renk = TC.cizgi, kal = 5, L2 = L) { const P = (q, z = 0) => [x + q * Math.cos(a) - z * Math.sin(a), y + q * Math.sin(a) + z * Math.cos(a)], K = [P(-L, -kal), P(L2, -kal), P(L2, kal), P(-L, kal)]; dolu(ctx, K, renk, 0.22); kalem(ctx, [...K, K[0]], renk, 2.2); return P; }
/** Üçgen destek; tepesi (x, y). */
export const destek = (ctx, x, y, s = 1, renk = TC.ivme) => { const K = [[x, y], [x + 18 * s, y + 32 * s], [x - 18 * s, y + 32 * s]]; dolu(ctx, K, renk, 0.3); kalem(ctx, [...K, K[0]], renk, 2.4); };
/** Kütle / ağırlık merkezi işareti. */
export function merkez(ctx, x, y, renk = TC.konum, r = 9) { daire(ctx, x, y, r, renk, 2.4); kalem(ctx, [[x - r - 4, y], [x + r + 4, y]], renk, 1.8); kalem(ctx, [[x, y - r - 4], [x, y + r + 4]], renk, 1.8); }
/** Çokgenin alan merkezi. */
export const agirlik = (P) => { let A = 0, X = 0, Y = 0; P.forEach(([x, y], i) => { const [a, b] = P[(i + 1) % P.length], c = x * b - a * y; A += c; X += (x + a) * c; Y += (y + b) * c; }); return [X / (3 * A), Y / (3 * A)]; };
export const duvar = (ctx, x, y0, y1, yon = -1) => { kalem(ctx, [[x, y0], [x, y1]], TC.ivme, 3); for (let y = y0 + 8; y < y1; y += 20) kalem(ctx, [[x + yon * 3, y], [x + yon * 13, y + 8]], alfaRenk(TC.ivme, 0.6), 1.6); };
