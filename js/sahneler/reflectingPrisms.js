// `reflectingPrisms` (11. sınıf Optik; web'e özel, 2026-12-24): 45°'lik cam prizmalar (c = 42°), periskop, ters iki prizma (n = √2).
import { TC, saydam, evre } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, goz } from "./_optik.js";
import { cam, eskenar, eskenarYol } from "./_prizma.js";
export const fazlar = [{ name: "doksan", duration: 6 }, { name: "yuzseksen", duration: 6 }, { name: "periskop", duration: 7 }, { name: "ters", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), g = e(0, 0.65); arka(ctx, w, h, kare, ortam); const sag = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 345, y, { renk, ag: 700 }));
  if (f === "doksan") { cam(ctx, [[100, 90], [100, 270], [280, 270]]); isin(ctx, [[24, 180], [190, 180], [190, 345]], g); etik(ctx, "45°", 118, 138); sag(1, "Yüzeye dik girer,", 90); sag(1, "kırılmaz", 118); sag(e(0.3, 0.45), "Eğik yüzeye 45° gelir", 168, TC.konum); sag(e(0.3, 0.45), "45° > 42°: tam yansıma", 196, TC.hiz); sag(e(0.65, 0.8), "Işık 90° döner", 246, TC.ivme); }
  if (f === "yuzseksen") { cam(ctx, [[110, 80], [220, 190], [110, 300]]); isin(ctx, [[24, 130], [160, 130], [160, 250], [24, 250]], g); sag(1, "Uzun yüzden girer", 90); sag(e(0.35, 0.5), "İki kez tam yansır", 140, TC.hiz); sag(e(0.65, 0.8), "180° döner, geri gelir", 190, TC.ivme); sag(e(0.75, 0.9), "Bisiklet reflektörü de", 240); sag(e(0.75, 0.9), "ışığı geri yollar", 268); }
  if (f === "periskop") { cam(ctx, [[110, 70], [110, 140], [180, 140]]); cam(ctx, [[110, 250], [180, 250], [180, 320]]); isin(ctx, [[24, 105], [145, 105], [145, 285], [262, 285]], g); goz(ctx, 282, 285, -1, 1.2); sag(1, "Prizmalı periskop", 90); sag(e(0.3, 0.45), "İki dik prizma, iki kez", 140, TC.hiz); sag(e(0.3, 0.45), "90° dönüş", 168, TC.hiz); sag(e(0.65, 0.8), "Çıkan ışın paraleldir", 218, TC.ivme); sag(e(0.8, 0.92), "Dürbünlerde de bu", 268); sag(e(0.8, 0.92), "prizmalar kullanılır", 296); }
  if (f === "ters") { const E = eskenar([98, 110], 120), Y = eskenarYol(E, Math.SQRT2, 45, 1, 52, 40), C = Y.C, T = (q) => [2 * C[0] - q[0], 2 * C[1] - q[1]]; cam(ctx, E.nk); cam(ctx, E.nk.map(T)); isin(ctx, [Y.A, Y.P, Y.Q, T(Y.Q), T(Y.P), T(Y.A)], g); sag(1, "Ters iki özdeş prizma", 90); sag(e(0.25, 0.4), "Birincisi saptırır", 140, TC.konum); sag(e(0.5, 0.65), "İkincisi geri alır", 190, TC.hiz); sag(e(0.7, 0.85), "Işın paralel çıkar", 240, TC.ivme); }
}
