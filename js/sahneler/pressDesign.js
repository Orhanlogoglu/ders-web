// `pressDesign` (9. sınıf Basınç: artırmak ve azaltmak; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "artir", duration: 8 }, { name: "azalt", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "artir") { const q = 34 * e(0.2, 0.5); kalem(ctx, [[60, 250], [320, 250]], TC.ivme, 3); dolu(ctx, [[60, 250], [320, 250], [320, 310], [60, 310]], TC.ivme, 0.3); const x = 120, y = 246 + q; kalem(ctx, [[x, y - 90], [x, y - 14]], TC.cizgi, 9); dolu(ctx, [[x - 5, y - 14], [x + 5, y - 14], [x, y]], TC.cizgi, 1); kalem(ctx, [[x - 18, y - 92], [x + 18, y - 92]], TC.cizgi, 7); ok(ctx, x, y - 156, x, y - 100, TC.kuvvet, 5); m(ctx, 1, "raptiye, çivi", x, 334, TC.soluk, "center", 16); const z = 250 + q; dolu(ctx, [[210, z - 70], [310, z - 80], [310, z - 20], [226, z]], TC.cizgi, 0.45); kalem(ctx, [[210, z - 70], [310, z - 80], [310, z - 20], [226, z], [210, z - 70]], TC.cizgi, 2.6); ok(ctx, 262, z - 140, 262, z - 82, TC.kuvvet, 5); m(ctx, 1, "bıçak, balta", 262, 334, TC.soluk, "center", 16); } else { kalem(ctx, [[24, 290], [350, 290]], TC.cizgi, 3); insan(ctx, 90, 290, { renk: TC.hiz, s: 2 }); kutucuk(ctx, 38, 196, 34, 54, TC.ivme, 0.6); kalem(ctx, [[70, 200], [92, 194], [96, 236], [72, 246]], TC.ivme, 9); m(ctx, 1, "geniş askı", 90, 316, TC.soluk, "center", 16); const x = 250; kutucuk(ctx, x - 44, 212, 88, 34, TC.hiz, 0.4); const L = [[x - 56, 252], [x + 56, 252], [x + 70, 270], [x + 56, 288], [x - 56, 288], [x - 70, 270], [x - 56, 252]]; kalem(ctx, L, TC.konum, 6); for (const a of [-44, 0, 44]) cember(ctx, x + a, 270, 12, TC.cizgi, 2.4); m(ctx, 1, "palet", x, 316, TC.soluk, "center", 16); } satir(ctx, e, f === "artir" ? [["Basıncı artır:", TC.kuvvet, 0], ["alanı küçült.", 0, 1], ["Sivri uç ve keskin", TC.konum, 3], ["kenar, az kuvvetle", TC.konum, 3], ["batar ya da keser.", TC.konum, 3]] : [["Basıncı azalt:", TC.hiz, 0], ["alanı büyüt.", 0, 1], ["Geniş askı omzu", TC.konum, 3], ["acıtmaz, palet karda", TC.konum, 3], ["batmaz.", TC.konum, 3]], 370, 120);
}
