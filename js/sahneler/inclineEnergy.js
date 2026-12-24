// `inclineEnergy` (12. sınıf Enerji, Maarif: eğik düzlemde enerji korunumu; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { yigin } from "./_enerjiMavi.js";
export const fazlar = [{ name: "puruzsuz", duration: 8 }, { name: "puruzlu", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = f === "puruzlu", A = [50, 90], B = [290, 270], z = e(0.05, 0.6) ** 1.5, P = [A[0] + (B[0] - A[0]) * z, A[1] + (B[1] - A[1]) * z]; kalem(ctx, [A, B, [50, 270], A], R ? TC.ivme : TC.cizgi, 3.4); kalem(ctx, [B, [350, 270]], TC.cizgi, 3); if (R) for (let q = 0.06; q < 1; q += 0.08) kalem(ctx, [[A[0] + 240 * q, A[1] + 180 * q], [A[0] + 240 * q - 9, A[1] + 180 * q + 9]], TC.ivme, 2); kure(ctx, P[0] + 9, P[1] - 14, 0.1, TC.hiz, 0); const a = Math.atan2(180, 240), K = [[-18, 0], [18, 0], [18, 30], [-18, 30]].map(([u, v]) => [P[0] + u * Math.cos(a) + v * Math.sin(a), P[1] + u * Math.sin(a) - v * Math.cos(a)]); dolu(ctx, K, TC.hiz, 0.4); kalem(ctx, [...K, K[0]], TC.hiz, 2.6); m(ctx, 1, "5 m", 28, 182, TC.cizgi, "center", 17); m(ctx, 1, "2 kg", 108, 74, TC.hiz, "left", 17);
  yigin(ctx, 40, 330, 290, 28, 100, [[100 * (1 - z), TC.konum], [(R ? 64 : 100) * z, TC.hiz], [R ? 36 * z : 0, TC.ivme]]); m(ctx, 1, "potansiyel", 40, 312, TC.konum, "left", 16); m(ctx, 1, "kinetik", 170, 312, TC.hiz, "center", 16); if (R) m(ctx, 1, "ısı", 330, 312, TC.ivme, "right", 16);
  satir(ctx, e, R ? [["Pürüzlü yüzey:", TC.ivme, 0], ["sürtünme 36 J'ü", TC.ivme, 1], ["ısıya dönüştürür.", TC.ivme, 1], ["100 = 64 + 36", 0, 3.5], ["*v* = 8 m/s", TC.hiz, 4.6], ["Toplam yine 100 J!", YESIL, 5.4]] : [["Sürtünme yok:", 0, 0], ["2 · 10 · 5 = 100 J", TC.konum, 1], ["100 = ½ · 2 · *v*²", TC.hiz, 3.5], ["*v* = 10 m/s", TC.hiz, 4.6]], 366, 100);
}
