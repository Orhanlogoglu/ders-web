// `thereAndBack` (10. sınıf Sabit Hızlı Hareket; web'e özel, 2026-12-24): A → B → A, 100 m, 5 m/s; ortalama sürat ve ortalama hız.
import { TC, saydam, evre, kalem, ok, disk, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, kosucu, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "git", duration: 6 }, { name: "don", duration: 6 }, { name: "ortalama", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = f === "git" ? 20 * sinirla(p / 0.85) : f === "don" ? 20 + 20 * sinirla(p / 0.85) : 40, x = t < 20 ? 5 * t : 200 - 5 * t, X = (m) => 60 + 4.4 * m; arka(ctx, w, h, kare, ortam);
  yol(ctx, 88, X, [0, 50, 100]); yazi(ctx, "A", X(0) - 24, 80, { ag: 700 }); yazi(ctx, "B", X(100) + 16, 80, { ag: 700 }); const geri = f !== "git"; kosucu(ctx, X(x), 88, { yon: geri ? -1 : 1, adim: f === "ortalama" ? null : (t / 1.7) % 1 }); if (f !== "ortalama" && t < 39.5) { const k = geri ? -1 : 1; ok(ctx, X(x) + 18 * k, 60, X(x) + 62 * k, 60, TC.hiz, 3); }
  const A = grafik(ctx, { x: 60, y: 172, w: 196, h: 168 }, { x: [0, 40], y: [0, 110], xs: [10, 20, 30, 40], ys: [50, 100], yAd: "*x* (m)", renk: TC.konum }), V = grafik(ctx, { x: 340, y: 172, w: 205, h: 168 }, { x: [0, 40], y: [-8, 8], xs: [10, 20, 30, 40], ys: [-5, 5], yAd: "*v* (m/s)", renk: TC.hiz });
  A.cizgi([[0, 0], ...(t > 20 ? [[20, 100]] : []), [Math.max(t, 0.1), x]], TC.konum); A.nokta(t, x, TC.konum); V.alan([[0, 0], [Math.min(t, 20), 0], [Math.min(t, 20), 5], [0, 5]], TC.hiz); if (t > 20) V.alan([[20, 0], [t, 0], [t, -5], [20, -5]], TC.ivme); V.cizgi([[0, 5], [Math.max(Math.min(t, 20), 0.1), 5]], TC.hiz); if (t > 20) V.cizgi([[20, -5], [t, -5]], TC.ivme);
  if (t > 8) yazi(ctx, "+100 m", V.X(10), V.Y(2.5), { hiza: "center", renk: TC.hiz, ag: 700 }); if (t > 32) yazi(ctx, "−100 m", V.X(30), V.Y(-2.5), { hiza: "center", renk: TC.ivme, ag: 700 });
  if (f === "ortalama") { etik(ctx, "Ortalama sürat: 200 m / 40 s = 5 m/s", 292, 26, { renk: TC.konum, a: e(0, 0.2) }); etik(ctx, "Ortalama hız: 0 / 40 s = 0", 292, 58, { renk: TC.hiz, a: e(0.3, 0.5) }); }
}
