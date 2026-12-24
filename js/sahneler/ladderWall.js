// `ladderWall` (12. sınıf Kuvvet ve Hareket, Maarif: duvara dayalı merdiven; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "kuvvet", duration: 9 }, { name: "tork", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = [84, 100], B = [237, 304], g = (a) => (f === "kuvvet" ? e(a, a + 0.12) : 1); duvar(ctx, 84, 74, 304); toprak(ctx, 84, 345, 304); for (const z of [-7, 7]) kalem(ctx, [[A[0] + 6 + z * 0.8, A[1] + z * 0.6], [B[0] + z * 0.8, B[1] - 4 + z * 0.6]], TC.cizgi, 3); for (let i = 1; i < 9; i++) { const x = A[0] + 6 + (B[0] - A[0] - 6) * i / 9, y = A[1] + (B[1] - A[1]) * i / 9; kalem(ctx, [[x - 6, y - 5], [x + 6, y + 5]], TC.cizgi, 2); }
  const O = [163, 202], F = (P, d, c, s, k, q) => { if (q > 0.05) { ok(ctx, ...P, P[0] + d[0] * q, P[1] + d[1] * q, c, 5); m(ctx, q, s, ...k, c, "left", 17); } }; F(O, [0, 74], TC.kuvvet, "200 N", [106, 250], g(0.05)); F(B, [0, -74], TC.hiz, "200 N", [246, 238], g(0.25)); F([92, 102], [58, 0], YESIL, "75 N", [156, 102], g(0.45)); F(B, [-58, 0], TC.konum, "75 N", [184, 324], g(0.65)); if (f === "tork") { olcuDusey(ctx, 320, 100, 304, TC.soluk); m(ctx, 1, "4 m", 296, 150, TC.soluk, "center", 16); olcuYatay(ctx, 350, 84, 237, TC.soluk); m(ctx, 1, "3 m", 160, 370, TC.soluk, "center", 16); }
  satir(ctx, e, f === "kuvvet" ? [["Ağırlık: 200 N", TC.kuvvet, 0], ["Zeminin tepkisi: 200 N", TC.hiz, 1.6], ["Duvarın tepkisi", YESIL, 3], ["Sürtünme: kaymayı", TC.konum, 4.6], ["engeller.", TC.konum, 4.6]] : [["Alt uca göre tork:", 0, 0], ["*N* · 4 = 200 · 1,5", YESIL, 1], ["*N* = 75 N", YESIL, 2.5], ["Yatay denge:", 0, 4], ["sürtünme de 75 N", TC.konum, 5]], 356, 100);
}
