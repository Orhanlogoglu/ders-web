// `sameSpeedGraph` (10. sınıf Sabit İvmeli Hareket, zenginleştirme; web'e özel, 2026-12-24): aynı v–t doğrusu, üç ayrı başlangıç konumu (a = 1 m/s²).
import { TC, saydam, evre, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { grafik, kosucu, yol } from "./_yol.js";
export const fazlar = [{ name: "hareket", duration: 9 }];
const U = [["K", -8, TC.ivme], ["L", 0, TC.konum], ["M", 10, TC.hiz]];
export function ciz(ctx, w, h, kare, b, ortam) {
  const p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), t = 4 * sinirla(p / 0.7), d = t * t / 2, X = (m) => 210 + 16 * m; arka(ctx, w, h, kare, ortam); yol(ctx, 92, X, [-8, 0, 10, 18]); for (const [ad, x0, r] of U) { kosucu(ctx, X(x0 + d), 92, { renk: r, adim: p < 0.7 ? (d / 2.6) % 1 : null }); yazi(ctx, ad, X(x0 + d), 34, { hiza: "center", renk: r, ag: 700 }); }
  const V = grafik(ctx, { x: 54, y: 176, w: 130, h: 164 }, { x: [0, 4], y: [0, 5], xs: [1, 2, 3, 4], ys: [2, 4], yAd: "*v* (m/s)" }), K = grafik(ctx, { x: 246, y: 176, w: 140, h: 164 }, { x: [0, 4], y: [-9, 20], xs: [1, 2, 3, 4], ys: [-8, 10, 18], yAd: "*x* (m)" }); V.cizgi([[0, 0], [Math.max(t, 0.02), t]], TC.cizgi, 3.4); for (const [, x0, r] of U) { K.egri((z) => x0 + z * z / 2, 0, t, r); K.nokta(t, x0 + d, r); }
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 412, y, { renk, ag: 700, boyut: 18 })); s(1, "Üçünün hız", 180); s(1, "grafiği aynı", 204); s(e(0.7, 0.82), "Hepsi 8 m gitti", 248, TC.konum); s(e(0.8, 0.92), "Nerede oldukları", 292); s(e(0.8, 0.92), "*v*–*t*'den bilinmez", 316);
}
