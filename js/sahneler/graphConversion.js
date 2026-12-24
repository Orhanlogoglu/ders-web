// `graphConversion` (10. sınıf Sabit İvmeli Hareket; web'e özel, 2026-12-24): tramvay; v–t'den a–t ve x–t grafiğine geçiş (0–4–10–14 s, 20 m/s).
import { TC, evre, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, tren, ond } from "./_yol.js";
export const fazlar = [{ name: "hiz", duration: 9 }, { name: "ivme", duration: 8 }, { name: "konum", duration: 9 }];
const v = (t) => (t < 4 ? 5 * t : t < 10 ? 20 : 20 - 5 * (t - 10)), x = (t) => (t < 4 ? 2.5 * t * t : t < 10 ? 40 + 20 * (t - 4) : 160 + 20 * (t - 10) - 2.5 * (t - 10) ** 2), A3 = [[0, 4, 5], [4, 10, 0], [10, 14, -5]];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), i = fazlar.findIndex((q) => q.name === f), t = 14 * sinirla(p / 0.8), tv = i ? 14 : t; arka(ctx, w, h, kare, ortam); kalem(ctx, [[14, 74], [571, 74]], TC.cizgi, 2.2); const xx = x(t); tren(ctx, 90 + 2.3 * xx, 74, 70, { renk: TC.konum, h: 24 }); yazi(ctx, `*t* = ${ond(t)} s`, 24, 30, { ag: 700 });
  const V = grafik(ctx, { x: 52, y: 130, w: 220, h: 210 }, { x: [0, 14], y: [0, 23], xs: [4, 10, 14], ys: [20], yAd: "*v* (m/s)", renk: TC.hiz }), sinir = [4, 10]; if (i === 2) V.alan([[0, 0], ...sinir.filter((q) => q < t).map((q) => [q, 20]), [t, v(t)], [t, 0]], TC.hiz, 0.4); V.cizgi([[0, 0], ...sinir.filter((q) => q < tv).map((q) => [q, 20]), [Math.max(tv, 0.05), v(tv)]], TC.hiz); if (i) V.nokta(t, v(t), TC.hiz);
  if (i >= 1) { const A = grafik(ctx, { x: 345, y: 124, w: 200, h: 84 }, { x: [0, 14], y: [-6, 6], xs: [], ys: [-5, 5], yAd: "*a* (m/s²)", renk: TC.ivme }), ta = i === 1 ? t : 14; for (const [s, q, a] of A3) if (ta > s) A.cizgi([[s, a], [Math.min(ta, q), a]], TC.ivme, 3.4); }
  if (i === 1) { etik(ctx, `eğim: ${t < 4 ? "20 / 4 = +5" : t < 10 ? "0" : "−20 / 4 = −5"}`, 445, 262, { renk: TC.ivme }); etik(ctx, "Hız grafiğinin eğimi ivmedir", 420, 306, { a: e(0.1, 0.2) }); }
  if (i === 2) { const K = grafik(ctx, { x: 345, y: 252, w: 200, h: 90 }, { x: [0, 14], y: [0, 210], xs: [4, 10, 14], ys: [40, 160, 200], yAd: "*x* (m)", renk: TC.konum }); K.egri(x, 0, t, TC.konum); K.nokta(t, xx, TC.konum); [["40", 2.8, 5], ["120", 7, 10], ["40", 11.2, 5]].forEach(([m, a, c], k) => { if (t >= [4, 10, 13.9][k]) yazi(ctx, m, V.X(a), V.Y(c), { hiza: "center", ag: 700 }); }); etik(ctx, "alan: 40 + 120 + 40 = 200 m", 400, 30, { renk: TC.konum, a: e(0.8, 0.92) }); }
}
