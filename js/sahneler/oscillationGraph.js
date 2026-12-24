// `oscillationGraph` (10. sınıf Periyodik Hareketler: salınımın uzanım–zaman grafiği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "ciz", duration: 8 }, { name: "oku", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const O = f === "oku", t = O ? 4 : 4 * p, Y = 190, A = 60, F = (s) => 6 * Math.cos(Math.PI * s), y = Y - F(O ? 4 * p : t) * A / 6; tavan(ctx, 30, 110, 54); yay(ctx, 70, 54, y - 14, {}); kutle(ctx, 70, y - 14, 14); const G = grafik(ctx, { x: 160, y: Y - 84, w: 390, h: 168 }, { x: [0, 4.6], y: [-8.4, 8.4], xs: [1, 2, 3, 4], ys: [-6, 6], yAd: "uzanım (cm)", xAd: "*t* (s)", renk: TC.konum }); G.egri(F, 0, Math.max(t, 0.01), TC.konum, 3.4); if (!O) { kalem(ctx, [[84, y], [G.X(t), G.Y(F(t))]], alfaRenk(TC.cizgi, 0.4), 1.4, { kesik: [5, 5] }); G.nokta(t, F(t), TC.ivme, 6); m(ctx, e(0.1, 0.25), "Cismin yeri zamanla böyle değişir: uzanım–zaman grafiği", 292, 330, TC.cizgi, "center"); return; }
  saydam(ctx, e(0.08, 0.2), () => olcuYatay(ctx, G.Y(6) - 14, G.X(0), G.X(2), TC.hiz)); m(ctx, e(0.12, 0.24), "*T* = 2 s", G.X(1), G.Y(6) + 16, TC.hiz, "center"); saydam(ctx, e(0.36, 0.48), () => olcuDusey(ctx, G.X(4) + 14, G.Y(6), G.Y(0), TC.ivme)); m(ctx, e(0.4, 0.52), "*A* = 6 cm", G.X(3), G.Y(6) - 34, TC.ivme, "center"); m(ctx, e(0.6, 0.72), "*f* = 1 / 2 = 0,5 Hz", 160, 316, TC.konum); m(ctx, e(0.74, 0.86), "Bir salınımda alınan yol: 4 · 6 = 24 cm", 160, 348);
}
