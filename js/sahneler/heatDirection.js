// `heatDirection` (9. sınıf İç Enerji, Isı ve Sıcaklık: ısının yönü; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "sicak", duration: 7 }, { name: "soguk", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = f === "soguk", x = 60, c = S ? TC.hiz : TC.kuvvet; bardak(ctx, x, 290, 100, 140, 116, c, 0.3); if (S) for (const [a, b1] of [[14, 176], [52, 184], [30, 214]]) kutucuk(ctx, x + a, b1, 30, 30, TC.cizgi, 0.35, 2.4); else for (let i = 0; i < 3; i++) kalem(ctx, Array.from({ length: 12 }, (_, k) => [x + 24 + 26 * i + 4 * Math.sin(k * 0.7 + p * 20), 140 - 5 * k]), TC.soluk, 2.6); kalem(ctx, [[166, 212], [186, 200], [240, 200], [262, 214], [340, 220]], TC.konum, 4); kalem(ctx, [[166, 212], [166, 256], [186, 268], [262, 268], [340, 276]], TC.konum, 4); for (const y of [217, 234, 251]) kalem(ctx, [[166, y], [206, y]], TC.konum, 2.4); m(ctx, 1, S ? "buzlu içecek 4 °C" : "çay 80 °C", 110, 314, c, "center", 16); m(ctx, 1, "el 33 °C", 290, 300, TC.konum, "center", 16); const k = e(0.1, 0.5); if (S) isiOk(ctx, 270, 236, 270 - 140 * k, 236, TC.ivme, p * 5, 5, 6); else isiOk(ctx, 130, 236, 130 + 140 * k, 236, TC.ivme, p * 5, 5, 6); m(ctx, k, "ısı", 206, 184, TC.ivme, "center", 18); satir(ctx, e, S ? [["“Soğuk” geçmez;", TC.hiz, 0], ["elinden içeceğe", 0, 2], ["ısı geçer.", 0, 2], ["Elinin iç enerjisi", TC.ivme, 4], ["azalır, üşürsün.", TC.ivme, 4]] : [["Isı kendiliğinden", 0, 0], ["sıcaktan soğuğa", TC.ivme, 0], ["geçer.", TC.ivme, 0], ["Çayın iç enerjisi", 0, 3], ["azalır, elininki", 0, 3], ["artar.", 0, 3]], 366, 110);
}
