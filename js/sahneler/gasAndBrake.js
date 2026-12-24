// `gasAndBrake` (10. sınıf Sabit İvmeli Hareket; web'e özel, 2026-12-24): 10 → 22 m/s (4 s), 22 → 2 m/s (5 s).
import { TC, saydam, evre, kalem, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, araba, ond } from "./_yol.js";
export const fazlar = [{ name: "gaz", duration: 8 }, { name: "fren", duration: 8 }];
const hiz = (t) => (t < 4 ? 10 + 3 * t : 22 - 4 * (t - 4)), konum = (t) => (t < 4 ? 10 * t + 1.5 * t * t : 64 + 22 * (t - 4) - 2 * (t - 4) ** 2);
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), gaz = f === "gaz", t = gaz ? 4 * sinirla(p / 0.65) : 4 + 5 * sinirla(p / 0.65), v = hiz(t), a = gaz ? 3 : -4, s = konum(t); arka(ctx, w, h, kare, ortam);
  kalem(ctx, [[14, 118], [571, 118]], TC.cizgi, 2.4); for (let k = -1; k < 8; k++) { const x = k * 90 - ((s * 7) % 90); if (x > 14 && x + 36 < 571) kalem(ctx, [[x, 128], [x + 36, 128]], TC.soluk, 2); } araba(ctx, 190, 118, { s: 1.3 }); ok(ctx, 190, 58, 190 + 6 * v, 58, TC.hiz, 3.4); yazi(ctx, `*v* = ${ond(v)} m/s`, 200 + 6 * v, 58, { renk: TC.hiz, ag: 700 }); ok(ctx, 190, 34, 190 + 16 * a, 34, TC.ivme, 3.4); yazi(ctx, "*a*", 190 + 16 * a + (gaz ? 8 : -20), 34, { renk: TC.ivme, ag: 700 }); etik(ctx, gaz ? "GAZ" : "FREN", 70, 94, { renk: gaz ? TC.konum : TC.ivme });
  const V = grafik(ctx, { x: 66, y: 190, w: 262, h: 152 }, { x: [0, 9], y: [0, 24], xs: [2, 4, 6, 8, 9], ys: [10, 22], yAd: "*v* (m/s)", renk: TC.hiz }); V.cizgi([[0, 10], ...(t > 4 ? [[4, 22]] : []), [Math.max(t, 0.03), v]], TC.hiz); V.nokta(t, v, TC.hiz);
  const y = (g, m, yy, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 356, yy, { renk, ag: 700 })); y(1, gaz ? "4 s'de 12 m/s arttı" : "5 s'de 20 m/s azaldı", 204); y(e(0.68, 0.8), gaz ? "*a* = (22 − 10) / 4" : "*a* = (2 − 22) / 5", 248, TC.ivme); y(e(0.78, 0.9), gaz ? "*a* = +3 m/s²" : "*a* = −4 m/s²", 278, TC.ivme); y(e(0.85, 0.97), gaz ? "doğru yukarı eğik" : "doğru aşağı eğik", 318);
}
