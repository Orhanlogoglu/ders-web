// `layeredLiquids` (9. sınıf Sıvılarda Basınç: karışmayan sıvılar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "kat", duration: 8 }, { name: "u", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kat") { const Y = 310; dolu(ctx, [[90, Y], [270, Y], [270, Y - 130], [90, Y - 130]], SU, 0.35); dolu(ctx, [[90, Y - 130], [270, Y - 130], [270, Y - 195], [90, Y - 195]], YAG, 0.4); kap(ctx, 90, Y, 180, 220, 0); m(ctx, 1, "yağ: 10 cm", 180, Y - 162, YAG, "center"); m(ctx, 1, "su: 20 cm", 180, Y - 66, SU, "center"); const q = e(0.4, 0.6); for (const x of [120, 160, 200, 240]) ok(ctx, x, Y + 6, x, Y + 6 + 34 * q, TC.kuvvet, 3.4); } else { const Y = 310, k = 13, su = 8 * k * e(0.1, 0.5), yy = 240; dolu(ctx, [[100, yy], [150, yy], [150, Y - 40], [220, Y - 40], [220, yy - su], [270, yy - su], [270, Y], [100, Y]], SU, 0.35); dolu(ctx, [[100, yy], [150, yy], [150, yy - su * 1.25], [100, yy - su * 1.25]], YAG, 0.45); kalem(ctx, [[100, 86], [100, Y], [270, Y], [270, 86]], TC.cizgi, 3); kalem(ctx, [[150, 86], [150, Y - 40], [220, Y - 40], [220, 86]], TC.cizgi, 3); kalem(ctx, [[80, yy], [300, yy]], TC.konum, 2, { kesik: [7, 6] }); if (p > 0.5) { olcuDusey(ctx, 84, yy - su * 1.25, yy, YAG); m(ctx, 1, "10 cm", 74, yy - 64, YAG, "right", 15); olcuDusey(ctx, 288, yy - su, yy, SU); m(ctx, 1, "8 cm", 296, yy - 52, SU, "left", 15); } } satir(ctx, e, f === "kat" ? [["Basınçlar toplanır.", TC.konum, 0], ["Yağ: 0,1 · 800 · 10", YAG, 1.6], ["= 800 Pa", YAG, 1.6], ["Su: 0,2 · 1000 · 10", SU, 3.2], ["= 2000 Pa", SU, 3.2], ["Tabanda: 2800 Pa", TC.kuvvet, 5]] : [["Kesikli çizgide iki", 0, 0], ["kolda basınç eşit:", 0, 0], ["*h*₁·*d*₁ = *h*₂·*d*₂", TC.konum, 2.4], ["10 · 0,8 = 8 · 1", TC.konum, 3.6], ["Yoğunluğu az olan", YAG, 5], ["daha yüksekte.", YAG, 5]], 366, 100);
}
