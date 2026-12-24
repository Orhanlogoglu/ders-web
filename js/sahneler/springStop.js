// `springStop` (12. sınıf Enerji, Maarif: cismin yayla durdurulması; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "carp", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yr = 200, N = 210, k = 0.35, dur = Math.PI / 2, z = Math.max(0, Math.min((p - k) / 0.3, 1)), X = p < k ? 60 + (N - 60) * p / k : N + 78 * Math.sin(z * dur); toprak(ctx, 20, 360, Yr); duvar(ctx, 356, Yr - 70, Yr, 1); yay(ctx, Math.max(X, N) + 24, 356, Yr - 22, TC.surtunme, 7); blok(ctx, X, Yr, 46, TC.hiz, "2 kg"); if (z < 0.98) vOk(ctx, X - 22, Yr - 64, Math.max(6, 50 * Math.cos(z * dur)), TC.hiz, p < k ? "3 m/s" : ""); else { olcuYatay(ctx, Yr + 26, N + 24, X + 24, TC.konum); m(ctx, 1, "0,3 m", (N + X) / 2 + 24, Yr + 46, TC.konum, "center"); }
  yigin(ctx, 40, 300, 250, 26, 9, [[9 * Math.cos(z * dur) ** 2, TC.hiz], [9 * Math.sin(z * dur) ** 2, TC.surtunme]]); m(ctx, 1, "kinetik", 40, 282, TC.hiz, "left", 17); m(ctx, 1, "esneklik", 290, 282, TC.surtunme, "right", 17); m(ctx, 1, "9 J", 300, 313, TC.cizgi);
  satir(ctx, e, [["*k* = 200 N/m", TC.surtunme, 0], ["½ · 2 · 3² = 9 J", TC.hiz, 1], ["En çok sıkışınca", 0, 4], ["cisim bir an durur:", 0, 4], ["9 = ½ · 200 · *x*²", TC.surtunme, 5], ["*x* = 0,3 m", TC.surtunme, 5.4]], 380, 96);
}
