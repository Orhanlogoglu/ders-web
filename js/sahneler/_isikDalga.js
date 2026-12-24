// 12. sınıf Dalgalar sahnelerinin ortak çizimleri: dalga cepheleri, saçaklar, renkler (web'e özel, 2026-12-25).
import { TC, kalem, alfaRenk } from "../anim/teknikCizim.js";
export const KIR = "#FF7468", TUR = "#FFB05C", SAR = "#FFE27A", YES = "#7BE495", MAV = "#62AEFF", MRR = "#C39BFF";
export const GOKK = [KIR, TUR, SAR, YES, MAV, MRR];
/** Bölge dışına taşmadan çiz. */
export const kirp = (ctx, x, y, w, h, F) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); F(); ctx.restore(); };
export const yayC = (ctx, x, y, r, a0, a1, renk, kal = 2.4) => { if (r <= 0) return; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.stroke(); };
/** Aralıktan geçen dalga: engel x'te, aralık g, dalga boyu lam, faz 0–1; yayılma açısı asin(λ/g). */
export function aralikDalga(ctx, { x, yc, g, lam, faz, sol = 14, sag = 345, y0 = 60, y1 = 330, renk = TC.hiz, engel = true }) {
  const A = Math.asin(Math.min(1, lam / g));
  kirp(ctx, sol, y0, sag - sol, y1 - y0, () => {
    for (let q = x - lam * (1 - faz); q > sol; q -= lam) kalem(ctx, [[q, y0], [q, y1]], renk, 2.6);
    for (let d = lam * faz; d < sag - x; d += lam) { const r = alfaRenk(renk, Math.max(0.25, 1 - d / 330)); ctx.beginPath(); ctx.arc(x, yc - g / 2, d, -A, 0); ctx.lineTo(x + d, yc + g / 2); ctx.arc(x, yc + g / 2, d, 0, A); ctx.strokeStyle = r; ctx.lineWidth = 2.6; ctx.stroke(); }
  });
  if (engel) for (const [a, b] of [[y0, yc - g / 2], [yc + g / 2, y1]]) kalem(ctx, [[x, a], [x, b]], TC.ivme, 7);
}
/** İki noktasal kaynak: (x, yc±c), dalga boyu lam; dal ve düğüm çizgileri. */
export function ikiKaynak(ctx, { x, yc, c, lam, faz = 0, sag = 345, y0 = 56, y1 = 340, dal = 0, dugum = 0, halka = 1, renk = TC.hiz }) {
  kirp(ctx, x - 24, y0, sag - x + 24, y1 - y0, () => {
    if (halka) for (const s of [-1, 1]) for (let r = lam * faz; r < 420; r += lam) yayC(ctx, x, yc + s * c, r, -Math.PI / 2, Math.PI / 2, alfaRenk(renk, 0.55 * halka), 1.8);
    const C = (fark, r, kal, kes) => { const a = fark / 2; if (a >= c) return 0; for (const s of fark ? [-1, 1] : [1]) kalem(ctx, Array.from({ length: 31 }, (_, i) => { const q = (sag - x) * i / 30; return [x + q, yc + (fark ? s * a * Math.sqrt(1 + (q * q) / (c * c - a * a)) : 0)]; }), r, kal, { kesik: kes }); return 1; };
    if (dal) for (let n = 0; C(n * lam, alfaRenk(TC.konum, dal), 3.4); n++);
    if (dugum) for (let n = 0; C((n + 0.5) * lam, alfaRenk(TC.kuvvet, dugum), 2.8, [8, 6]); n++);
  });
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x, yc + s * c, 6, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill(); }
}
/** Yatay saçak şeridi: I(u), u: ortadan uzaklık (px). */
export function serit(ctx, x, y, w, h, I, renk) { for (let q = 0; q < w; q += 2) { ctx.fillStyle = typeof renk === "function" ? renk(q - w / 2) : alfaRenk(renk, Math.max(0, Math.min(1, I(q - w / 2)))); ctx.fillRect(x + q, y, 2.2, h); } kalem(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], TC.cizgi, 1.8); }
/** Dikey perde: I(u), u: ortadan uzaklık. */
export function dikPerde(ctx, x, y0, y1, I, renk, en = 24) { const o = (y0 + y1) / 2; for (let y = y0; y < y1; y += 2) { ctx.fillStyle = alfaRenk(renk, Math.max(0, Math.min(1, I(y - o)))); ctx.fillRect(x, y, en, 2.2); } kalem(ctx, [[x, y0], [x + en, y0], [x + en, y1], [x, y1], [x, y0]], TC.cizgi, 2); }
export const cift = (D) => (u) => Math.cos((Math.PI * u) / D) ** 2 * Math.exp(-((u / 190) ** 2));
export const tek = (D) => (u) => { const q = (Math.PI * u) / D; return Math.min(1, (Math.abs(q) < 1e-6 ? 1 : (Math.sin(q) / q) ** 2) * (Math.abs(q) > Math.PI ? 3.2 : 1)); };
