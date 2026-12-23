// Manyetizma oyunlarının ortak çizimleri (teknik çizim stili): sayfaya dik simge, alan dokusu, akım oku. Fizik içermez.
import { TC, tebesirCiz, alfaRenk, kalem, ok, yaz } from "../anim/teknikCizim.js";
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
/** Çubuk mıknatıs: (x, y) sol üst; sagN: sağ ucu N mi. */
export function miknatis(ctx, x, y, w, h, sagN) {
  for (const [i, ad] of [[0, sagN ? "S" : "N"], [1, sagN ? "N" : "S"]]) { const r = ad === "N" ? TC.kuvvet : TC.hiz, X = x + i * w / 2; ctx.beginPath(); ctx.rect(X, y, w / 2, h); ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(r, 0.4); ctx.fill(); tebesirCiz(ctx, r, 2); yaz(ctx, ad, X + w / 4, y + h / 2, { ag: 800, boyut: 24, capa: "center" }); }
}
/** Galvanometre: sapma −1…1. */
export function galvanometre(ctx, x, y, r, sapma) {
  const yay = Array.from({ length: 25 }, (_, i) => [x + r * Math.cos(Math.PI * i / 24), y - r * Math.sin(Math.PI * i / 24)]);
  ctx.beginPath(); yay.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); ctx.fillStyle = TC.alt; ctx.fill(); kalem(ctx, [...yay, yay[0]], TC.cizgi, 2);
  for (const k of [-1, -0.5, 0, 0.5, 1]) { const a = Math.PI / 2 - k * 1.1; kalem(ctx, [[x + (r - 9) * Math.cos(a), y - (r - 9) * Math.sin(a)], [x + (r - 3) * Math.cos(a), y - (r - 3) * Math.sin(a)]], TC.cizgi, 1.5); }
  const a = Math.PI / 2 - Math.max(-1, Math.min(1, sapma)) * 1.1; ok(ctx, x, y, x + (r - 12) * Math.cos(a), y - (r - 12) * Math.sin(a), AKIM, 3);
}
/** Eksenler; px(t), py(v) döner. */
export function eksenler(ctx, { x0, x1, y0, y1, tm, vm, tad, vad, renk = TC.cizgi }) {
  ok(ctx, x0, y0, x1 + 18, y0, TC.cizgi, 2); ok(ctx, x0, y0, x0, y1 - 18, TC.cizgi, 2);
  yaz(ctx, tad, x1 + 24, y0, { ag: 700 }); yaz(ctx, vad, x0 + 12, y1 - 12, { ag: 700, renk });
  return { px: (t) => x0 + (x1 - x0) * t / tm, py: (v) => y0 + (y1 - y0) * v / vm };
}
