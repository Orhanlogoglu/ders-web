// `pathDependence` (12. sınıf Enerji, Maarif: sürtünmenin işi yola bağlıdır; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "yol", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = [60, 290], C = [60 + 4 * 56, 290], B = [C[0], 290 - 3 * 56], z = e(0.03, 0.4), q = e(0.45, 0.85); kalem(ctx, [A, C, B], TC.kuvvet, 2.4, { kesik: [6, 6] }); kalem(ctx, [A, B], TC.hiz, 2.4, { kesik: [6, 6] }); kalem(ctx, [A, [A[0] + (B[0] - A[0]) * z, A[1] + (B[1] - A[1]) * z]], TC.hiz, 5); const L = 7 * q; if (L > 0.02) kalem(ctx, [A, [A[0] + 56 * Math.min(L, 4), 290], ...(L > 4 ? [[C[0], 290 - 56 * (L - 4)]] : [])], TC.kuvvet, 5); const T = q > 0 ? (L > 4 ? [C[0], 290 - 56 * (L - 4)] : [A[0] + 56 * L, 290]) : [A[0] + (B[0] - A[0]) * z, A[1] + (B[1] - A[1]) * z]; kutucuk(ctx, T[0] - 13, T[1] - 13, 26, 26, TC.konum, 0.6, 2.4); m(ctx, 1, "K", 38, 296); m(ctx, 1, "L", B[0] + 20, B[1] - 6); m(ctx, 1, "5 m", 140, 188, TC.hiz, "center"); m(ctx, 1, "4 m", 172, 314, TC.kuvvet, "center"); m(ctx, 1, "3 m", 318, 208, TC.kuvvet, "center"); m(ctx, 1, "yatay zemin, üstten bakış", 60, 60, TC.soluk, "left", 16);
  satir(ctx, e, [["*f* = 10 N", 0, 0], ["Kestirme: −10 · 5", TC.hiz, 2.5], ["= −50 J", TC.hiz, 2.5], ["Dolaşınca: −10 · 7", TC.kuvvet, 5.4], ["= −70 J", TC.kuvvet, 5.4], ["Uzun yol, çok ısı.", YESIL, 6]], 366, 110);
}
