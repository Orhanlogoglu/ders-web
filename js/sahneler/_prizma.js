// Lif ve prizma çizimlerinin ortakları (11. sınıf Optik, 2026-12-24). Açılar derece.
import { TC, saydam, kalem } from "../anim/teknikCizim.js";
import { DER } from "./_optik.js";
import { kir } from "./_kirilma.js";
/** Saydam cisim: dolgu + tebeşir kenar. */
export function cam(ctx, nk, renk = TC.hiz, a = 0.2) { saydam(ctx, a, () => { ctx.beginPath(); nk.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.closePath(); ctx.fillStyle = renk; ctx.fill(); }); kalem(ctx, [...nk, nk[0]], TC.cizgi, 2.2); }
/** Düz lifte zikzak: (x,y) noktasından eksenle `fi` derece açıyla, yu–ya duvarları arasında xs'e kadar. */
export function zikzak(x, y, fi, yu, ya, xs, yukari = true) { const P = [[x, y]], m = Math.tan(fi * DER); let s = yukari ? -1 : 1; for (let k = 0; k < 60; k++) { const hy = s < 0 ? yu : ya, dx = Math.abs(hy - y) / Math.max(m, 1e-6); if (x + dx >= xs) { P.push([xs, y + s * m * (xs - x)]); break; } x += dx; y = hy; s = -s; P.push([x, y]); } return P; }
/** Prizma açıları: r1 + i2 = A; e null ise tam yansıma. */
export function prizma(A, n, i1, no = 1) { const r1 = kir(i1, no, n), i2 = A - r1, e = kir(i2, n, no); return { r1, i2, e, d: e == null ? null : i1 + e - A }; }
/** Tepesi yukarıda 60°'lik prizma: T tepe, L kenar; ışın sol yüzün ortasından girer. */
export function eskenar(T, L) { const s = L / 2, h = L * Math.sqrt(3) / 2; return { nk: [T, [T[0] + s, T[1] + h], [T[0] - s, T[1] + h]], P: [T[0] - s / 2, T[1] + h / 2], T, L }; }
export function eskenarYol(E, n, i1, no, gel, cik) {
  const a = prizma(60, n, i1, no), D = (t) => [Math.cos(t * DER), Math.sin(t * DER)], d1 = D(30 - i1), d2 = D(30 - a.r1), N = [Math.sqrt(3) / 2, -0.5], { P, T } = E;
  const s = -((P[0] - T[0]) * N[0] + (P[1] - T[1]) * N[1]) / (d2[0] * N[0] + d2[1] * N[1]), Q = [P[0] + s * d2[0], P[1] + s * d2[1]], A = [P[0] - gel * d1[0], P[1] - gel * d1[1]], d3 = a.e == null ? null : D(a.e - 30);
  return { ...a, A, P, Q, d1, d3, C: d3 && [Q[0] + cik * d3[0], Q[1] + cik * d3[1]] };
}
