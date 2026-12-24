// Kırılma sahnelerinin ve oyunlarının ortak hesabı ve çizimi (11. sınıf Optik, 2026-12-24). Açılar derece, normalden ölçülür.
import { TC, saydam, kalem } from "../anim/teknikCizim.js";
import { DER } from "./_optik.js";
/** Kırılma açısı; tam yansımada null. */
export function kir(i, n1, n2) { const s = n1 * Math.sin(i * DER) / n2; return Math.abs(s) > 1 + 1e-9 ? null : Math.asin(Math.min(Math.max(s, -1), 1)) / DER; }
export const sinirAcisi = (n1, n2) => Math.asin(n2 / n1) / DER;
/** Saydam ortam alanı. */
export function ortamAlani(ctx, x, y, w, h, renk = TC.hiz, a = 0.16) { saydam(ctx, a, () => { ctx.fillStyle = renk; ctx.fillRect(x, y, w, h); }); }
export const yuzey = (ctx, x0, x1, y) => kalem(ctx, [[x0, y], [x1, y]], TC.cizgi, 2.4);
/** Kaynak S'den çıkıp y = Y yüzeyinde x noktalarında kırılan ışınlar: gidiş birim yönleri ve uzantıların kesişimi. */
export function yuzeyGoruntusu(S, Y, xs, n1, n2) {
  const yon = Math.sign(Y - S[1]), d = xs.map((x) => { const i = Math.atan((x - S[0]) / Math.abs(Y - S[1])) / DER, r = kir(i, n1, n2) * DER; return [Math.sin(r), yon * Math.cos(r)]; });
  const [a, b] = d, m1 = a[0] / a[1], m2 = b[0] / b[1], y = Y + (xs[0] - xs[1]) / (m2 - m1); return { d, I: [xs[0] + m1 * (y - Y), y] };
}
