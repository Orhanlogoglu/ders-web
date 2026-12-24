// `waveGraphs` (10. sınıf Dalgaların Temel Kavramları: dalganın iki grafiği: konum ve zaman; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "konum", duration: 7 }, { name: "zaman", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "konum") { const G = grafik(ctx, { x: 70, y: 74, w: 470, h: 180 }, { x: [0, 18], y: [-5.6, 5.6], xs: [2, 4, 6, 8, 10, 12, 14, 16], ys: [-4, 4], yAd: "uzanım (cm)", xAd: "konum (cm)", renk: TC.konum }), F = (x) => 4 * Math.sin(PI2 * x / 8); G.egri(F, 0, Math.max(16 * e(0.04, 0.4), 0.1), TC.konum, 3.4); saydam(ctx, e(0.46, 0.58), () => olcuYatay(ctx, G.Y(4) - 12, G.X(2), G.X(10), TC.hiz)); m(ctx, e(0.5, 0.62), "*λ* = 8 cm", G.X(6), G.Y(4) + 16, TC.hiz, "center"); m(ctx, 1, "Bir anlık fotoğraf: yatay eksen konum", 292, 312, TC.cizgi, "center"); m(ctx, e(0.66, 0.78), "Bu grafikten dalga boyu okunur", 292, 346, TC.hiz, "center"); return; }
  const t = 2 * sinirla(p / 0.6), F = (s) => 4 * Math.sin(PI2 * s), G = grafik(ctx, { x: 180, y: 74, w: 360, h: 180 }, { x: [0, 2.3], y: [-5.6, 5.6], xs: [1, 2], ys: [-4, 4], yAd: "uzanım (cm)", xAd: "*t* (s)", renk: TC.ivme }); G.egri(F, 0, Math.max(t, 0.01), TC.ivme, 3.4); G.nokta(t, F(t), TC.kuvvet, 6); kalem(ctx, egri((x) => G.Y(0) - (G.Y(0) - G.Y(4)) * Math.sin(PI2 * (t - (x - 80) / 110)), 24, 136, 60), alfaRenk(TC.cizgi, 0.7), 3); disk(ctx, 80, G.Y(F(t)), 8, TC.kuvvet); saydam(ctx, e(0.64, 0.74), () => olcuYatay(ctx, G.Y(4) - 12, G.X(0.25), G.X(1.25), TC.hiz)); m(ctx, e(0.66, 0.76), "*T* = 1 s", G.X(0.75), G.Y(4) + 16, TC.hiz, "center"); m(ctx, 1, "Tek bir noktanın hareketi: yatay eksen zaman", 292, 312, TC.cizgi, "center"); m(ctx, e(0.76, 0.88), "Bu grafikten periyot okunur, dalga boyu okunmaz", 292, 346, TC.hiz, "center");
}
