// `frictionWork` (12. sınıf Enerji, Maarif: sürtünme kuvvetinin yaptığı iş; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
import { yigin } from "./_enerjiMavi.js";
const blok = (ctx, x, y, b, renk, ad) => { kutucuk(ctx, x - b / 2, y - b, b, b, renk, 0.4, 2.6); if (ad) yazi(ctx, ad, x, y - b / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "kay", duration: 9 }, { name: "isi", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yr = 190, q = f === "kay" ? Math.min(p / 0.85, 1) : 1, s = q * (2 - q), X = 50 + 250 * s; toprak(ctx, 14, 350, Yr); blok(ctx, X, Yr, 48, TC.hiz, "2 kg"); if (q < 0.97) { vOk(ctx, X - 20, Yr - 66, 60 * (1 - q) + 6, TC.hiz, `${ond(6 * (1 - q), 1)} m/s`); ok(ctx, X - 24, Yr - 6, X - 66, Yr - 6, TC.kuvvet, 5); m(ctx, 1, "4 N", X - 50, Yr - 26, TC.kuvvet, "center", 17); } olcuYatay(ctx, Yr + 28, 50, Math.max(X, 56), TC.cizgi); m(ctx, 1, `*d* = ${ond(9 * s, 1)} m`, 50 + 125 * s + 20, Yr + 48, TC.cizgi, "center");
  yigin(ctx, 40, 300, 270, 28, 36, [[36 * (1 - s), TC.hiz], [36 * s, TC.ivme]]); m(ctx, 1, "kinetik", 40, 282, TC.hiz, "left", 17); m(ctx, 1, "ısı", 310, 282, TC.ivme, "right", 17); m(ctx, 1, `${ond(36 * (1 - s))} J + ${ond(36 * s)} J`, 175, 350, TC.cizgi, "center");
  satir(ctx, e, f === "kay" ? [["*k* = 0,2; *N* = 20 N", 0, 0], ["*f* = 0,2 · 20 = 4 N", TC.kuvvet, 1], ["Kuvvet harekete ters:", 0, 3], ["işi negatiftir.", TC.kuvvet, 3]] : [["*W* = −*f*·*d*", TC.kuvvet, 0], ["= −4 · 9 = −36 J", TC.kuvvet, 1], ["Kinetik enerji", TC.hiz, 2.5], ["36 J azaldı.", TC.hiz, 2.5], ["Yüzeyler ısındı.", TC.ivme, 4]], 372, 96);
}
