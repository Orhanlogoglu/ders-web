// `buoyLines` (9. sınıf Kaldırma Kuvveti: batan hacim grafiği; web'e özel, 2026-12-24).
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
  const G = grafik(ctx, { x: 80, y: 80, w: 250, h: 220 }, { x: [0, 460], y: [0, 4.6], xs: [100, 200, 300, 400], ys: [1, 2, 3, 4], xAd: "*V* (cm³)", yAd: "*F*ₖ (N)", renk: TC.konum }), Y = f === "yag", q = Y ? 400 : 400 * e(0, 0.7); G.egri((x) => x / 100, 0, Math.max(q, 1), SU, 3.6); for (const x of [100, 200, 300, 400]) if (q >= x - 0.1) disk(ctx, G.X(x), G.Y(x / 100), 5, SU); m(ctx, Y ? 1 : e(0.6, 0.7), "su", G.X(330), G.Y(3.9), SU, "right"); if (Y) { const r = 400 * e(0.05, 0.6); G.egri((x) => x / 125, 0, Math.max(r, 1), YAG, 3.6); m(ctx, e(0.55, 0.65), "yağ", G.X(360), G.Y(2.4), YAG); } satir(ctx, e, Y ? [["Yağda (0,8 g/cm³)", YAG, 0], ["aynı hacme daha az", 0, 0], ["kuvvet: doğru yatık.", 0, 0], ["Eğim = *d*·*g*", TC.konum, 4]] : [["Batan hacim 2 katına", 0, 0], ["çıkınca *F*ₖ de", 0, 0], ["2 katına çıkar.", 0, 0], ["Cisim sudan çıkınca", TC.konum, 4], ["*F*ₖ = 0", TC.konum, 4]], 372, 120);
}
