// `waterJetLight` (11. sınıf Optik; web'e özel, 2026-12-24): su akıntısında kalan ışık (sınır açısı 49°).
import { TC, saydam, evre, kalem, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { isin, lamba } from "./_optik.js";
import { ortamAlani } from "./_kirilma.js";
export const fazlar = [{ name: "akis", duration: 5 }, { name: "isik", duration: 8 }];
const X0 = 175, Y0 = 150, K = 0.0038, ust = (x) => Y0 + K * (x - X0) ** 2;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); ortamAlani(ctx, 77, 90, 97, 150, TC.hiz, 0.22); kalem(ctx, [[75, 60], [75, 240], [X0, 240], [X0, Y0 + 17]], TC.cizgi, 3); kalem(ctx, [[X0, Y0], [X0, 60]], TC.cizgi, 3); kalem(ctx, [[77, 90], [X0 - 2, 90]], TC.hiz, 2);
  const g = f === "akis" ? e(0.05, 0.6) : 1, xs = Array.from({ length: 41 }, (_, i) => X0 + 215 * g * i / 40), U = xs.map((x) => [x, ust(x)]), A = xs.map((x) => { const m = 2 * K * (x - X0), l = Math.hypot(1, m); return [x - 17 * m / l, ust(x) + 17 / l]; }); ctx.beginPath(); [...U, ...A.slice().reverse()].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.fillStyle = alfaRenk(TC.hiz, 0.3); ctx.fill(); kalem(ctx, U, TC.hiz, 1.8); kalem(ctx, A, TC.hiz, 1.8);
  kalem(ctx, [[300, 345], [306, 372], [450, 372], [456, 345]], TC.cizgi, 2.6); const y = (q, m, yy, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 340, yy, { renk, ag: 700 }));
  if (f === "akis") { y(1, "Şişenin deliğinden su", 90); y(1, "eğri bir yay çizer", 118); }
  else { const x1 = X0 + Math.sqrt(8 / K), P = [x1, 277, 331, 382].map((x) => [x, ust(x) + 1]); isin(ctx, [[26, Y0 + 8], ...P], e(0.05, 0.7)); lamba(ctx, 26, Y0 + 8, 9); saydam(ctx, e(0.68, 0.8), () => lamba(ctx, P[3][0] - 4, 342, 14)); y(e(0.3, 0.45), "Gelme açısı, sınır", 90); y(e(0.3, 0.45), "açısından (49°) büyük", 118); y(e(0.55, 0.7), "Tam yansır, suyla", 160, TC.konum); y(e(0.55, 0.7), "kıvrılıp kaba ulaşır", 188, TC.konum); }
}
