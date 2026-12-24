// `insulThickness` (9. sınıf Isı İletim Hızı: yalıtım kalınlığı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "ciz", duration: 9 }, { name: "karar", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "karar", G = grafik(ctx, { x: 66, y: 76, w: 276, h: 228 }, { x: [0, 11], y: [0, 9.4], xs: [2, 4, 8, 10], ys: [2.1, 4.2, 8.3], xAd: "kalınlık (cm)", yAd: "hız (cal/s)", renk: TC.ivme, boyut: 15 }), s = K ? 10 : 2 + 8 * e(0, 0.7); G.egri((x) => 16.6 / x, 1.9, Math.max(s, 2), TC.ivme, 4.5); for (const x of [2, 4, 8]) if (s >= x) G.nokta(x, 16.6 / x, TC.konum, 6.5); if (K) { const a = e(0.05, 0.3); olcuDusey(ctx, G.X(4) + 16, G.Y(8.3), G.Y(8.3 - 4.15 * a), "#7BE495"); m(ctx, a, "büyük kazanç", G.X(4) + 26, G.Y(6.6), "#7BE495", "left", 16); const c = e(0.45, 0.6); m(ctx, c, "küçük kazanç", G.X(8), G.Y(3.6), TC.soluk, "center", 16); } satir(ctx, e, K ? [["İlk santimetreler çok", "#7BE495", 0], ["kazandırır, sonrakiler", 0, 2], ["az.", 0, 2], ["En uygun kalınlık,", TC.konum, 5], ["masrafa göre seçilir.", TC.konum, 5]] : [["1 m² strafor levha,", 0, 0], ["20 °C fark.", 0, 0], ["Kalınlık 2 kat olunca", TC.konum, 4], ["iletim hızı yarıya", TC.konum, 4], ["iner: ters orantı.", TC.konum, 4]], 368, 125); calNot(ctx);
}
