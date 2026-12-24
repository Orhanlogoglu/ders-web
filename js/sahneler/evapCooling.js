// `evapCooling` (9. sınıf Hâl Değişimi: buharlaşma serinletir; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "ter", duration: 8 }, { name: "hiz", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "ter") { kutucuk(ctx, 50, 250, 270, 50, TC.konum, 0.25, 3); for (let i = 0; i < 5; i++) dolu(ctx, Array.from({ length: 13 }, (_, k) => [82 + 52 * i + 18 * Math.cos(Math.PI * k / 12), 250 - 14 * (1 - 0.6 * e(0, 1)) * Math.sin(Math.PI * k / 12)]), TC.hiz, 0.7); for (let i = 0; i < 16; i++) { const q = (i * 0.31 + p * 1.8) % 1; disk(ctx, 74 + 224 * ((i * 0.618) % 1), 236 - 120 * q, 4, TC.hiz); } for (const x of [110, 185, 260]) isiOk(ctx, x, 292, x, 292 - 38 * e(0.1, 0.4), TC.ivme, p * 5); m(ctx, 1, "deri", 185, 322, TC.konum, "center", 17); } else { [["sıcak", renkT(80), 60, 1.4], ["geniş yüzey", TC.konum, 110, 1.6], ["rüzgârlı", TC.hiz, 60, 1.5]].forEach(([ad, c, w1, v], i) => { const y = 130 + 84 * i, x = 130; kutucuk(ctx, x, y, w1, 12, TC.hiz, 0.6); kutucuk(ctx, 278, y, 40, 12, TC.hiz, 0.6); for (let j = 0; j < 9; j++) { const q = (j * 0.31 + p * v * 2) % 1; disk(ctx, x + 6 + (w1 - 12) * ((j * 0.618) % 1) + (i === 2 ? 50 * q : 0), y - 6 - 40 * q, 3.4, c); } for (let j = 0; j < 3; j++) { const q = (j * 0.31 + p * 0.9) % 1; disk(ctx, 286 + 12 * j, y - 6 - 34 * q, 3.4, TC.soluk); } m(ctx, 1, ad, 118, y + 4, c, "right", 16); }); m(ctx, 1, "normal", 298, 336, TC.soluk, "center", 15); m(ctx, 1, "hızlı", 165, 336, TC.konum, "center", 15); } satir(ctx, e, f === "ter" ? [["Ter buharlaşırken", TC.hiz, 0], ["deriden ısı alır:", TC.ivme, 0], ["serinleriz.", TC.ivme, 0], ["Testi suyu ve", 0, 4], ["kolonya da böyle", 0, 4], ["serinletir.", 0, 4]] : [["Buharlaşma hızlanır:", 0, 0], ["sıcaklık artınca,", TC.kuvvet, 2], ["yüzey genişleyince,", TC.konum, 3], ["rüzgâr esince,", TC.hiz, 4], ["hava kuru olunca.", 0, 5]], 366, 120);
}
