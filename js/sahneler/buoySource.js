// `buoySource` (9. sınıf Kaldırma Kuvveti: nereden gelir; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "yan", duration: 7 }, { name: "altust", duration: 8 }, { name: "fark", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y0 = 84, k = 9.6; kap(ctx, 50, 330, 270, 262, 330 - Y0); const y1 = Y0 + 10 * k, y2 = Y0 + 20 * k; kutucuk(ctx, 137, y1, 96, y2 - y1, TC.ivme, 0.55, 3); if (f === "yan") for (const i of [0, 1, 2, 3]) { const y = y1 + 12 + 24 * i, L = (y - Y0) * 0.32 * e(0.1, 0.35); bas(ctx, 134, y, 1, 0, L, TC.soluk, 4); bas(ctx, 236, y, -1, 0, L, TC.soluk, 4); } else { const g = f === "fark" ? 1 : e(0.05, 0.3), h2 = f === "fark" ? 1 : e(0.4, 0.65); for (const x of [161, 185, 209]) { bas(ctx, x, y1 - 3, 0, 1, 34 * g, TC.kuvvet, 4.6); bas(ctx, x, y2 + 3, 0, -1, 58 * h2, TUZ, 4.6); } olcuDusey(ctx, 82, Y0, y1, TC.konum); m(ctx, 1, "10 cm", 92, y1 - 60, TC.konum, "left", 14); olcuDusey(ctx, 292, Y0, y2, TC.konum); m(ctx, 1, "20 cm", 284, y1 - 30, TC.konum, "right", 14); if (f === "fark") { ok(ctx, 185, y2 - 12, 185, y1 + 12, TC.konum, 9); m(ctx, 1, "*F*ₖ", 200, (y1 + y2) / 2, TC.konum, "left", 20); } } satir(ctx, e, { yan: [["Yan yüzlerdeki", 0, 0], ["kuvvetler eşit ve", 0, 0], ["zıt yönlü:", 0, 0], ["birbirini dengeler.", TC.konum, 3]], altust: [["Üst yüz 10 cm'de:", TC.kuvvet, 0], ["10 N aşağı", TC.kuvvet, 0], ["Alt yüz 20 cm'de:", TUZ, 3.6], ["20 N yukarı", TUZ, 3.6], ["Taban: 100 cm²", TC.soluk, 5]], fark: [["Kaldırma kuvveti bu", 0, 0], ["farktır:", 0, 0], ["*F*ₖ = 20 − 10", TC.konum, 2], ["= 10 N", TC.konum, 2], ["*V*·*d*·*g* de 10 N", TUZ, 4.4], ["verir: 1000 cm³ su", TUZ, 4.4]] }[f], 366, 120);
}
