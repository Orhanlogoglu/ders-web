// `springLaunch` (12. sınıf Enerji, Maarif: yaydan kinetik enerjiye; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "sikis", duration: 5 }, { name: "birak", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yr = 200, D = 170, dx = 60, ilk = f === "sikis"; duvar(ctx, 30, Yr - 70, Yr); toprak(ctx, 30, 350, Yr); const k = 0.18, s = ilk ? -dx * e(0.05, 0.7) : p < k ? -dx * Math.cos((p / k) * Math.PI / 2) : (p - k) * SURE.birak * 38, X = D + Math.min(s, 150); yay(ctx, 30, Math.min(X, D) - 22, Yr - 22, TC.surtunme, 7); blok(ctx, X, Yr, 44, TC.hiz, "½ kg"); kalem(ctx, [[D, Yr - 60], [D, Yr + 14]], TC.soluk, 1.8, { kesik: [5, 5] });
  if (!ilk && p > k) vOk(ctx, X - 20, Yr - 62, 52, TC.hiz, "4 m/s"); if (ilk) m(ctx, e(0.6, 0.8), "0,2 m", D - 30, Yr + 24, TC.konum, "center"); const E = ilk ? (s / dx) ** 2 : p < k ? (s / dx) ** 2 : 0; yigin(ctx, 40, 290, 250, 26, 4, [[4 * E, TC.surtunme], [ilk ? 0 : 4 * (1 - E), TC.hiz]]); m(ctx, 1, ilk || p < k * 0.6 ? "esneklik enerjisi" : "kinetik enerji", 40, 272, ilk || p < k * 0.6 ? TC.surtunme : TC.hiz, "left", 17); m(ctx, 1, ilk ? `${ond(4 * E, 1)} J` : "4 J", 300, 303, TC.cizgi);
  satir(ctx, e, ilk ? [["*k* = 200 N/m", 0, 0], ["0,2 m sıkıştır:", 0, 1], ["*E* = ½ · 200 · 0,2²", TC.surtunme, 3], ["= 4 J", TC.surtunme, 3.6]] : [["Sürtünme yok:", 0, 0], ["½·*k*·*x*² = ½·*m*·*v*²", YESIL, 1.5], ["4 = ½ · 0,5 · *v*²", TC.hiz, 3], ["*v* = 4 m/s", TC.hiz, 4]], 366, 116);
}
