// `waveParts` (10. sınıf Dalgaların Temel Kavramları: tepe, çukur, dalga boyu, genlik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "kisim", duration: 7 }, { name: "boy", duration: 7 }, { name: "genlik", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 190, A = 58, L = 200, F = sinus(Y, A, L, 0.25), S = (x) => F(x - 60); kalem(ctx, [[40, Y], [550, Y]], alfaRenk(TC.cizgi, 0.55), 1.8, { kesik: [8, 7] }); const T = [160, 360], C = [60, 260, 460]; kalem(ctx, egri(S, 50, 540, 160), TC.cizgi, 4);
  if (f === "kisim") { m(ctx, e(0.06, 0.18), "denge konumu", 360, Y + 17, TC.soluk, "center", 15); T.forEach((x) => saydam(ctx, e(0.26, 0.38), () => disk(ctx, x, Y - A, 7, TC.konum))); T.forEach((x) => m(ctx, e(0.26, 0.38), "tepe", x, Y - A - 24, TC.konum, "center")); C.slice(1).forEach((x) => { saydam(ctx, e(0.5, 0.62), () => disk(ctx, x, Y + A, 7, TC.hiz)); m(ctx, e(0.5, 0.62), "çukur", x, Y + A + 26, TC.hiz, "center"); }); m(ctx, e(0.74, 0.86), "Tepe en yüksek, çukur en alçak noktadır", 292, 340, TC.cizgi, "center"); return; }
  if (f === "boy") { saydam(ctx, e(0.08, 0.22), () => olcuYatay(ctx, Y - A - 24, T[0], T[1], TC.konum)); m(ctx, e(0.1, 0.24), "*λ*", 260, Y - A - 46, TC.konum, "center", 22); saydam(ctx, e(0.4, 0.54), () => olcuYatay(ctx, Y + A + 24, C[1], C[2], TC.hiz)); m(ctx, e(0.42, 0.56), "*λ*", 360, Y + A + 48, TC.hiz, "center", 22); m(ctx, e(0.66, 0.8), "Dalga boyu: ardışık iki tepe ya da iki çukur arası", 292, 340, TC.cizgi, "center"); return; }
  saydam(ctx, e(0.08, 0.22), () => olcuDusey(ctx, T[0], Y - A, Y, TC.ivme)); m(ctx, e(0.1, 0.24), "*A*", T[0] + 9, Y - A / 2 + 6, TC.ivme, "left", 22); saydam(ctx, e(0.36, 0.5), () => olcuDusey(ctx, C[2], Y, Y + A, TC.ivme)); m(ctx, e(0.38, 0.52), "*A*", C[2] + 9, Y + A / 2 - 6, TC.ivme, "left", 22); m(ctx, e(0.6, 0.72), "Genlik: tepenin ya da çukurun dengeye uzaklığı", 292, 314, TC.cizgi, "center"); m(ctx, e(0.78, 0.9), "Tepe ile çukur arası düşeyde 2*A*", 292, 346, TC.ivme, "center");
}
