// `pressureCurves` (9. sınıf Basınç: grafikler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "kuvvet", duration: 8 }, { name: "alan", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kuvvet") { const G = grafik(ctx, { x: 80, y: 80, w: 260, h: 220 }, { x: [0, 260], y: [0, 1060], xs: [60, 120, 180, 240], ys: [240, 480, 960], xAd: "*F* (N)", yAd: "*P* (Pa)", renk: TC.konum }); const q = 240 * e(0, 0.4), r = 240 * e(0.5, 0.85); G.egri((x) => x / 0.5, 0, Math.max(q, 1), TC.hiz, 3.6); if (r > 1) G.egri((x) => x / 0.25, 0, r, TC.konum, 3.6); m(ctx, e(0.35, 0.45), "0,5 m²", G.X(200), G.Y(300), TC.hiz, "left", 16); m(ctx, e(0.8, 0.9), "0,25 m²", G.X(150), G.Y(720), TC.konum, "right", 16); } else { const G = grafik(ctx, { x: 80, y: 80, w: 260, h: 220 }, { x: [0, 1.3], y: [0, 560], xs: [0.25, 0.5, 1], ys: [120, 240, 480], xAd: "*A* (m²)", yAd: "*P* (Pa)", renk: TC.konum }), a = 0.23 + 1.0 * e(0, 0.8); G.egri((x) => 120 / x, 0.23, a, TC.kuvvet, 3.6); for (const x of [0.25, 0.5, 1]) if (a >= x) disk(ctx, G.X(x), G.Y(120 / x), 6, TC.konum); } satir(ctx, e, f === "kuvvet" ? [["Alan sabitken", 0, 0], ["basınç kuvvetle", 0, 0], ["doğru orantılı.", TC.hiz, 1], ["Alan yarıya inince", 0, 4], ["doğru dikleşir.", TC.konum, 4]] : [["Kuvvet sabit: 120 N", 0, 0], ["Alan 2 katına çıkınca", TC.kuvvet, 2], ["basınç yarıya iner.", TC.kuvvet, 2], ["Ters orantı:", TC.konum, 5], ["grafik bir eğridir.", TC.konum, 5]], 380, 110);
}
