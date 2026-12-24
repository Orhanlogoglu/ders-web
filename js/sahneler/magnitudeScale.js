// `magnitudeScale` (10. sınıf Rezonans ve Deprem: büyüklük ölçeği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "genlik", duration: 8 }, { name: "enerji", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "genlik") { const s = (x) => Math.exp(-(((x - 0.42) / 0.2) ** 2)) * Math.sin(x * 95); [["büyüklük 5", 0.55, TC.hiz, 92], ["büyüklük 6", 5.5, TC.konum, 142], ["büyüklük 7", 55, TC.kuvvet, 234]].forEach(([ad, A, r, y], i) => { const g = e(0.18 * i, 0.18 * i + 0.24); m(ctx, 1, ad, 40, y, r); kalem(ctx, Array.from({ length: 261 }, (_, j) => { const x = j / 260 * Math.max(g, 0.01); return [170 + 360 * x, y - A * s(x)]; }), r, 2.4); }); m(ctx, e(0.7, 0.82), "Büyüklük 1 artınca yer hareketinin genliği 10 katı", 292, 334, TC.cizgi, "center"); return; }
  const k = 5.4, K = (x, y, a, r, ad, g) => { saydam(ctx, g, () => kutucuk(ctx, x, y - a, a, a, r, 0.45)); }; K(70, 250, k, TC.hiz, "", 1); K(150, 250, k * Math.sqrt(32), TC.konum, "", e(0.1, 0.24)); K(330, 250, k * 32, TC.kuvvet, "", e(0.36, 0.5)); m(ctx, 1, "5", 73, 276, TC.hiz, "center"); m(ctx, e(0.1, 0.24), "6", 165, 276, TC.konum, "center"); m(ctx, e(0.36, 0.5), "7", 416, 276, TC.kuvvet, "center"); m(ctx, e(0.16, 0.3), "32 katı", 165, 194, TC.konum, "center"); m(ctx, e(0.42, 0.56), "32 · 32 ≈ 1000 katı", 230, 100, TC.kuvvet, "center"); m(ctx, e(0.66, 0.78), "Alanlar çıkan enerjiyi gösterir:", 292, 312, TC.cizgi, "center"); m(ctx, e(0.7, 0.82), "büyüklük 1 artınca enerji yaklaşık 32 katı", 292, 342, TC.cizgi, "center");
}
