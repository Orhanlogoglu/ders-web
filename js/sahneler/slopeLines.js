// `slopeLines` (9. sınıf Isı, Öz Isı, Isı Sığası: sıcaklık–ısı grafiği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "ciz", duration: 9 }, { name: "oku", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const G = grafik(ctx, { x: 70, y: 76, w: 270, h: 228 }, { x: [0, 3400], y: [0, 66], xs: [1000, 2000, 3000], ys: [15, 30, 60], xAd: "*Q* (cal)", yAd: "Δ*T* (°C)", renk: TC.kuvvet }), O = f === "oku", s = O ? 1 : e(0, 0.6); for (const [d, c, ad, x] of [[60, TC.konum, "100 g yağ", 1500], [30, TC.hiz, "100 g su", 2300], [15, TC.ivme, "200 g su", 2300]]) { saydam(ctx, O && d !== 30 ? 0.3 : 1, () => { G.cizgi([[0, 0], [3000 * s, d * s]], c, 4); m(ctx, s, ad, G.X(x) - 6, G.Y(d * x / 3000) - 16, c, "right", 15); }); } if (O) { const a = e(0.1, 0.4); G.cizgi([[3000, 0], [3000, 30 * a]], TC.cizgi, 2.6, { kesik: [7, 5] }); G.cizgi([[0, 30], [3000 * a, 30]], TC.cizgi, 2.6, { kesik: [7, 5] }); G.nokta(3000, 30, TC.konum, 7); } satir(ctx, e, O ? [["*C* = *Q* / Δ*T*", TC.konum, 0], ["= 3000 / 30", 0, 3], ["= 100 cal/°C", TC.hiz, 3], ["*c* = *C* / *m* = 100 / 100", 0, 5], ["= 1 cal/(g·°C)", TC.hiz, 5]] : [["Isı arttıkça Δ*T*", 0, 0], ["doğru orantılı artar.", 0, 0], ["Doğru ne kadar dikse", TC.konum, 5], ["ısı sığası o kadar", TC.konum, 5], ["küçüktür.", TC.konum, 5]], 366, 115); calNot(ctx);
}
