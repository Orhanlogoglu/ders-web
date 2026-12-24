// `glowColor` (9. sınıf Isı Aktarım Yolları: ışıma ve sıcaklık; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "demir", duration: 9 }, { name: "insan", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "demir") { const T = 20 + 1280 * e(0.05, 0.9), R = T < 500 ? "#8FA3BF" : T < 750 ? "#D9483B" : T < 950 ? "#FF7A4D" : T < 1150 ? "#FFB45E" : "#FFE9A8"; dolu(ctx, [[50, 180], [320, 180], [320, 222], [50, 222]], R, 0.95); kalem(ctx, [[50, 180], [320, 180], [320, 222], [50, 222], [50, 180]], TC.cizgi, 3); const n = Math.round(1 + 7 * T / 1300); for (let i = 0; i < n; i++) { const x = 70 + 33 * i; isiOk(ctx, x, 170, x, 118, R, p * 6); isiOk(ctx, x, 232, x, 284, R, p * 6); } m(ctx, 1, `demir ${ond(Math.round(T / 50) * 50, 0)} °C`, 185, 324, R, "center", 20); } else { insan(ctx, 110, 310, { renk: TC.kuvvet, s: 3 }); for (const y of [150, 200, 250]) isiOk(ctx, 160, y, 160 + 90 * e(0.05, 0.4), y, TC.kuvvet, p * 6, 3.4); kutucuk(ctx, 266, 150, 74, 104, TC.cizgi, 0.15, 3); insan(ctx, 303, 246, { renk: renkT(90), s: 1.2 }); m(ctx, 1, "termal kamera", 303, 276, TC.cizgi, "center", 15); } satir(ctx, e, f === "demir" ? [["Her cisim ışıma yapar.", 0, 0], ["Sıcaklık arttıkça", TC.ivme, 2], ["ışıma artar, rengi", TC.ivme, 2], ["kırmızıdan sarı", TC.ivme, 2], ["beyaza döner.", TC.ivme, 2]] : [["Biz de ışırız: gözle", 0, 0], ["görülmeyen kızılötesi.", TC.kuvvet, 0], ["Termal kamera bu", TC.konum, 3], ["ışımayı ölçer, renge", TC.konum, 3], ["çevirir.", TC.konum, 3]], 362, 120);
}
