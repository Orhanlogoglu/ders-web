// `depthLines` (9. sınıf Sıvılarda Basınç: derinlik grafiği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "su", duration: 8 }, { name: "yag", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const G = grafik(ctx, { x: 86, y: 80, w: 250, h: 220 }, { x: [0, 0.46], y: [0, 4500], xs: [0.1, 0.2, 0.3, 0.4], ys: [1000, 2000, 3000, 4000], xAd: "*h* (m)", yAd: "*P* (Pa)", renk: TC.konum }), Y = f === "yag", q = Y ? 0.4 : 0.4 * e(0, 0.7); G.egri((x) => 10000 * x, 0, Math.max(q, 0.002), SU, 3.6); for (const x of [0.1, 0.2, 0.3, 0.4]) if (q >= x - 0.001) disk(ctx, G.X(x), G.Y(10000 * x), 5, SU); m(ctx, Y ? 1 : e(0.6, 0.7), "su", G.X(0.33), G.Y(3900), SU, "right"); if (Y) { const r = 0.4 * e(0.05, 0.6); G.egri((x) => 8000 * x, 0, Math.max(r, 0.002), YAG, 3.6); m(ctx, e(0.55, 0.65), "yağ", G.X(0.36), G.Y(2350), YAG); } satir(ctx, e, Y ? [["Yağ: 0,8 g/cm³", YAG, 0], ["Aynı derinlikte", 0, 1.6], ["basıncı daha küçük.", 0, 1.6], ["Yoğun sıvının", TC.konum, 4], ["doğrusu daha dik.", TC.konum, 4]] : [["Derinlik 2 katına", 0, 0], ["çıkınca basınç da", 0, 0], ["2 katına çıkar.", 0, 0], ["Yüzeyde *h* = 0:", TC.konum, 4], ["sıvı basıncı sıfır.", TC.konum, 4]], 376, 110);
}
