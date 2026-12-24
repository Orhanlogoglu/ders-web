// `springToss` (12. sınıf Enerji, Maarif: yayla yukarı fırlatma; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "firla", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yt = 330, k = 0.22, H = 210, C = Yt - 40; toprak(ctx, 40, 300, Yt); const q = Math.max(0, Math.min((p - k) / 0.42, 1)), hh = p < k ? 0 : H * q * (2 - q); const ty = C - 12 - hh, ust = p < k ? C : C - Math.min(hh, 34); yayD(ctx, 120, ust, Yt, { n: 5, g: 18 }); kalem(ctx, [[98, ust], [142, ust]], TC.cizgi, 4); if (p > k) kalem(ctx, [[120, C - 14], [120, ty]], alfaRenk(TC.konum, 0.4), 2, { kesik: [4, 6] }); top(ctx, 120, ty, 13, TC.konum);
  const E = hh / H; m(ctx, 1, "0,2 kg", 98, ty, TC.konum, "right", 16); if (q >= 1) { olcuDusey(ctx, 200, C - 12, C - 12 - H, TC.cizgi); m(ctx, 1, "*h* = 2 m", 212, C - 12 - H / 2, TC.cizgi); } const B = [["esneklik", p < k ? 1 : Math.max(0, 1 - hh / 30), TC.surtunme], ["kinetik", p < k ? 0 : Math.max(0, Math.min(hh / 30, 1) - E), TC.hiz], ["potansiyel", E, TC.konum]]; B.forEach(([ad, v, c], i) => { yazi(ctx, ad, 350, 248 + 34 * i, { boyut: 16, renk: c, ag: 700 }); if (v > 0.01) kutucuk(ctx, 446, 238 + 34 * i, 110 * v, 18, c, 0.5, 1.8); });
  satir(ctx, e, [["Yayda 4 J var.", TC.surtunme, 0], ["En üstte hepsi", 0, 3.5], ["çekim potansiyeli:", 0, 3.5], ["4 = 0,2 · 10 · *h*", TC.konum, 4.5], ["*h* = 2 m", TC.konum, 5]], 350, 72);
}
