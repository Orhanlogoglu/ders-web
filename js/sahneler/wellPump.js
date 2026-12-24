// `wellPump` (9. sınıf Açık Hava Basıncı: emme sınırı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "em", duration: 8 }, { name: "it", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const I = f === "it", Y = 130, S1 = 320, k = 17; kalem(ctx, [[24, Y], [130, Y]], TC.ivme, 4); kalem(ctx, [[240, Y], [350, Y]], TC.ivme, 4); kalem(ctx, [[130, Y], [130, 340], [240, 340], [240, Y]], TC.ivme, 3); const w0 = I ? S1 - 20 : S1; dolu(ctx, [[131, 339], [239, 339], [239, w0], [131, w0]], SU, 0.4); const top1 = I ? 84 : S1 - 10.3 * k * e(0.1, 0.7); dolu(ctx, [[178, w0 + 12], [192, w0 + 12], [192, I ? w0 - (w0 - 84) * e(0.2, 0.7) : top1], [178, I ? w0 - (w0 - 84) * e(0.2, 0.7) : top1]], SU, 0.8); kalem(ctx, [[178, 334], [178, 84]], TC.cizgi, 2.6); kalem(ctx, [[192, 334], [192, 84]], TC.cizgi, 2.6); if (I) { kutucuk(ctx, 166, 312, 38, 22, TC.kuvvet, 0.8); ok(ctx, 214, 318, 214, 270, TC.kuvvet, 5); m(ctx, 1, "dalgıç pompa", 252, 322, TC.kuvvet, "left", 15); } else { kutucuk(ctx, 166, 60, 38, 24, TC.konum, 0.8); m(ctx, 1, "emme pompası", 212, 72, TC.konum, "left", 15); for (const x of [146, 162, 210, 226]) ok(ctx, x, S1 - 44, x, S1 - 3, TC.kuvvet, 4); if (p > 0.6) { olcuDusey(ctx, 262, S1 - 10.3 * k, S1, TC.hiz); m(ctx, 1, "≈ 10 m", 272, 236, TC.hiz, "left", 16); } } satir(ctx, e, I ? [["Daha derinden suyu", 0, 0], ["emmek yerine alttan", 0, 0], ["itmek gerekir.", TC.kuvvet, 0], ["Yüksek binalarda da", TC.konum, 4], ["pompa suyu iter.", TC.konum, 4]] : [["Pompa havayı alır;", 0, 0], ["suyu yukarı iten", 0, 0], ["dıştaki havadır.", TC.kuvvet, 0], ["*P*₀ en çok yaklaşık", TC.konum, 4], ["10 m suyu taşır.", TC.konum, 4]], 376, 120);
}
