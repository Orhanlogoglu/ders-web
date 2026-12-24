// `rateFactors` (9. sınıf Isı İletim Hızı: boyutlar ve sıcaklık farkı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "alan", duration: 7 }, { name: "uzunluk", duration: 7 }, { name: "fark", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = { alan: [[36, 160, 100, 0, 1], [72, 160, 100, 0, 2]], uzunluk: [[36, 90, 100, 0, 2], [36, 180, 100, 0, 1]], fark: [[36, 160, 50, 0, 1], [36, 160, 100, 0, 2]] }[f]; D.forEach(([h1, L, A1, B1, q], i) => { const y = 150 + 122 * i, n = 12; kutucuk(ctx, 26, y - 40, 30, 80, renkT(A1), 0.7, 3); kutucuk(ctx, 56 + L, y - 40, 30, 80, TC.hiz, 0.7, 3); for (let j = 0; j < n; j++) dolu(ctx, [[56 + L * j / n, y - h1 / 2], [56.5 + L * (j + 1) / n, y - h1 / 2], [56.5 + L * (j + 1) / n, y + h1 / 2], [56 + L * j / n, y + h1 / 2]], renkT(A1 * (1 - j / n)), 0.65); kalem(ctx, [[56, y - h1 / 2], [56 + L, y - h1 / 2]], TC.cizgi, 2.6); kalem(ctx, [[56, y + h1 / 2], [56 + L, y + h1 / 2]], TC.cizgi, 2.6); m(ctx, 1, `${A1} °C`, 41, y - 52, renkT(A1), "center", 14); m(ctx, 1, "0 °C", 71 + L, y - 52, TC.hiz, "center", 14); const k = e(0.1, 0.5); isiOk(ctx, 92 + L, y, 92 + L + (q === 2 ? 74 : 40) * k, y, TC.ivme, p * 6, q === 2 ? 7 : 3.4, q === 2 ? 7 : 4); m(ctx, k, q === 2 ? "2 kat" : "1", 100 + L, y + 28, TC.ivme, "left", 17); }); satir(ctx, e, { alan: [["Kesit alanı", TC.konum, 0], ["2 katına çıkınca", 0, 1], ["iletim hızı da", 0, 1], ["2 katına çıkar.", TC.ivme, 1]], uzunluk: [["Uzunluk (kalınlık)", TC.konum, 0], ["2 katına çıkınca", 0, 1], ["iletim hızı", 0, 1], ["yarıya iner.", TC.ivme, 1]], fark: [["Sıcaklık farkı", TC.konum, 0], ["2 katına çıkınca", 0, 1], ["iletim hızı da", 0, 1], ["2 katına çıkar.", TC.ivme, 1]] }[f], 372, 140);
}
