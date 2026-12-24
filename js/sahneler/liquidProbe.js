// `liquidProbe` (9. sınıf Sıvılarda Basınç: nelere bağlı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "derinlik", duration: 9 }, { name: "yon", duration: 8 }, { name: "yogunluk", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "yogunluk", c = T ? TUZ : SU, hh = f === "derinlik" ? 10 + 20 * sinirla(p / 0.8) : 20, D = T ? 1.2 : 1, Y0 = 130, y = Y0 + 5.4 * hh; kap(ctx, 40, 320, 170, 220, 190, { renk: c }); const a = f === "yon" ? Math.PI * sinirla((p - 0.1) / 0.7) : 0, X = 120; ctx.save(); ctx.translate(X, y); ctx.rotate(-a); const P = [[-16, 0], [16, 0], [5, -16], [-5, -16]]; dolu(ctx, P, TC.cizgi, 0.5); kalem(ctx, [...P, P[0]], TC.cizgi, 2.2); kalem(ctx, [[-16, 0], [16, 0]], TC.kuvvet, 5); ctx.restore(); const u0 = [X - 16 * Math.sin(a), y - 16 * Math.cos(a)]; kalem(ctx, [u0, [X + 40, y - 20], [186, 90], [240, 90], [250, 120]], TC.soluk, 3); olcuDusey(ctx, 62, Y0, y, TC.konum); m(ctx, 1, `${ond(hh, 0)} cm`, 70, (Y0 + y) / 2, TC.konum, "left", 15); const d = 1.6 * hh * D, B = 230; kalem(ctx, [[250, 120], [250, 290], [262, 304], [288, 304], [300, 290], [300, 130]], TC.cizgi, 3); kalem(ctx, [[250, B + d / 2], [250, 290], [262, 304], [288, 304], [300, 290], [300, B - d / 2]], TC.ivme, 6); m(ctx, 1, `${ond(100 * hh * D, 0)} Pa`, 275, 338, TC.kuvvet, "center", 20); satir(ctx, e, { derinlik: [["Derine indikçe basınç", 0, 0], ["artar: 10 cm'de 1000,", 0, 0], ["20 cm'de 2000,", 0, 0], ["30 cm'de 3000 Pa.", 0, 0], ["Doğru orantı", TC.konum, 5]], yon: [["Zarı yana, yukarı", 0, 0], ["çevir: değer aynı.", 0, 0], ["Sıvı her yönde", TC.konum, 4], ["basınç yapar.", TC.konum, 4]], yogunluk: [["Tuzlu su: 1,2 g/cm³", TUZ, 0], ["Aynı 20 cm'de", 0, 1.6], ["2000 yerine 2400 Pa.", 0, 1.6], ["Yoğunluk artarsa", TC.konum, 4], ["basınç artar.", TC.konum, 4]] }[f], 366, 110);
}
