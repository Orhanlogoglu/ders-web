// `gasManometer` (9. sınıf Açık Hava Basıncı: manometre; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "esit", duration: 6 }, { name: "buyuk", duration: 7 }, { name: "kucuk", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const d = { esit: 0, buyuk: 40, kucuk: -40 }[f] * e(0.1, 0.45), Y = 220; cember(ctx, 96, 200, 52, TC.konum, 3.4); tanecik(ctx, 64, 168, 64, 64, f === "buyuk" ? 26 : f === "kucuk" ? 7 : 14, 6 * p, TC.konum); m(ctx, 1, "gaz", 96, 276, TC.konum, "center", 16); const C = TC.soluk; dolu(ctx, [[196, Y + d], [220, Y + d], [220, 300], [286, 300], [286, Y - d], [310, Y - d], [310, 324], [196, 324]], C, 0.85); kalem(ctx, [[146, 188], [196, 188], [196, 324], [310, 324], [310, 90]], TC.cizgi, 3); kalem(ctx, [[146, 212], [150, 212]], TC.cizgi, 3); kalem(ctx, [[146, 164], [220, 164], [220, 300], [286, 300], [286, 90]], TC.cizgi, 3); ok(ctx, 298, 84, 298, Math.max(Y - d - 24, 130), TC.kuvvet, 4); m(ctx, 1, "*P*₀ = 76 cmHg", 240, 68, TC.kuvvet, "center", 16); if (Math.abs(d) > 20) { olcuDusey(ctx, 330, Math.min(Y + d, Y - d), Math.max(Y + d, Y - d), TC.hiz); m(ctx, 1, "20", 344, Y - 14, TC.hiz, "center", 15); m(ctx, 1, "cm", 344, Y + 4, TC.hiz, "center", 13); } satir(ctx, e, { esit: [["Düzeyler eşit:", 0, 0], ["gazın basıncı açık", TC.konum, 1.6], ["havanınkine eşit,", TC.konum, 1.6], ["76 cmHg.", TC.konum, 1.6]], buyuk: [["Gaz cıvayı itti:", 0, 0], ["basıncı daha büyük.", 0, 0], ["76 + 20", TC.konum, 3], ["= 96 cmHg", TC.konum, 3]], kucuk: [["Hava cıvayı itti:", 0, 0], ["gazınki daha küçük.", 0, 0], ["76 − 20", TC.konum, 3], ["= 56 cmHg", TC.konum, 3]] }[f], 374, 120);
}
