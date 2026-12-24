// `iceMelt` (9. sınıf Kaldırma Kuvveti: yüzen buz; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "oran", duration: 8 }, { name: "erime", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const E1 = f === "erime", q = E1 ? sinirla(p / 0.8) : 0, Y = 150, s = 110 * Math.cbrt(Math.max(1 - q, 0.0001)); kap(ctx, 80, 330, 210, 220, 330 - Y); if (s > 14) { const y = Y - 0.1 * s; kutucuk(ctx, 185 - s / 2, y, s, s, TC.cizgi, 0.45, 3); if (!E1) { olcuDusey(ctx, 262, Y, y + s, TC.konum); m(ctx, e(0.3, 0.4), "9/10", 300, Y + 50, TC.konum, "left", 16); m(ctx, e(0.3, 0.4), "1/10", 300, Y - 14, TC.kuvvet, "left", 16); } } kalem(ctx, [[60, Y], [80, Y]], TC.konum, 4); m(ctx, 1, "çizgi", 52, Y, TC.konum, "right", 14); satir(ctx, e, E1 ? [["Buz eriyince su", 0, 0], ["taşar mı? Hayır!", TC.konum, 0], ["Eriyen buz, batan", TUZ, 3], ["bölümünün yerini", TUZ, 3], ["tam doldurur.", TUZ, 3], ["Düzey değişmez.", TC.konum, 5.4]] : [["Buz: 0,9 g/cm³", 0, 0], ["Su: 1 g/cm³", SU, 1], ["Batan oran", TC.konum, 2.6], ["= 0,9 / 1 = 9/10", TC.konum, 2.6], ["Buzdağının da büyük", 0, 4.6], ["bölümü su altında.", 0, 4.6]], 366, 120);
}
