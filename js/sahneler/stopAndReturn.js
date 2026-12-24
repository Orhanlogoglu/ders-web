// `stopAndReturn` (10. sınıf Sabit İvmeli Hareket; web'e özel, 2026-12-24): v₀ = +6 m/s, a = −2 m/s²; 3 s'de durur, geri hızlanır.
import { TC, saydam, evre, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, araba, yol, ond, bayrak } from "./_yol.js";
export const fazlar = [{ name: "yavas", duration: 7 }, { name: "don", duration: 7 }, { name: "alan", duration: 6 }];
const v = (t) => 6 - 2 * t, x = (t) => 6 * t - t * t;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), t = f === "yavas" ? 3 * sinirla(p / 0.8) : f === "don" ? 3 + 2 * sinirla((p - 0.2) / 0.6) : 5, X = (m) => 80 + 46 * m; arka(ctx, w, h, kare, ortam); yol(ctx, 104, X, [0, 3, 6, 9]); if (f !== "yavas" || p > 0.8) bayrak(ctx, X(9) + 34, 104, TC.konum, 40);
  araba(ctx, X(x(t)), 104); if (Math.abs(v(t)) > 0.1) ok(ctx, X(x(t)), 58, X(x(t)) + 12 * v(t), 58, TC.hiz, 3.4); ok(ctx, X(x(t)), 36, X(x(t)) - 34, 36, TC.ivme, 3.4);
  const K = grafik(ctx, { x: 56, y: 178, w: 130, h: 164 }, { x: [0, 5], y: [0, 10], xs: [1, 2, 3, 4, 5], ys: [5, 9], yAd: "*x* (m)", renk: TC.konum }), V = grafik(ctx, { x: 246, y: 178, w: 130, h: 164 }, { x: [0, 5], y: [-6, 7], xs: [1, 2, 3, 4, 5], ys: [-4, 6], yAd: "*v* (m/s)", renk: TC.hiz });
  if (f === "alan") { V.alan([[0, 0], [0, 6], [3, 0]], TC.hiz, 0.45 * e(0, 0.25)); V.alan([[3, 0], [5, -4], [5, 0]], TC.ivme, 0.5 * e(0.2, 0.45)); saydam(ctx, e(0.2, 0.35), () => yazi(ctx, "+9", V.X(0.95), V.Y(1.7), { hiza: "center", ag: 700 })); saydam(ctx, e(0.4, 0.55), () => yazi(ctx, "−4", V.X(4.4), V.Y(-1.4), { hiza: "center", ag: 700, boyut: 17 })); }
  K.egri(x, 0, t, TC.konum); V.cizgi([[0, 6], [Math.max(t, 0.02), v(t)]], TC.hiz); K.nokta(t, x(t), TC.konum); V.nokta(t, v(t), TC.hiz);
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 402, y, { renk, ag: 700 })); s(1, `*v* = ${ond(v(t), 1)} m/s`, 180, TC.hiz); s(1, "*a* = −2 m/s²", 208, TC.ivme);
  if (f === "yavas") { s(1, "Zıt yön: yavaşlar", 252); s(e(0.8, 0.92), "3 s: anlık durdu", 294, TC.konum); s(e(0.85, 0.97), "ivme yine −2", 322); }
  if (f === "don") { s(1, "Aynı yönlü:", 252); s(1, "geri hızlanır", 280); s(e(0.8, 0.92), "*v*–*t* tek doğru", 322, TC.hiz); }
  if (f === "alan") { s(e(0.5, 0.65), "Yer değiştirme:", 246, TC.hiz); s(e(0.5, 0.65), "9 − 4 = 5 m", 272); s(e(0.7, 0.85), "Alınan yol:", 308, TC.konum); s(e(0.7, 0.85), "9 + 4 = 13 m", 334); }
}
