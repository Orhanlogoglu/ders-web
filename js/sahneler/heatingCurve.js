// `heatingCurve` (9. sınıf Hâl Değişimi: buzdan buhara; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "buz", duration: 5 }, { name: "eri", duration: 7 }, { name: "su", duration: 7 }, { name: "kayna", duration: 8 }, { name: "buhar", duration: 5 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const N = [[0, -20], [1, 0], [9, 0], [19, 100], [73, 100], [74, 120]], i = ["buz", "eri", "su", "kayna", "buhar"].indexOf(f), k = e(0, 0.8), G = grafik(ctx, { x: 62, y: 74, w: 312, h: 250 }, { x: [0, 78], y: [-30, 130], xs: [9, 19, 73], ys: [-20, 100], xAd: "*Q* (kcal)", yAd: "*T* (°C)", renk: TC.kuvvet }), C = [TC.soluk, TC.hiz, TC.konum, TC.ivme, TC.kuvvet]; for (let j = 0; j <= i; j++) { const [a, b1] = [N[j], N[j + 1]], q = j < i ? 1 : Math.max(k, 0.01); G.cizgi([a, [a[0] + (b1[0] - a[0]) * q, a[1] + (b1[1] - a[1]) * q]], C[j], 5); } m(ctx, i > 1 || i === 1 ? 1 : 0, "erime", G.X(6), G.Y(0) + 40, C[1], "left", 16); m(ctx, i > 2 ? 1 : 0, "kaynama", G.X(46), G.Y(100) - 16, C[3], "center", 16); satir(ctx, e, { buz: [["100 g buz ısınır:", 0, 0], ["100 · 0,5 · 20", 0, 2], ["= 1 kcal", TC.soluk, 2]], eri: [["Erime: *T* = 0 °C", TC.hiz, 0], ["100 · 80", 0, 3], ["= 8 kcal", TC.hiz, 3], ["buz + su bir arada", 0, 4.5]], su: [["Su ısınır:", TC.konum, 0], ["100 · 1 · 100", 0, 3], ["= 10 kcal", TC.konum, 3]], kayna: [["Kaynama: 100 °C", TC.ivme, 0], ["100 · 540", 0, 3], ["= 54 kcal", TC.ivme, 3], ["En uzun bölüm!", 0, 5]], buhar: [["Buhar ısınır.", TC.kuvvet, 0], ["Yatay bölümler hâl", 0, 1.5], ["değişimidir.", 0, 1.5]] }[f], 394, 130); calNot(ctx);
}
