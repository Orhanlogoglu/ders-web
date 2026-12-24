// `readingXT` (10. sınıf Sabit Hızlı Hareket; web'e özel, 2026-12-24): konum–zaman grafiği okuma; üç hareketli (K, L, M) ve bir yolculuk.
import { TC, saydam, evre, kalem, disk, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, kosucu, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "uclu", duration: 10 }, { name: "hikaye", duration: 11 }];
const L3 = [["K", 0, 4, TC.konum], ["L", 10, 2, TC.hiz], ["M", 30, -3, TC.ivme]], Y5 = (t) => (t < 20 ? 5 * t : t < 30 ? 100 : 100 - 5 * (t - 30));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 372, y, { renk, ag: 700 }));
  if (f === "uclu") {
    const t = 6 * sinirla(p / 0.75), X = (m) => 50 + 15 * m; yol(ctx, 88, X, [0, 10, 20, 30]); for (const [ad, x0, v, renk] of L3) { const x = x0 + v * t; kosucu(ctx, X(x), 88, { renk, yon: Math.sign(v), adim: p < 0.75 ? (t * 1.6) % 1 : null }); yazi(ctx, ad, X(x), 32, { hiza: "center", renk, ag: 700 }); }
    const A = grafik(ctx, { x: 58, y: 160, w: 280, h: 182 }, { x: [0, 6], y: [0, 32], xs: [1, 2, 3, 4, 5, 6], ys: [10, 20, 30], yAd: "*x* (m)" }); for (const [ad, x0, v, renk] of L3) { A.cizgi([[0, x0], [Math.max(t, 0.03), x0 + v * t]], renk); A.nokta(t, x0 + v * t, renk); }
    for (const [tt, xx] of [[4, 18], [5, 20]]) if (t >= tt) kalem(ctx, Array.from({ length: 21 }, (_, i) => [A.X(tt) + 10 * Math.cos(i * Math.PI / 10), A.Y(xx) + 10 * Math.sin(i * Math.PI / 10)]), TC.cizgi, 1.8);
    sag(1, "K: +4 m/s, en dik", 160, TC.konum); sag(1, "L: +2 m/s", 190, TC.hiz); sag(1, "M: −3 m/s (geri)", 220, TC.ivme); sag(t >= 4 ? 1 : 0, "4 s: L ile M yan yana", 268); sag(t >= 5 ? 1 : 0, "5 s: K, L'ye yetişti", 298); return;
  }
  const t = 50 * sinirla(p / 0.85), x = Y5(t), X = (m) => 60 + 2.6 * m; yol(ctx, 88, X, [0, 50, 100], { x1: 360 }); kosucu(ctx, X(x), 88, { yon: t > 30 ? -1 : 1, adim: (t > 20 && t < 30) || p > 0.85 ? null : (t / 2.4) % 1 });
  const A = grafik(ctx, { x: 60, y: 160, w: 290, h: 182 }, { x: [0, 50], y: [0, 110], xs: [10, 20, 30, 40, 50], ys: [50, 100], yAd: "*x* (m)", renk: TC.konum }); A.cizgi([[0, 0], ...[20, 30].filter((q) => q < t).map((q) => [q, 100]), [Math.max(t, 0.1), x]], TC.konum); A.nokta(t, x, TC.konum);
  const v = t < 20 ? 5 : t < 30 || t >= 50 ? 0 : -5; sag(1, `Hız: ${v > 0 ? "+" : ""}${ond(v)} m/s`, 66, TC.hiz); sag(1, "0–20 s: eğim +5", 160); sag(t > 20 ? 1 : 0, "20–30 s: duruyor", 200); sag(t > 30 ? 1 : 0, "30–50 s: eğim −5,", 240); sag(t > 30 ? 1 : 0, "geri dönüyor", 268);
}
