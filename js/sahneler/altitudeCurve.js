// `altitudeCurve` (9. sınıf Açık Hava Basıncı: yükseklik grafiği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "cik", duration: 9 }, { name: "azal", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const F = (z) => 101.3 * (1 - 0.0225577 * z) ** 5.25588, G = grafik(ctx, { x: 86, y: 80, w: 250, h: 220 }, { x: [0, 11], y: [0, 112], xs: [2, 4, 6, 8, 10], ys: [26, 54, 101.3], xAd: "yükseklik (km)", yAd: "*P* (kPa)", renk: TC.konum }), A1 = f === "azal", z = A1 ? 10 : 10 * sinirla(p / 0.85); G.egri(F, 0, Math.max(z, 0.05), TC.hiz, 3.8); if (!A1) { const x = G.X(z), y = G.Y(F(z)); cember(ctx, x, y - 26, 13, TC.kuvvet, 3); kutucuk(ctx, x - 5, y - 9, 10, 8, TC.ivme, 0.8); } else { for (const [a, b1, c, i] of [[0, 1, TC.kuvvet, 0], [9, 10, TC.konum, 1]]) { const g = e(0.1 + 0.3 * i, 0.25 + 0.3 * i); saydam(ctx, g, () => kalem(ctx, [[G.X(a), G.Y(F(a))], [G.X(b1), G.Y(F(a))], [G.X(b1), G.Y(F(b1))]], c, 4)); } } satir(ctx, e, A1 ? [["İlk kilometrede", TC.kuvvet, 0.4], ["11,4 kPa azalır,", TC.kuvvet, 0.4], ["onuncuda 4,2 kPa.", TC.konum, 3], ["Yukarıda hava seyrek:", 0, 5], ["azalma düzgün değil.", 0, 5]] : [["Balon yükselirken", 0, 0], ["basınç düşer:", 0, 0], ["0 km: 101,3 kPa", TC.hiz, 1.6], ["5 km: 54 kPa", TC.hiz, 3.4], ["10 km: 26 kPa", TC.hiz, 5.4]], 376, 110);
}
