// `blockStack` (9. sınıf Basınç: özdeş bloklar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "yatik", duration: 7 }, { name: "dik", duration: 7 }, { name: "ust", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const kt = (x, y, w, hh, t) => { kutucuk(ctx, x, y - hh, w, hh, TC.hiz, 0.35, 3); m(ctx, 1, t, x + w / 2, y - hh / 2, TC.cizgi, "center", 16); }, Y = 290; kalem(ctx, [[24, Y], [350, Y]], TC.cizgi, 3); if (f === "yatik") kt(115, Y, 140, 70, "20 N"); else if (f === "dik") { const q = e(0.05, 0.3); kt(115 + 35 * q, Y, 140 - 70 * q, 70 + 70 * q, "20 N"); } else { const q = e(0.05, 0.35); kt(115, Y, 140, 70, "20 N"); kt(115, Y - 70 - 60 * (1 - q), 140, 70, "20 N"); } for (let i = 0; i < (f === "dik" ? 4 : 7); i++) { const x = (f === "dik" ? 158 : 125) + (f === "dik" ? 18 : 20) * i; ok(ctx, x, Y + 6, x, Y + 6 + (f === "yatik" ? 22 : 44), TC.kuvvet, 3); } satir(ctx, e, { yatik: [["Taban 0,02 m²", 0, 0], ["20 N / 0,02 m²", TC.konum, 2], ["= 1000 Pa", TC.konum, 2]], dik: [["Dik çevir:", 0, 0], ["ağırlık aynı, taban", 0, 0], ["yarıya indi (0,01 m²).", 0, 0], ["20 / 0,01", TC.konum, 3], ["= 2000 Pa", TC.konum, 3]], ust: [["Üst üste koy:", 0, 0], ["taban aynı, ağırlık", 0, 0], ["2 kat (40 N).", 0, 0], ["40 / 0,02", TC.konum, 3], ["= 2000 Pa", TC.konum, 3]] }[f], 366, 120);
}
