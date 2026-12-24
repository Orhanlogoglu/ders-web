// `scaleConvert` (9. sınıf Isı, Öz Isı, Isı Sığası: ölçekler arası dönüşüm; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kelvin", duration: 8 }, { name: "fahr", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kelvin", G = grafik(ctx, { x: 76, y: 80, w: 250, h: 220 }, K ? { x: [0, 110], y: [0, 400], xs: [27, 100], ys: [273, 300, 373].filter((v) => v !== 300 || p > 0.4), xAd: "°C", yAd: "K", renk: TC.konum, boyut: 15 } : { x: [0, 110], y: [0, 230], xs: [20, 100], ys: [32, 68, 212], xAd: "°C", yAd: "°F", renk: TC.ivme, boyut: 15 }), F = K ? (x) => x + 273 : (x) => 1.8 * x + 32, c = K ? TC.konum : TC.ivme, s = K ? 27 : 20; G.egri(F, 0, Math.max(100 * e(0, 0.4), 1), c, 4); const a = e(0.45, 0.55); saydam(ctx, a, () => { G.cizgi([[s, 0], [s, F(s)], [0, F(s)]], TC.hiz, 2.6, { kesik: [7, 5] }); G.nokta(s, F(s), TC.hiz, 7); }); satir(ctx, e, K ? [["K = °C + 273", TC.konum, 0], ["27 °C → 27 + 273", 0, 3], ["= 300 K", TC.hiz, 4], ["1 °C'lik artış,", 0, 5.5], ["1 K'lik artıştır.", 0, 5.5]] : [["°F = 1,8 · °C + 32", TC.ivme, 0], ["20 °C → 1,8 · 20 + 32", 0, 3], ["= 68 °F", TC.hiz, 4], ["1 °C'lik artış,", 0, 5.5], ["1,8 °F'lık artıştır.", 0, 5.5]], 364, 120);
}
