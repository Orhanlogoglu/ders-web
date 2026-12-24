// `mercuryWater` (9. sınıf Açık Hava Basıncı: cıva yerine su; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "civa", duration: 7 }, { name: "su", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 320, W = f === "su", k = W ? 22 : 230, c0 = W ? 0 : 60; kalem(ctx, [[24, Y], [350, Y]], TC.cizgi, 3); dolu(ctx, [[70 + c0, Y], [92 + c0, Y], [92 + c0, Y - 0.76 * k], [70 + c0, Y - 0.76 * k]], TC.soluk, 0.9); kalem(ctx, [[70 + c0, Y], [70 + c0, Y - k], [92 + c0, Y - k], [92 + c0, Y]], TC.cizgi, 2.4); m(ctx, 1, "cıva: 0,76 m", W ? 81 : 164, W ? Y - 40 : Y - 120, TC.soluk, W ? "center" : "left", W ? 15 : 17); if (W) { const q = 10.3 * k * e(0.05, 0.6); dolu(ctx, [[190, Y], [212, Y], [212, Y - q], [190, Y - q]], SU, 0.5); kalem(ctx, [[190, Y], [190, Y - 11 * k], [212, Y - 11 * k], [212, Y]], TC.cizgi, 2.4); m(ctx, e(0.55, 0.65), "su: 10,3 m", 222, 100, SU, "left", 16); for (const [i, c] of [0, 1, 2].entries()) kutucuk(ctx, 262, Y - 66 * (c + 1), 74, 66, TC.konum, 0.08 + 0.02 * i, 2); m(ctx, 1, "3 katlı bina", 299, Y + 20, TC.konum, "center", 15); } else for (let i = 0; i < 2; i++) for (const x of [60 + 32 * i, 180 + 32 * i]) ok(ctx, x, Y - 52, x, Y - 4, TC.kuvvet, 4); satir(ctx, e, W ? [["Su 13,6 kat daha az", 0, 0], ["yoğun: sütun", 0, 0], ["13,6 kat uzun.", TC.konum, 0], ["0,76 m · 13,6", SU, 3], ["≈ 10,3 m", SU, 3], ["Bu yüzden cıva!", TC.konum, 5]] : [["*P*₀ = *h*·*d*·*g*", TC.konum, 0], ["0,76 · 13 600 · 9,8", 0, 1.6], ["≈ 101 300 Pa", TC.kuvvet, 3.2], ["1 atm = 76 cmHg", 0, 4.6], ["= 760 mmHg", 0, 4.6]], 376, 110);
}
