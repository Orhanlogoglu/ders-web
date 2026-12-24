// `vacuumRoom` (9. sınıf Isı Aktarım Yolları: havası boşaltılmış oda; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "havali", duration: 7 }, { name: "havasiz", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const V = f === "havasiz", k = V ? e(0.05, 0.35) : 0; kutucuk(ctx, 24, 80, 326, 230, TC.cizgi, 0.04, 5); if (k < 0.98) saydam(ctx, 1 - k, () => parca(ctx, 30, 86, 314, 218, { nx: 9, ny: 5, v: 0.8, t: p * 5, hal: "gaz", renk: TC.soluk, r: 4 })); kutucuk(ctx, 50, 200, 40, 90, TC.cizgi, 0.2, 3); for (const y of [220, 245, 270]) kalem(ctx, [[56, y], [84, y]], TC.kuvvet, 6); kutucuk(ctx, 266, 240, 60, 50, TC.konum, 0.4, 3); for (const y of [226, 250, 274]) isiOk(ctx, 96, y, 96 + 160 * e(0.1, 0.4), y, TC.ivme, p * 6, 4); if (!V) for (const x of [110, 150]) isiOk(ctx, x, 200, x + 20, 200 - 90 * e(0.2, 0.5), TC.kuvvet, p * 5, 3); m(ctx, 1, V ? "hava yok" : "hava var", 187, 330, V ? TC.hiz : TC.soluk, "center", 18); m(ctx, 1, "kutu", 296, 226, TC.konum, "center", 15); satir(ctx, e, V ? [["Hava yoksa iletim ve", TC.hiz, 0], ["konveksiyon olmaz.", TC.hiz, 0], ["Işıma yine olur:", TC.ivme, 3], ["kutu ısınır.", TC.ivme, 3], ["Güneş de Dünya'yı", TC.konum, 5], ["böyle ısıtır.", TC.konum, 5]] : [["Kızgın telli ısıtıcı", 0, 0], ["kutuyu ışımayla,", TC.ivme, 0], ["odayı konveksiyonla", TC.kuvvet, 3], ["ısıtır.", TC.kuvvet, 3]], 368, 120);
}
