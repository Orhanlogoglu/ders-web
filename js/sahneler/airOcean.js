// `airOcean` (9. sınıf Açık Hava Basıncı: hava okyanusu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "sutun", duration: 8 }, { name: "deniz", duration: 7 }, { name: "dag", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const yer = [[24, 320], [130, 320], [230, 170], [262, 170], [300, 240], [350, 320]]; tanecik(ctx, 28, 66, 318, 250, 330, 5 * p, alfaRenk(TC.soluk, 0.8), (b1) => 0.1 + 0.9 * b1 ** 1.6, 2.6); dolu(ctx, [...yer, [350, 340], [24, 340]], "#2B4A72", 1); dolu(ctx, [...yer, [350, 340], [24, 340]], TC.ivme, 0.4); kalem(ctx, yer, TC.ivme, 3.4); if (f !== "sutun") { const D = f === "deniz", x = D ? 78 : 246, y = D ? 320 : 170; kutucuk(ctx, x - 20, 66, 40, y - 66, D ? TC.hiz : TC.konum, 0.16, 2.4); insan(ctx, x, y, { renk: TC.cizgi, s: 0.8 }); ok(ctx, x, y - (D ? 190 : 104), x, y - 60, TC.kuvvet, D ? 9 : 4); } satir(ctx, e, { sutun: [["Havanın da kütlesi", 0, 0], ["ve ağırlığı var.", 0, 0], ["Aşağıda sıkışık,", TC.konum, 3], ["yukarıda seyrek.", TC.konum, 3]], deniz: [["Deniz seviyesinde", TC.hiz, 0], ["üstteki hava sütunu", 0, 0], ["uzun ve yoğun:", 0, 0], ["basınç büyük.", TC.kuvvet, 3]], dag: [["Dağda sütun kısa ve", TC.konum, 0], ["seyrek:", 0, 0], ["basınç küçük.", TC.kuvvet, 3]] }[f], 370, 120);
}
