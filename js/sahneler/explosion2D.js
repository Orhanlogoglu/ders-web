// `explosion2D` (12. sınıf Kuvvet ve Hareket, Maarif: üç parçaya ayrılma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "dagil", duration: 8 }, { name: "vektor", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = [[1, 0, 6, TC.hiz, "1 kg", "6 m/s"], [0, 1, 4, TC.ivme, "2 kg", "4 m/s"], [-0.6, -0.8, 2.5, YESIL, "4 kg", "?"]]; if (f === "dagil") { const C = [160, 215], z = e(0.25, 0.95); if (z < 0.02) kure(ctx, ...C, 32, TC.cizgi, 0.4); else D.forEach(([a, c, v, r, k, s]) => { const L = 22 + 24 * v * z * 0.75, P = [C[0] + a * L, C[1] - c * L]; kalem(ctx, [C, P], alfaRenk(r, 0.4), 1.8, { kesik: [5, 6] }); top(ctx, ...P, k[0] === "4" ? 22 : k[0] === "2" ? 18 : 15, r); m(ctx, 1, k, P[0] + (a > 0.5 ? 0 : 28), P[1] + (a > 0.5 ? 30 : 0), r, a > 0.5 ? "center" : "left", 16); m(ctx, 1, s, P[0] + (a > 0.5 ? 0 : 28), P[1] + (a > 0.5 ? -28 : 20), r, a > 0.5 ? "center" : "left", 16); }); satir(ctx, e, [["Durgun 7 kg'lık cisim", 0, 0], ["üç parçaya ayrılıyor.", 0, 0], ["İlk momentum 0:", TC.konum, 3], ["üç momentumun", TC.konum, 3], ["toplamı da 0.", TC.konum, 3]], 356, 120); return; }
  const O = [90, 300], u = 24, A = [O[0] + 6 * u, O[1]], B = [A[0], A[1] - 8 * u], q = e(0.05, 0.2), r = e(0.22, 0.4), s = e(0.45, 0.7); if (q > 0.05) { ok(ctx, ...O, O[0] + 6 * u * q, O[1], TC.hiz, 5); m(ctx, q, "1 · 6 = 6", 162, 324, TC.hiz, "center"); } if (r > 0.05) { ok(ctx, ...A, A[0], A[1] - 8 * u * r, TC.ivme, 5); m(ctx, r, "2 · 4 = 8", 244, 210, TC.ivme, "left"); } if (s > 0.05) { ok(ctx, ...B, B[0] + (O[0] - B[0]) * s, B[1] + (O[1] - B[1]) * s, YESIL, 6); m(ctx, s, "10", 140, 190, YESIL, "center", 20); }
  satir(ctx, e, [["Vektörler uç uca", 0, 0], ["eklenince üçgen", 0, 0], ["kapanmalı.", 0, 0], ["Üçüncü parça:", YESIL, 3], ["10 = 4 · *v*", YESIL, 4], ["*v* = 2,5 m/s", YESIL, 5]], 366, 110);
}
