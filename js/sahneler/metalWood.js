// `metalWood` (9. sınıf Isı İletim Hızı: metal neden soğuk gelir; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "olc", duration: 7 }, { name: "dokun", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dokun"; [["metal", 30, TC.soluk, 1], ["tahta", 200, TC.ivme, 0.22]].forEach(([ad, x, c, h1]) => { kutucuk(ctx, x, 220, 140, 80, c, 0.45, 3); m(ctx, 1, ad, x + 70, 324, c, "center", 18); if (!D) { termo(ctx, x + 58, 262, 22 * 1, { min: 0, max: 50, boy: 130, renk: TC.konum, yaz: "" }); m(ctx, 1, "22 °C", x + 80, 170, TC.konum, "left", 18); } else { kalem(ctx, [[x + 30, 128], [x + 30, 208], [x + 46, 216], [x + 60, 208], [x + 60, 128]], TC.konum, 5); kalem(ctx, [[x + 60, 172], [x + 88, 172]], TC.konum, 5); const L = 72 * h1 * e(0.05, 0.4); isiOk(ctx, x + 45, 214, x + 45, 216 + L, TC.kuvvet, p * 6, h1 > 0.5 ? 6 : 3, h1 > 0.5 ? 6 : 3); if (h1 > 0.5) for (const d of [-1, 1]) isiOk(ctx, x + 45, 232, x + 45 + d * 40 * e(0.1, 0.5), 262, TC.kuvvet, p * 6, 4); m(ctx, 1, h1 > 0.5 ? "parmak üşür" : "parmak ılık", x + 70, 106, h1 > 0.5 ? TC.hiz : TC.konum, "center", 16); } }); satir(ctx, e, D ? [["Parmağın 33 °C: ısı", 0, 0], ["parmaktan geçer.", 0, 0], ["Metal ısıyı hızla", TC.kuvvet, 3], ["çeker: soğuk gelir.", TC.kuvvet, 3], ["Tahta yavaş çeker:", TC.konum, 5], ["ılık gelir.", TC.konum, 5]] : [["Aynı odada bekleyen", 0, 0], ["metal ile tahta:", 0, 0], ["ısıl dengede,", TC.konum, 2], ["ikisi de 22 °C.", TC.konum, 2]], 366, 115);
}
