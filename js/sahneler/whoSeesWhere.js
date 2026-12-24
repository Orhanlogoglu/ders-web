// `whoSeesWhere` (11. sınıf Optik; web'e özel, 2026-12-24): havadan suya, sudan havaya bakınca (n = 1,33).
import { TC, saydam, evre, kalem, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, goz } from "./_optik.js";
import { yuzeyGoruntusu, ortamAlani, yuzey } from "./_kirilma.js";
export const fazlar = [{ name: "havadan", duration: 7 }, { name: "sudan", duration: 7 }];
export const balik = (ctx, x, y, renk = TC.cizgi, a = 1, s = 1) => saydam(ctx, a, () => { const nk = [...Array.from({ length: 21 }, (_, i) => [x + s * 20 * Math.cos(-2.7 + i * 0.27), y + s * 10 * Math.sin(-2.7 + i * 0.27)]), [x - s * 32, y + s * 10], [x - s * 32, y - s * 10], [x - s * 18, y - s * 4.3]]; ctx.beginPath(); nk.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.fillStyle = alfaRenk(renk, a < 1 ? 0.2 : 0.35); ctx.fill(); kalem(ctx, nk, renk, 2); });
export const kus = (ctx, x, y, renk = TC.cizgi, a = 1) => saydam(ctx, a, () => { for (const s of [-1, 1]) kalem(ctx, Array.from({ length: 11 }, (_, i) => [x + s * 2.6 * i, y - 13 * Math.sin(i * 0.3)]), renk, 3); });
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); const su = f === "sudan", Y = su ? 235 : 160, S = su ? [130, 150] : [130, 300], D = Math.abs(Y - S[1]), xs = su ? [S[0] + 0.5 * D, S[0] + 0.72 * D] : [S[0] + 0.3 * D, S[0] + 0.42 * D], { d, I } = yuzeyGoruntusu(S, Y, xs, su ? 1 : 1.33, su ? 1.33 : 1), U = su ? 76 : 74;
  ortamAlani(ctx, 14, Y, 312, 340 - Y, TC.hiz, 0.18); yuzey(ctx, 14, 326, Y); etik(ctx, "hava", 292, Y - 20, { renk: TC.soluk }); etik(ctx, "su", 300, Y + 20, { renk: TC.hiz }); const q = xs.map((x, i) => [x + d[i][0] / Math.abs(d[i][1]) * U, Y + Math.sign(d[i][1]) * U]);
  xs.forEach((x, i) => { isin(ctx, [S, [x, Y], q[i]], e(0, 0.4)); kalem(ctx, [[x, Y], I], TC.hiz, 1.8, { kesik: [6, 5], oran: e(0.42, 0.62) }); }); goz(ctx, (q[0][0] + q[1][0]) / 2 + 4, q[0][1] + (su ? 14 : -14), -1, 1.3); (su ? kus : balik)(ctx, ...S); (su ? kus : balik)(ctx, ...I, TC.hiz, 0.85 * e(0.6, 0.72));
  const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 348, y, { renk, ag: 700 })); sag(1, su ? "Göz suda, kuş havada" : "Göz havada, balık suda", 110); sag(e(0.45, 0.6), "Uzantılar yukarıda", 160); sag(e(0.45, 0.6), "kesişir", 188); sag(e(0.72, 0.85), su ? "Kuş uzakta görünür" : "Balık yakında görünür", 238, TC.hiz);
}
