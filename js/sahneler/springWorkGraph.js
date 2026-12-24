// `springWorkGraph` (12. sınıf Enerji, Maarif: yayda depolanan enerji grafikten; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
const blok = (ctx, x, y, b, renk, ad) => { kutucuk(ctx, x - b / 2, y - b, b, b, renk, 0.4, 2.6); if (ad) yazi(ctx, ad, x, y - b / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "ger", duration: 8 }, { name: "alan", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = f === "ger" ? e(0.05, 0.7) : 1, G = grafik(ctx, { x: 66, y: 60, w: 250, h: 170 }, { x: [0, 0.24], y: [0, 50], xs: [0.1, 0.2], ys: [20, 40], xAd: "*x* (m)", yAd: "*F* (N)", renk: TC.cizgi, boyut: 15 }); if (z > 0.02) dolu(ctx, [[G.X(0), G.Y(0)], [G.X(0.2 * z), G.Y(40 * z)], [G.X(0.2 * z), G.Y(0)]], TC.konum, 0.38); G.cizgi([[0, 0], [0.2 * z, 40 * z]], TC.kuvvet, 4.5); if (z >= 1) m(ctx, 1, "4 J", G.X(0.14), G.Y(12), TC.konum, "center", 21);
  const Yr = 330, X = 150 + 90 * z; duvar(ctx, 34, Yr - 50, Yr); toprak(ctx, 34, 345, Yr); yay(ctx, 34, X - 18, Yr - 18, TC.surtunme, 8); blok(ctx, X, Yr, 36, TC.hiz); ok(ctx, X + 20, Yr - 18, X + 24 + 54 * z, Yr - 18, TC.kuvvet, 4.5);
  satir(ctx, e, f === "ger" ? [["Yay gerildikçe", 0, 0], ["gereken kuvvet artar.", TC.kuvvet, 0], ["Yapılan iş grafiğin", TC.konum, 3], ["altındaki alandır.", TC.konum, 3]] : [["Üçgenin alanı:", TC.konum, 0], ["½ · 0,2 · 40 = 4 J", TC.konum, 1], ["*F* = *k*·*x* yazılırsa", 0, 2.6], ["*E* = ½·*k*·*x*²", YESIL, 3.6], ["½ · 200 · 0,2² = 4 J", YESIL, 4.6]], 350, 96);
}
