// `steadyMotion` (10. sınıf Sabit Hızlı Hareket; web'e özel, 2026-12-24): 5 m/s sabit hız; konum–zaman eğimi, hız–zaman alanı.
import { TC, saydam, evre, kalem, ok, disk, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "yol", duration: 9 }, { name: "egim", duration: 5 }, { name: "alan", duration: 5 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = f === "yol" ? 8 * sinirla(p / 0.9) : 8, X = (m) => 70 + 11 * m; arka(ctx, w, h, kare, ortam); yol(ctx, 92, X, [0, 10, 20, 30, 40]);
  for (let k = 0; k <= t + 1e-6; k += 2) disk(ctx, X(5 * k), 92, 4, TC.konum); araba(ctx, X(5 * t), 92); ok(ctx, X(5 * t) + 2, 44, X(5 * t) + 46, 44, TC.hiz, 3); yazi(ctx, "5 m/s", X(5 * t) - 8, 44, { hiza: "right", renk: TC.hiz, ag: 700 });
  const A = grafik(ctx, { x: 58, y: 172, w: 200, h: 168 }, { x: [0, 8], y: [0, 40], xs: [2, 4, 6, 8], ys: [10, 20, 30, 40], yAd: "*x* (m)", renk: TC.konum }), V = grafik(ctx, { x: 345, y: 172, w: 200, h: 168 }, { x: [0, 8], y: [0, 8], xs: [2, 4, 6, 8], ys: [5], yAd: "*v* (m/s)", renk: TC.hiz });
  if (f === "alan") { V.alan([[0, 0], [8, 0], [8, 5], [0, 5]], TC.hiz, 0.4 * e(0, 0.4)); etik(ctx, "alan = 5 · 8 = 40 m", V.X(4), V.Y(2.5), { renk: TC.hiz, a: e(0.3, 0.5) }); etik(ctx, "yer değiştirme", V.X(4), V.Y(6.6), { a: e(0.5, 0.7) }); }
  A.cizgi([[0, 0], [t, 5 * t]], TC.konum); V.cizgi([[0, 5], [Math.max(t, 0.05), 5]], TC.hiz); A.nokta(t, 5 * t, TC.konum); V.nokta(t, 5, TC.hiz);
  if (f === "egim") { A.cizgi([[4, 20], [6, 20], [6, 30]], TC.ivme, 2.6, { oran: e(0, 0.4) }); saydam(ctx, e(0.35, 0.5), () => { etik(ctx, "2 s", A.X(5), A.Y(16), { renk: TC.ivme }); etik(ctx, "10 m", A.X(7.3), A.Y(24), { renk: TC.ivme }); }); etik(ctx, "eğim = 5 m/s", V.X(4), V.Y(2.5), { renk: TC.ivme, a: e(0.5, 0.7) }); }
}
