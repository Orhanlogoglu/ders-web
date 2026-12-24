// `springRamp` (12. sınıf Enerji, Maarif: yaydan rampaya; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "duz", duration: 9 }, { name: "puruzlu", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = f === "puruzlu", Yr = 270, H = R ? 90 : 120, k = 0.15, pathL = 150, s = p < k ? 0 : Math.min((p - k) / 0.55, 1); duvar(ctx, 26, Yr - 50, Yr); kalem(ctx, [[26, Yr], [220, Yr], [352, Yr - 150]], TC.cizgi, 3.4); if (R) { kalem(ctx, [[140, Yr], [200, Yr]], TC.ivme, 6); m(ctx, 1, "1 m, 2 N", 170, Yr + 22, TC.ivme, "center", 16); } const u = s * (1.6 - 0.6 * s), D = 90 + (130 + H * 1.327) * u, up = Math.max(0, D - 220), a = Math.atan2(150, 132), c = up > 0 ? [220 + up * Math.cos(a), Yr - up * Math.sin(a)] : [D, Yr], on = Math.min(D, 110); yay(ctx, 26, on - 16, Yr - 16, TC.surtunme, 6); kure(ctx, c[0] - (up > 0 ? 10 : 0), c[1] - 15, 14, TC.hiz, 0.5); const hh = up * Math.sin(a) / 60;
  if (s >= 1) { kalem(ctx, [[c[0] + 12, c[1]], [c[0] + 12, Yr]], TC.konum, 2, { kesik: [5, 5] }); m(ctx, 1, R ? "1,5 m" : "2 m", c[0] + 12, Yr + 22, TC.konum, "center", 18); } const pot = Math.min(4 * hh, R ? 6 : 8), isi = R ? 2 * Math.max(0, Math.min((D - 140) / 60, 1)) : 0, es = Math.max(0, 8 * (1 - Math.max(0, D - 90) / 20)); yigin(ctx, 40, 340, 260, 26, 8, [[es, TC.surtunme], [Math.max(0, 8 - es - isi - pot), TC.hiz], [pot, TC.konum], [isi, TC.ivme]]); m(ctx, 1, "8 J", 310, 353, TC.cizgi);
  satir(ctx, e, R ? [["Arada pürüzlü 1 m:", TC.ivme, 0], ["ısı = 2 · 1 = 2 J", TC.ivme, 1], ["8 − 2 = 6 J kalır.", 0, 3], ["6 = 4·*h*", TC.konum, 4.4], ["*h* = 1,5 m", TC.konum, 5]] : [["Yay: 400 N/m, 0,2 m", TC.surtunme, 0], ["½ · 400 · 0,04 = 8 J", TC.surtunme, 1], ["Top 0,4 kg:", 0, 3], ["8 = 0,4 · 10 · *h*", TC.konum, 4], ["*h* = 2 m", TC.konum, 4.8]], 392, 96);
}
