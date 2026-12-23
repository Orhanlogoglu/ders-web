// Manyetizma oyunlarının ortak çizimleri (teknik çizim stili): sayfaya dik simge, alan dokusu, akım oku. Fizik içermez.
import { TC, tebesirCiz, alfaRenk, kalem, ok } from "../anim/teknikCizim.js";
export const AKIM = TC.ivme, ALAN = TC.konum;
/** ⊙ (isaret > 0, okuyucuya) ya da ⊗ (isaret < 0, sayfaya). */
export function sayfaya(ctx, x, y, isaret, r, renk, zeminli = true) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (zeminli) { ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(renk, 0.22); ctx.fill(); } tebesirCiz(ctx, renk, r > 9 ? 2.4 : 1.5);
  if (isaret > 0) { ctx.beginPath(); ctx.arc(x, y, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill(); }
  else { const k = r * 0.62; for (const s of [-1, 1]) kalem(ctx, [[x - k, y - s * k], [x + k, y + s * k]], renk, r > 9 ? 2.4 : 1.4); }
}
/** Sayfaya dik düzgün alan. */
export function alanDokusu(ctx, x0, y0, x1, y1, isaret, adim = 46, a = 0.5) { for (let y = y0 + adim / 2; y < y1; y += adim) for (let x = x0 + adim / 2; x < x1; x += adim) sayfaya(ctx, x, y, isaret, 7, alfaRenk(ALAN, a), false); }
/** Yatay cetvel. */
export { cetvel, otur } from "./coulombGame.js";
/** Ortadan ok başlı tel parçası. */
export function akimOku(ctx, x0, y0, x1, y1) { ok(ctx, x0, y0, x1, y1, AKIM, 4); }
