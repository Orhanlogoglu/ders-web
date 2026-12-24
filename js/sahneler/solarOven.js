// `solarOven` (9. sınıf Isı Aktarım Yolları: güneş fırını; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "topla", duration: 8 }, { name: "sakla", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S1 = f === "sakla"; dolu(ctx, [[90, 220], [270, 220], [270, 310], [90, 310]], "#0B1B33", 0.8); kalem(ctx, [[84, 214], [84, 316], [276, 316], [276, 214]], TC.ivme, 9); kalem(ctx, [[84, 212], [276, 212]], TC.hiz, 4); kalem(ctx, [[84, 212], [30, 110]], TC.cizgi, 5); kalem(ctx, [[276, 212], [330, 110]], TC.cizgi, 5); kutucuk(ctx, 146, 262, 68, 42, TC.kuvvet, 0.5, 3); const k = e(0.05, 0.4); if (!S1) { for (const x of [150, 210]) isiOk(ctx, x, 60, x, 60 + 194 * k, TC.konum, p * 5, 4); for (const [x, d] of [[54, 1], [306, -1]]) { isiOk(ctx, x, 60, x, 154, TC.konum, p * 5, 4); const q = e(0.4, 0.7); if (q > 0.05) isiOk(ctx, x, 154, x + d * 100 * q, 154 + 104 * q, TC.konum, p * 5, 4); } } else { for (const x of [120, 240]) { isiOk(ctx, x, 300, x, 300 - 78 * k, TC.kuvvet, p * 5, 4); } for (const [x, d] of [[100, -1], [260, 1]]) isiOk(ctx, x - d * 20, 270, x + d * 10, 270, TC.ivme, p * 5, 3, 3); } m(ctx, 1, "cam kapak", 180, 198, TC.hiz, "center", 15); m(ctx, 1, "yalıtılmış kutu", 180, 340, TC.ivme, "center", 15); satir(ctx, e, S1 ? [["Cam kapak, ısınan", TC.hiz, 0], ["havayı içeride tutar.", TC.hiz, 0], ["Kalın duvar iletimi", TC.ivme, 3], ["yavaşlatır.", TC.ivme, 3], ["Yakıtsız yemek!", TC.konum, 5]] : [["Folyo kanatlar ışığı", TC.cizgi, 0], ["içeri yansıtır.", TC.cizgi, 0], ["Siyah iç yüzey", TC.konum, 4], ["ışımayı soğurur,", TC.konum, 4], ["tencere ısınır.", TC.konum, 4]], 366, 120);
}
