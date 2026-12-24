// `waterAnomaly` (9. sınıf Hâl Değişimi: su donunca genleşir; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "sise", duration: 8 }, { name: "gol", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "sise") { const k = e(0.1, 0.8), h1 = 130 + 13 * k; kalem(ctx, [[90, 120], [90, 300], [190, 300], [190, 120]], TC.cizgi, 3.4); kutucuk(ctx, 92, 300 - h1, 96, h1, k > 0.5 ? TC.cizgi : TC.hiz, 0.4); kalem(ctx, [[74, 170], [210, 170]], TC.konum, 2.6, { kesik: [7, 5] }); m(ctx, 1, k > 0.5 ? "0 °C buz: 109 cm³" : "0 °C su: 100 cm³", 140, 326, TC.hiz, "center", 17); m(ctx, 1, "ilk düzey", 218, 170, TC.konum, "left", 16); } else { const b1 = e(0, 0.4); dolu(ctx, [[30, 130], [345, 130], [300, 320], [75, 320]], TC.hiz, 0.3); kalem(ctx, [[20, 120], [75, 320], [300, 320], [355, 120]], TC.ivme, 4); kutucuk(ctx, 26, 124, 322, 6 + 20 * b1, TC.cizgi, 0.6); m(ctx, 1, "hava −10 °C", 188, 96, TC.soluk, "center", 17); m(ctx, 1, "buz 0 °C", 188, 137, "#10386B", "center", 15); [["0 °C", 172], ["2 °C", 224], ["4 °C", 296]].forEach(([s, y]) => m(ctx, 1, s, 300, y, TC.cizgi, "right", 17)); resim(ctx, "balik", 160 + 40 * Math.sin(p * 6), 272, p * 6, 1); } satir(ctx, e, f === "sise" ? [["Çoğu madde donunca", 0, 0], ["küçülür; su büyür.", TC.hiz, 0], ["Dolu cam şişe", TC.konum, 4], ["buzlukta çatlar.", TC.konum, 4], ["Buz suda yüzer.", 0, 6]] : [["Suyun en yoğun hâli", 0, 0], ["4 °C'dedir: dibe iner.", TC.konum, 0], ["Göl üstten donar,", TC.hiz, 4], ["buz suyu örter;", TC.hiz, 4], ["balıklar yaşar.", TC.hiz, 4]], 368, 115);
}
