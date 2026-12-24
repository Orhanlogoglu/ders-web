// `roofWind` (9. sınıf Bernoulli İlkesi: fırtınada çatı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "durgun", duration: 6 }, { name: "firtina", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const W = f === "firtina", up = W ? 34 * e(0.55, 0.85) : 0, Y = 320; kalem(ctx, [[24, Y], [350, Y]], TC.ivme, 4); kalem(ctx, [[100, 210], [100, Y], [270, Y], [270, 210]], TC.cizgi, 4); const C = [[80, 210 - up], [185, 140 - up], [290, 210 - up]]; dolu(ctx, C, TC.kuvvet, 0.4); kalem(ctx, [...C, C[0]], TC.kuvvet, 4); if (W) for (const d of [0, 1, 2]) akis(ctx, (x) => 122 - 16 * d - up * 0.5 - 14 * Math.exp(-(((x - 185) / 70) ** 2)) + 40 * (1 - Math.exp(-(((x - 185) / 120) ** 2))), 26, 350, 6 * p, { hiz: 150 }); const L = W ? 46 : 36, s = W ? 18 : 36; for (const x of [130, 165, 205, 240]) { ok(ctx, x, 222 + L, x, 222 - up * 0.5, TC.konum, 5); const y = 205 - up - 62 * (1 - Math.abs(x - 185) / 105) - 8; ok(ctx, x, y - s, x, y, TC.hiz, 4); } satir(ctx, e, W ? [["Çatının üstünde hava", SU, 0], ["hızlı: basınç küçük.", SU, 0], ["İçerideki durgun", TC.konum, 2.4], ["havanın basıncı", TC.konum, 2.4], ["büyük kalır.", TC.konum, 2.4], ["Fark çatıyı kaldırır.", TC.kuvvet, 5]] : [["Rüzgâr yokken", 0, 0], ["içerideki ve", 0, 0], ["dışarıdaki basınç", 0, 0], ["dengededir.", 0, 0]], 366, 110);
}
