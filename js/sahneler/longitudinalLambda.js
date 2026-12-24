// `longitudinalLambda` (10. sınıf Dalgaların Sınıflandırılması: boyuna dalgada dalga boyu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "yay", duration: 8 }, { name: "ses", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = f === "ses", L = 160, k = PI2 / L, Y = 130, X = Array.from({ length: S ? 60 : 42 }, (_, i) => { const x = 50 + (S ? 8.4 : 12) * i; return x + 14 * Math.sin(k * x); }), C = [80, 240, 400].concat(560).filter((x) => x < 545); if (S) { for (const y of [-34, -20, -6, 8, 22, 36]) X.forEach((x, i) => disk(ctx, x + 3 * Math.sin(i * 7 + y), Y + y, 2.4, TC.cizgi)); kutucuk(ctx, 22, Y - 34, 16, 70, TC.ivme, 0.5); } else halkalar(ctx, X, Y, 34); C.forEach((x) => { m(ctx, e(0.06, 0.16), "sıkışma", x + 0, Y - 60, TC.konum, "center", 16); }); [160, 320, 480].forEach((x) => m(ctx, e(0.2, 0.3), "seyrelme", x, Y - 60, TC.hiz, "center", 16)); saydam(ctx, e(0.36, 0.48), () => olcuYatay(ctx, Y + 58, 80, 240, TC.konum)); m(ctx, e(0.38, 0.5), "*λ*", 160, Y + 80, TC.konum, "center", 22);
  const Z = S ? ["Hoparlör havayı iter ve çeker: ses böyle ilerler", "*v* = 340 m/s,  *f* = 340 Hz ise", "*λ* = *v* / *f* = 340 / 340 = 1 m"] : ["Boyuna dalgada tepe ve çukur yoktur", "Sıkışma: halkalar sık;  seyrelme: halkalar seyrek", "*λ*: ardışık iki sıkışma arası"]; Z.forEach((s, i) => m(ctx, e(0.12 + 0.24 * i, 0.24 + 0.24 * i), s, 292, 262 + 36 * i, [TC.cizgi, TC.hiz, TC.konum][i], "center"));
}
