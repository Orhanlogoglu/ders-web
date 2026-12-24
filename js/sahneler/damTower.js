// `damTower` (9. sınıf Sıvılarda Basınç: baraj ve su kulesi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "baraj", duration: 8 }, { name: "kule", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "baraj") { const Y = 310; dolu(ctx, [[24, 120], [190, 120], [190, Y], [24, Y]], SU, 0.35); kalem(ctx, [[24, 120], [190, 120]], SU, 2.6); const P = [[190, 96], [216, 96], [320, Y], [190, Y]]; dolu(ctx, P, TC.soluk, 0.45); kalem(ctx, [...P, P[0]], TC.cizgi, 3); kalem(ctx, [[24, Y], [350, Y]], TC.ivme, 4); for (let i = 0; i < 5; i++) { const y = 146 + 36 * i; bas(ctx, 188, y, 1, 0, (16 + 0.62 * (y - 120)) * e(0.1 + 0.08 * i, 0.25 + 0.08 * i), TC.kuvvet, 4); } } else { const Y = 320; kalem(ctx, [[24, Y], [350, Y]], TC.ivme, 4); for (const x of [70, 120]) kalem(ctx, [[x, Y], [x, 160]], TC.cizgi, 4); kap(ctx, 50, 160, 90, 70, 54); kalem(ctx, [[95, 160], [95, Y + 14], [300, Y + 14], [300, 280]], SU, 5); const P = [[250, Y], [250, 230], [290, 200], [330, 230], [330, Y]]; kalem(ctx, P, TC.konum, 3); const q = (p * 3) % 1; for (let i = 0; i < 4; i++) { const u = (q + i) / 4; disk(ctx, 300 - 16 * u, 280 + 34 * u * u, 3.4, SU); } olcuDusey(ctx, 180, 106, 280, TC.konum); m(ctx, 1, "*h*", 192, 196, TC.konum); } satir(ctx, e, f === "baraj" ? [["Derinde basınç büyük:", TC.kuvvet, 0], ["oklar aşağıda uzun.", 0, 0], ["Bu yüzden baraj", TC.konum, 4], ["duvarı altta daha", TC.konum, 4], ["kalın yapılır.", TC.konum, 4]] : [["Su kulesi yüksekte:", 0, 0], ["*h* büyüdükçe", TC.konum, 2], ["musluktaki basınç", TC.konum, 2], ["artar.", TC.konum, 2], ["Pompasız akar.", SU, 4.6]], 366, 120);
}
