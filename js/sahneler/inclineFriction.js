// `inclineFriction` (12. sınıf Enerji, Maarif: eğik düzlemde sürtünmenin işi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { yigin } from "./_enerjiMavi.js";
export const fazlar = [{ name: "kuvvet", duration: 7 }, { name: "enerji", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = [40, 90], B = [328, 306], a = Math.atan2(B[1] - A[1], B[0] - A[0]), z = f === "kuvvet" ? 0.12 : 0.12 + 0.78 * e(0.03, 0.7) ** 1.4, P = [A[0] + (B[0] - A[0]) * z, A[1] + (B[1] - A[1]) * z], R = (u, v) => [P[0] + u * Math.cos(a) + v * Math.sin(a), P[1] + u * Math.sin(a) - v * Math.cos(a)]; kalem(ctx, [A, B, [A[0], B[1]], A], TC.cizgi, 3); m(ctx, 1, "37°", 268, 292, TC.cizgi, "center", 16); m(ctx, 1, "3 m", 22, 200, TC.cizgi, "center", 17); m(ctx, 1, "5 m", 208, 186, TC.cizgi, "left", 17); const K = [R(-20, 0), R(20, 0), R(20, 36), R(-20, 36)]; dolu(ctx, K, TC.hiz, 0.4); kalem(ctx, [...K, K[0]], TC.hiz, 2.6); const O = R(0, 18), F = (u, v, c) => ok(ctx, ...O, O[0] + u * Math.cos(a) + v * Math.sin(a), O[1] + u * Math.sin(a) - v * Math.cos(a), c, 4.5);
  if (f === "kuvvet") { F(0, 62, TC.konum); F(-46, 0, TC.kuvvet); ok(ctx, ...O, O[0], O[1] + 74, TC.cizgi, 4.5); m(ctx, 1, "10 N", O[0] + 8, O[1] + 70, TC.cizgi, "left", 16); m(ctx, 1, "8 N", O[0] + 48, O[1] - 46, TC.konum, "left", 16); } else yigin(ctx, 40, 346, 280, 24, 30, [[30 * (1 - z / 0.9), TC.konum], [10 * z / 0.9, TC.hiz], [20 * z / 0.9, TC.ivme]]);
  satir(ctx, e, f === "kuvvet" ? [["1 kg, *k* = 0,5", 0, 0], ["*N* = 10 · 0,8 = 8 N", TC.konum, 1.5], ["*f* = 0,5 · 8 = 4 N", TC.kuvvet, 3], ["Eğimde *N*, ağırlıktan", 0, 4.4], ["küçüktür.", 0, 4.4]] : [["Yükseklik: 30 J", TC.konum, 0], ["*W* = −4 · 5 = −20 J", TC.ivme, 2], ["Kalan 10 J kinetik", TC.hiz, 4], ["enerjidir.", TC.hiz, 4]], 362, 96);
}
