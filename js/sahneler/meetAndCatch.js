// `meetAndCatch` (10. sınıf Sabit Hızlı Hareket; web'e özel, 2026-12-24): yetişme (6 ve 4 m/s, 40 m) ve karşılaşma (5 ve 4 m/s, 180 m).
import { TC, saydam, evre, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { grafik, kosucu, yol, ond, bayrak } from "./_yol.js";
export const fazlar = [{ name: "yetisme", duration: 10 }, { name: "karsilasma", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), y = f === "yetisme", t = 20 * sinirla(p / 0.7), v1 = y ? 6 : 5, x2 = y ? 40 : 180, v2 = y ? 4 : -4, M = y ? 120 : 100, X = (m) => 50 + 2.7 * m; arka(ctx, w, h, kare, ortam);
  yol(ctx, 92, X, y ? [0, 40, 80, 120] : [0, 60, 120, 180]); const a = v1 * t, c = x2 + v2 * t, ad = p < 0.7 ? (t / 1.7) % 1 : null; if (t >= 20) bayrak(ctx, X(M) + 14, 92, TC.ivme, 40); kosucu(ctx, X(c), 92, { renk: TC.hiz, yon: Math.sign(v2), adim: ad }); kosucu(ctx, X(a), 92, { renk: TC.konum, adim: ad }); if (c - a > 1) { kalem(ctx, [[X(a) + 10, 34], [X(c) - 10, 34]], TC.ivme, 2); yazi(ctx, `${ond(c - a)} m`, (X(a) + X(c)) / 2, 18, { hiza: "center", renk: TC.ivme, ag: 700 }); }
  const A = grafik(ctx, { x: 62, y: 166, w: 270, h: 176 }, { x: [0, 24], y: [0, y ? 140 : 190], xs: [5, 10, 15, 20], ys: y ? [40, 80, 120] : [60, 120, 180], yAd: "*x* (m)" }); A.cizgi([[0, 0], [Math.max(t, 0.1), a]], TC.konum); A.cizgi([[0, x2], [Math.max(t, 0.1), c]], TC.hiz); A.nokta(t, a, TC.konum); A.nokta(t, c, TC.hiz); if (t >= 20) A.cizgi([[20, 0], [20, M], [0, M]], TC.ivme, 1.6, { kesik: [6, 5] });
  const sag = (g, m, yy, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 372, yy, { renk, ag: 700 })); sag(1, y ? "Ece: 6 m/s" : "Zehra: 5 m/s", 160, TC.konum); sag(1, y ? "Arda: 4 m/s" : "Umut: 4 m/s", 188, TC.hiz); sag(e(0.1, 0.2), y ? "Kapanma: 2 m/s" : "Yaklaşma: 9 m/s", 232, TC.ivme); sag(e(0.72, 0.82), y ? "*t* = 40 / 2 = 20 s" : "*t* = 180 / 9 = 20 s", 276); sag(e(0.82, 0.92), y ? "6 · 20 = 120 m'de" : "Zehra 100 m gitti", 306);
}
