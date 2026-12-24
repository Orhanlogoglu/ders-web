// `sunForces` (9. sınıf Doğadaki Temel Kuvvetler: Güneş'te dört kuvvet; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "cekim", duration: 7 }, { name: "itme", duration: 7 }, { name: "zayif", duration: 7 }, { name: "guclu", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = ["cekim", "itme", "zayif", "guclu"].indexOf(f), nuk = (x, y, r, t) => { disk(ctx, x, y, 20, r); m(ctx, 1, t, x, y + 1, "#0B3566", "center", 16); }; disk(ctx, 185, 195, 128, alfaRenk(TC.ivme, 0.28)); cember(ctx, 185, 195, 128, TC.ivme, 3); if (i === 0) { for (let j = 0; j < 8; j++) { const a = j * PI2 / 8, r = 118 - 40 * ((2 * p) % 1); ok(ctx, 185 + r * Math.cos(a), 195 + r * Math.sin(a), 185 + (r - 34) * Math.cos(a), 195 + (r - 34) * Math.sin(a), TC.kuvvet, 4.4); } } else if (i === 1) { const d = 40 + 12 * Math.sin(PI2 * 2 * p); for (const s of [-1, 1]) { nuk(185 + s * d, 195, TC.kuvvet, "p"); ok(ctx, 185 + s * (d + 24), 195, 185 + s * (d + 54), 195, TC.konum, 4); } } else if (i === 2) { nuk(163, 195, TC.kuvvet, "p"); const q = e(0.3, 0.45); if (q < 0.5) nuk(207, 195, TC.kuvvet, "p"); else nuk(207, 195, TC.soluk, "n"); cember(ctx, 207, 195, 28 + 8 * q, alfaRenk(TC.konum, 0.9), 3); } else { nuk(168, 178, TC.kuvvet, "p"); nuk(205, 212, TC.kuvvet, "p"); nuk(205, 174, TC.soluk, "n"); nuk(166, 214, TC.soluk, "n"); for (let j = 0; j < 12; j++) { const a = j * PI2 / 12, r = 60 + 90 * e(0.2, 0.8); kalem(ctx, [[185 + r * Math.cos(a), 195 + r * Math.sin(a)], [185 + (r + 18) * Math.cos(a), 195 + (r + 18) * Math.sin(a)]], TC.konum, 3); } } satir(ctx, e, [[["1. Kütle çekim", TC.kuvvet, 0], ["Güneş'i bir arada", 0, 1.4], ["tutar, merkezini", 0, 1.4], ["sıkıştırır.", 0, 1.4]], [["2. Elektromanyetik", TC.konum, 0], ["Protonları iter,", 0, 1.4], ["yaklaşmalarını", 0, 1.4], ["zorlaştırır.", 0, 1.4]], [["3. Zayıf nükleer", TC.ivme, 0], ["Bir protonu nötrona", 0, 1.4], ["dönüştürür.", 0, 1.4]], [["4. Güçlü nükleer", TC.hiz, 0], ["Helyum çekirdeğini", 0, 1.4], ["bağlar; enerji çıkar.", 0, 1.4], ["Güneş parlar!", TC.konum, 4]]][i], 366, 120);
}
