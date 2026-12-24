// `collision2D` (12. sınıf Kuvvet ve Hareket, Maarif: iki boyutta kenetlenen çarpışma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "carp", duration: 9 }, { name: "vektor", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "carp") { const C = [150, 230], k = 0.45, a = sinirla(p / k), z = Math.max(0, p - k) / 0.55; for (const [P, Q] of [[[30, 230], C], [[150, 350], C]]) kalem(ctx, [P, Q], alfaRenk(TC.cizgi, 0.35), 1.8, { kesik: [5, 6] }); if (z > 0) { const P = [C[0] + 130 * z, C[1] - 97 * z]; kalem(ctx, [C, [C[0] + 168, C[1] - 126]], alfaRenk(TC.konum, 0.5), 1.8, { kesik: [5, 6] }); top(ctx, P[0] - 8, P[1] + 8, 16, TC.hiz); top(ctx, P[0] + 10, P[1] - 6, 19, TC.ivme); m(ctx, 1, "2 m/s", P[0] - 20, P[1] - 36, TC.konum, "center"); m(ctx, 1, "37°", 214, 218, TC.konum, "center", 16); kalem(ctx, [C, [250, 230]], TC.soluk, 1.4, { kesik: [4, 5] }); } else { top(ctx, 40 + 92 * a, 230, 16, TC.hiz, "2"); top(ctx, 150, 340 - 90 * a, 19, TC.ivme, "3"); vOk(ctx, 34 + 92 * a, 200, 44, TC.hiz, "4 m/s"); ok(ctx, 184, 340 - 90 * a + 14, 184, 340 - 90 * a - 26, TC.ivme, 4.5); m(ctx, 1, "2 m/s", 194, 340 - 90 * a, TC.ivme, "left", 17); } satir(ctx, e, [["2 kg doğuya 4 m/s", TC.hiz, 0], ["3 kg kuzeye 2 m/s", TC.ivme, 0.6], ["Çarpışıp kenetlenir.", 0, 3.4], ["Eğik yönde birlikte", TC.konum, 4.4], ["giderler.", TC.konum, 4.4]], 366, 120); return; }
  const O = [70, 280], u = 25, q = e(0.05, 0.2), r = e(0.22, 0.4), s = e(0.45, 0.65); if (q > 0.05) { ok(ctx, ...O, O[0] + 8 * u * q, O[1], TC.hiz, 5); m(ctx, q, "2 · 4 = 8", 170, 304, TC.hiz, "center"); } if (r > 0.05) { ok(ctx, O[0] + 8 * u, O[1], O[0] + 8 * u, O[1] - 6 * u * r, TC.ivme, 5); m(ctx, r, "3 · 2 = 6", 278, 206, TC.ivme, "left"); } if (s > 0.05) { ok(ctx, ...O, O[0] + 8 * u * s, O[1] - 6 * u * s, TC.konum, 6); m(ctx, s, "10 kg·m/s", 140, 186, TC.konum, "center"); m(ctx, s, "37°", 122, 264, TC.konum, "center", 16); }
  satir(ctx, e, [["Momentumlar vektör", 0, 0], ["olarak toplanır.", 0, 0], ["√(8² + 6²) = 10", TC.konum, 3], ["10 = (2 + 3) · *v*", TC.konum, 4], ["*v* = 2 m/s", TC.konum, 5]], 380, 110);
}
