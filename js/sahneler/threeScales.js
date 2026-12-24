// `threeScales` (9. sınıf Isı, Öz Isı, Isı Sığası: üç sıcaklık ölçeği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "buz", duration: 6 }, { name: "kaynar", duration: 7 }, { name: "sifir", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "buz" ? 20 - 20 * e(0, 0.6) : f === "kaynar" ? 100 * e(0, 0.7) : 100 - 373 * e(0.05, 0.8), Z = f === "sifir"; [["°C", T, TC.hiz], ["°F", 1.8 * T + 32, TC.ivme], ["K", T + 273, TC.konum]].forEach(([b1, v, c], i) => termo(ctx, 60 + 105 * i, 300, T, { min: Z ? -273 : -30, max: 110, boy: 200, renk: c, yaz: `${ond(v, 0)} ${b1}` })); ["Celsius", "Fahrenheit", "Kelvin"].forEach((s, i) => m(ctx, 1, s, 60 + 105 * i, 330, [TC.hiz, TC.ivme, TC.konum][i], "center", 16)); satir(ctx, e, { buz: [["Buz erirken", TC.hiz, 0], ["0 °C", 0, 2], ["32 °F", 0, 2], ["273 K", 0, 2]], kaynar: [["Su kaynarken", TC.kuvvet, 0], ["100 °C", 0, 2], ["212 °F", 0, 2], ["373 K", 0, 2], ["Aralık: °C ve K'de", TC.konum, 5], ["100, °F'ta 180 bölme", TC.konum, 5]], sifir: [["Mutlak sıfır: 0 K", TC.konum, 0], ["≈ −273 °C", 0, 2], ["Tanecik hareketi en", 0, 4], ["aza iner; daha", 0, 4], ["soğuğu yoktur.", 0, 4]] }[f], 376, 110);
}
