// `threeBodies` (9. sınıf Kaldırma Kuvveti: yüzme, askıda kalma, batma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "yuz", duration: 8 }, { name: "aski", duration: 7 }, { name: "bat", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = ["yuz", "aski", "bat"].indexOf(f), Y = 130; kap(ctx, 36, 330, 314, 230, 330 - Y); const L = [[88, 0.6, TC.konum], [193, 1, TUZ], [298, 2.7, TC.kuvvet]]; L.forEach(([x, d, c], j) => { const b1 = 50, y = j === 0 ? (i === 0 ? 250 - (250 - (Y - 0.4 * b1)) * e(0.1, 0.6) + 3 * Math.sin(12 * p) * (1 - p) : Y - 0.4 * b1) : j === 1 ? 210 + (i === 1 ? 3 * Math.sin(6 * p) : 0) : (i === 2 ? 160 + 117 * sinirla(p / 0.45) ** 2 : 277); saydam(ctx, j === i ? 1 : 0.35, () => { kutucuk(ctx, x - 25, y, b1, b1, c, 0.55, 2.8); m(ctx, 1, ond(d, 1), x, y + 25, TC.cizgi, "center", 16); }); if (j === i) { const up = j === 2 ? 26 : 44, dn = j === 2 ? 62 : 44; ok(ctx, x - 34, y + 25, x - 34, y + 25 - up, TUZ, 5); ok(ctx, x + 34, y + (j === 2 ? -20 : 25), x + 34, y + (j === 2 ? 42 : 25 + dn), TC.kuvvet, 5); } }); m(ctx, 1, "yoğunluklar g/cm³", 193, 350, TC.soluk, "center", 15); satir(ctx, e, [[["Yüzme", TC.konum, 0], ["Yoğunluğu sudan", 0, 1], ["küçük: bir bölümü", 0, 1], ["dışarıda kalır.", 0, 1], ["*F*ₖ = *G*", TUZ, 4]], [["Askıda kalma", TUZ, 0], ["Yoğunluklar eşit:", 0, 1], ["bırakıldığı derinlikte", 0, 1], ["kalır.", 0, 1], ["*F*ₖ = *G*", TUZ, 4]], [["Batma", TC.kuvvet, 0], ["Yoğunluğu sudan", 0, 1], ["büyük: tamamen batar,", 0, 1], ["dibe iner.", 0, 1], ["*F*ₖ < *G*", TC.kuvvet, 4]]][i], 372, 120);
}
