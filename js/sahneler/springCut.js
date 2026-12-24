// `springCut` (12. sınıf Enerji, Maarif: kesilen yayın sabiti; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "butun", duration: 6 }, { name: "yarim", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.45), y0 = 70, B = (x, L0, u, ad, c) => { const Yb = y0 + L0 + u; tavan(ctx, x - 40, x + 40, y0); yayD(ctx, x, y0, Yb, { n: L0 > 80 ? 10 : 5, g: 14, renk: c }); kutucuk(ctx, x - 20, Yb + 4, 40, 34, TC.konum, 0.4, 2.4); yazi(ctx, "6 N", x, Yb + 21, { hiza: "center", boyut: 16, ag: 700 }); kalem(ctx, [[x - 40, y0 + L0], [x + 40, y0 + L0]], TC.soluk, 1.8, { kesik: [5, 5] }); m(ctx, 1, ad, x + 44, Yb - u / 2, c, "left", 18); };
  B(90, 110, 80 * (f === "butun" ? z : 1), f === "butun" && z < 0.9 ? "" : "6 cm", TC.hiz); if (f === "yarim") B(240, 55, 40 * z, z < 0.9 ? "" : "3 cm", YESIL);
  satir(ctx, e, f === "butun" ? [["Bütün yay:", TC.hiz, 0], ["*k* = 6 / 0,06", TC.hiz, 3.5], ["= 100 N/m", TC.hiz, 4]] : [["Yarısı kesilince", 0, 0], ["halka sayısı yarıya iner,", 0, 0.5], ["uzama da yarıya iner.", 0, 0.5], ["*k* = 6 / 0,03", YESIL, 3.5], ["= 200 N/m", YESIL, 4], ["Kısa yay daha sert!", TC.konum, 5]], 346, 116);
}
