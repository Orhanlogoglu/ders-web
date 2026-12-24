// `angleResultant` (9. sınıf Vektörler: açı ve bileşke; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "acilir", duration: 10 }, { name: "sinir", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S1 = f === "sinir", T = S1 ? (p < 0.5 ? 0 : Math.PI) : Math.PI * sinirla(p / 0.92), O = [64, 250], k = 27, R = (t) => Math.sqrt(25 + 24 * Math.cos(t)), D = [3 * Math.cos(T), 3 * Math.sin(T)]; const u = (a, b1) => [O[0] + 30 + k * a, O[1] - k * b1]; ok(ctx, ...u(0, 0), ...u(4, 0), TC.hiz, 5); ok(ctx, ...u(0, 0), ...u(...D), TC.ivme, 5); kalem(ctx, [u(4, 0), u(4 + D[0], D[1])], TC.soluk, 1.8, { kesik: [6, 5] }); kalem(ctx, [u(...D), u(4 + D[0], D[1])], TC.soluk, 1.8, { kesik: [6, 5] }); ok(ctx, ...u(0, S1 ? -0.7 : 0), ...u(4 + D[0], D[1] - (S1 ? 0.7 : 0)), TC.konum, 6); m(ctx, 1, "4 N", u(2.4, 0)[0], O[1] + (S1 ? 40 : 22), TC.hiz, "center", 16); m(ctx, 1, `bileşke: ${ond(R(T), 1)} N`, 150, 318, TC.konum, "center", 20); m(ctx, 1, `açı: ${ond(T * 180 / Math.PI, 0)}°`, 150, 84, TC.ivme, "center"); const G = grafik(ctx, { x: 330, y: 90, w: 220, h: 190 }, { x: [0, 250], y: [0, 7.8], xs: [90, 180], ys: [1, 5, 7], yAd: "bileşke (N)", xAd: "açı (°)", renk: TC.konum }), F = (a) => R(a * Math.PI / 180); G.egri(F, 0, S1 ? 180 : Math.max(T * 180 / Math.PI, 1), TC.konum, 3.4); disk(ctx, G.X(T * 180 / Math.PI), G.Y(R(T)), 6, TC.kuvvet); m(ctx, 1, S1 ? (p < 0.5 ? "Aynı yönde en büyük: 4 + 3 = 7 N" : "Zıt yönde en küçük: 4 − 3 = 1 N") : "3 N ve 4 N: açı büyüdükçe bileşke küçülür", 292, 354, TC.cizgi, "center");
}
