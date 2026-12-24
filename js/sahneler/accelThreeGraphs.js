// `accelThreeGraphs` (10. sınıf Sabit İvmeli Hareket; web'e özel, 2026-12-24): v₀ = 2 m/s, a = 2 m/s², 5 s; üç grafik, eğim ve alanlar.
import { TC, saydam, evre, ok, disk, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "yol", duration: 10 }, { name: "egim", duration: 5 }, { name: "alan", duration: 6 }, { name: "ivmeAlan", duration: 5 }];
const x = (t) => 2 * t + t * t, v = (t) => 2 + 2 * t;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), t = f === "yol" ? 5 * sinirla(p / 0.85) : 5, X = (m) => 50 + 13.6 * m; arka(ctx, w, h, kare, ortam); yol(ctx, 92, X, [0, 10, 20, 30, 35]);
  for (let k = 0; k <= t + 1e-6; k++) { disk(ctx, X(x(k)), 92, 4, TC.konum); if (k && f === "yol") yazi(ctx, `${2 * k + 1}`, X((x(k) + x(k - 1)) / 2), 66, { hiza: "center", renk: TC.konum, ag: 700 }); } araba(ctx, X(x(t)), 92, { s: 0.9 }); ok(ctx, X(x(t)), 46, X(x(t)) + 4 * v(t), 46, TC.hiz, 3);
  const Y = 176, H = 164, xs = [1, 2, 3, 4, 5], K = grafik(ctx, { x: 48, y: Y, w: 132, h: H }, { x: [0, 5], y: [0, 36], xs, ys: [8, 15, 24, 35], yAd: "*x* (m)", renk: TC.konum }), V = grafik(ctx, { x: 238, y: Y, w: 132, h: H }, { x: [0, 5], y: [0, 13], xs, ys: [2, 6, 12], yAd: "*v* (m/s)", renk: TC.hiz }), A = grafik(ctx, { x: 424, y: Y, w: 132, h: H }, { x: [0, 5], y: [0, 4], xs, ys: [2], yAd: "*a* (m/s²)", renk: TC.ivme });
  if (f === "alan") V.alan([[0, 0], [5, 0], [5, 12], [0, 2]], TC.hiz, 0.42 * e(0, 0.35)); if (f === "ivmeAlan") A.alan([[0, 0], [5, 0], [5, 2], [0, 2]], TC.ivme, 0.42 * e(0, 0.35));
  K.egri(x, 0, t, TC.konum); V.cizgi([[0, 2], [Math.max(t, 0.02), v(t)]], TC.hiz); A.cizgi([[0, 2], [Math.max(t, 0.02), 2]], TC.ivme); K.nokta(t, x(t), TC.konum); V.nokta(t, v(t), TC.hiz); A.nokta(t, 2, TC.ivme);
  const u = (g, m, renk) => etik(ctx, m, 292, 138, { renk, a: g });
  if (f === "egim") { V.cizgi([[2, 6], [4, 6], [4, 10]], TC.ivme, 2.6, { oran: e(0, 0.4) }); u(e(0.4, 0.6), "eğim = (10 − 6) / (4 − 2) = 2 m/s²: ivme", TC.ivme); }
  if (f === "alan") { u(e(0.35, 0.55), "alan = (2 + 12) / 2 · 5 = 35 m: yer değiştirme", TC.hiz); saydam(ctx, e(0.6, 0.75), () => K.cizgi([[0, 35], [5, 35]], TC.cizgi, 1.8, { kesik: [5, 4] })); }
  if (f === "ivmeAlan") u(e(0.35, 0.55), "alan = 2 · 5 = 10 m/s: hız değişimi (2 → 12)", TC.ivme);
}
