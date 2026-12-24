// `meltPlateau` (9. sınıf Hâl Değişimi: sıcaklık neden sabit kalır; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "isin", duration: 7 }, { name: "eri", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const E1 = f === "eri", k = E1 ? e(0.1, 0.9) : e(0.05, 0.9), t = p * 8; isitici(ctx, 150, 306, 190, t); const n = 6; for (let i = 0; i < n * 5; i++) { const x0 = i % n, y0 = Math.floor(i / n), er = E1 ? sinirla(k * 1.8 - (4 - y0) * 0.2) : 0, X = 62 + 34 * x0 + er * (10 * Math.sin(3 * i)) + (2 + 2.6 * (E1 ? 1 : k)) * Math.sin(14 * t / 4 + 1.7 * i) * (1 + er), Y = 146 + 34 * y0 + er * (8 * Math.cos(5 * i) + 6) + 3 * Math.cos(13 * t / 4 + 2 * i); if (x0 < n - 1) kalem(ctx, [[62 + 34 * x0, 146 + 34 * y0], [96 + 34 * x0, 146 + 34 * y0]], alfaRenk(TC.konum, 0.75 * (1 - er)), 2.6); if (y0 < 4) kalem(ctx, [[62 + 34 * x0, 146 + 34 * y0], [62 + 34 * x0, 180 + 34 * y0]], alfaRenk(TC.konum, 0.75 * (1 - er)), 2.6); disk(ctx, X, Y, 9, TC.hiz); } termo(ctx, 300, 290, E1 ? 0 : -20 + 20 * k, { min: -25, max: 15, boy: 170, renk: TC.hiz, yaz: "" }); m(ctx, 1, `${ond(E1 ? 0 : -20 + 20 * k, 0)} °C`, 300, 324, TC.hiz, "center", 17); satir(ctx, e, E1 ? [["Erirken alınan ısı", 0, 0], ["tanecikleri", 0, 0], ["hızlandırmaz,", 0, 0], ["bağları koparır.", TC.konum, 2], ["Kinetik enerji aynı:", TC.hiz, 4], ["sıcaklık sabit.", TC.hiz, 4], ["İç enerji artar.", TC.ivme, 6]] : [["Buz ısınırken", 0, 0], ["tanecikler daha hızlı", 0, 0], ["titreşir:", 0, 0], ["sıcaklık artar.", TC.hiz, 3]], 364, 105);
}
