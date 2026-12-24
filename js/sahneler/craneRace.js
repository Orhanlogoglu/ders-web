// `craneRace` (10. sınıf İş, Enerji ve Güç; web'e özel, 2026-12-24): iki vinç, 2000 N, 10 m; 20 s (1000 W) ve 40 s (500 W); iş–zaman eğimi güçtür.
import { TC, saydam, evre, kalem, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
export const fazlar = [{ name: "yaris", duration: 10 }, { name: "egim", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = f === "yaris" ? 40 * sinirla(p / 0.85) : 40, Y = 330, K = 20; arka(ctx, w, h, kare, ortam); kalem(ctx, [[16, Y], [290, Y]], TC.cizgi, 2.6);
  for (const m of [0, 5, 10]) { kalem(ctx, [[36, Y - 28 - K * m], [44, Y - 28 - K * m]], TC.cizgi, 1.6); yazi(ctx, `${m}`, 32, Y - 28 - K * m, { hiza: "right", boyut: 15, renk: TC.soluk }); }
  [["A", 60, 20, TC.konum], ["B", 180, 40, TC.hiz]].forEach(([ad, x, T, renk]) => { const y = 10 * Math.min(t / T, 1), py = Y - 28 - K * y; kalem(ctx, [[x, Y], [x, 62], [x + 74, 62]], renk, 3); kalem(ctx, [[x, 92], [x + 30, 62]], renk, 2); kalem(ctx, [[x + 60, 62], [x + 60, py]], TC.cizgi, 1.6); kutucuk(ctx, x + 38, py, 44, 28, renk); yazi(ctx, `Vinç ${ad}`, x + 30, 40, { hiza: "center", renk, ag: 700 }); });
  const A = grafik(ctx, { x: 374, y: 76, w: 176, h: 140 }, { x: [0, 40], y: [0, 22], xs: [20, 40], ys: [10, 20], yAd: "*W* (kJ)", renk: TC.cizgi }); A.cizgi([[0, 0], [Math.min(t, 20) || 0.1, Math.min(t, 20)]], TC.konum); A.cizgi([[0, 0], [t || 0.1, t / 2]], TC.hiz); if (t > 20) A.cizgi([[20, 20], [t, 20]], TC.konum, 1.8, { kesik: [6, 5] });
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 318, y, { renk, ag: 700 })); if (f === "yaris") { s(1, `*t* = ${ond(t)} s`, 262); s(t >= 20 ? 1 : 0, "A bitirdi: 20 s", 292, TC.konum); s(t >= 40 ? 1 : 0, "B bitirdi: 40 s", 322, TC.hiz); } else { s(1, "İş aynı: 2000 · 10 = 20 kJ", 262); s(e(0.15, 0.3), "A: 20 000 / 20 = 1000 W", 296, TC.konum); s(e(0.35, 0.5), "B: 20 000 / 40 = 500 W", 326, TC.hiz); s(e(0.6, 0.75), "Eğim = güç", 356, TC.ivme); }
}
