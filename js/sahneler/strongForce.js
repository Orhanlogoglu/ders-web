// `strongForce` (9. sınıf Doğadaki Temel Kuvvetler: güçlü nükleer kuvvet; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "itme", duration: 7 }, { name: "tutma", duration: 8 }, { name: "menzil", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const nuk = (x, y, r, t) => { disk(ctx, x, y, 22, r); cember(ctx, x, y, 22, TC.alt, 2); m(ctx, 1, t, x, y + 1, "#0B3566", "center", 18); }, tt = 3 * Math.sin(30 * p); if (f === "itme") { const d = 32 + 86 * e(0.3, 0.9); for (const s of [-1, 1]) { nuk(185 + s * d, 195, TC.kuvvet, "p"); if (d < 110) ok(ctx, 185 + s * (d + 26), 195, 185 + s * (d + 62), 195, TC.konum, 4.4); } } else if (f === "tutma") { for (const [x, y, r, t] of [[163, 176, TC.kuvvet, "p"], [206, 214, TC.kuvvet, "p"], [206, 174, TC.soluk, "n"], [164, 216, TC.soluk, "n"]]) nuk(x + tt * 0.4, y - tt * 0.3, r, t); const g = e(0.3, 0.5); for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) ok(ctx, 185 + 100 * a, 195 + 100 * c, 185 + (100 - 44 * g) * a, 195 + (100 - 44 * g) * c, TC.hiz, 5); } else { const d = 170 - 118 * e(0.15, 0.6), T = d < 60; nuk(110, 195, TC.soluk, "n"); cember(ctx, 110, 195, 62, TC.hiz, 2.4); nuk(110 + d, 195, TC.kuvvet, "p"); if (T) ok(ctx, 110 + d + 60, 195, 110 + d + 26, 195, TC.hiz, 5); m(ctx, 1, "menzil: çekirdek boyu", 150, 290, TC.hiz, "center", 16); } satir(ctx, e, { itme: [["İki proton artı yüklü:", 0, 0], ["birbirini iter.", TC.konum, 1.6], ["Çekirdek neden", TC.hiz, 4], ["dağılmıyor?", TC.hiz, 4]], tutma: [["Güçlü nükleer kuvvet", TC.hiz, 0], ["proton ve nötronları", TC.hiz, 0], ["bir arada tutar.", TC.hiz, 0], ["Çekirdekte itmeden", 0, 4], ["çok daha büyüktür.", 0, 4]], menzil: [["Uzakta hiç etki", 0, 0], ["etmez.", 0, 0], ["Çok yaklaşınca", TC.hiz, 4], ["birden yakalar.", TC.hiz, 4]] }[f], 366, 120);
}
