// `heatingRace` (9. sınıf Isı, Öz Isı, Isı Sığası: eşit ısı farklı ısınma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kutle", duration: 10 }, { name: "madde", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const M = f === "madde", k = e(0.05, 0.8), L = M ? [["100 g su", 30, 48, TC.hiz], ["100 g yağ", 60, 54, TC.konum]] : [["100 g su", 30, 48, TC.hiz], ["200 g su", 15, 96, TC.ivme]]; L.forEach(([ad, d, sev, c], i) => { const x = 14 + 86 * i; isitici(ctx, x + 35, 300, 72, p * 8); bardak(ctx, x, 298, 70, 112, sev, c, 0.3); m(ctx, 1, ad, x + 35, 336, c, "center", 15); m(ctx, 1, `${ond(20 + d * k, 0)} °C`, x + 35, 168, c, "center", 18); }); const G = grafik(ctx, { x: 222, y: 90, w: 136, h: 210 }, { x: [0, 6.6], y: [20, 84], xs: [3, 6], ys: [35, 50, 80], xAd: "*t* (dk)", yAd: "*T* (°C)", renk: TC.kuvvet, boyut: 14 }); for (const [, d, , c] of L) G.cizgi([[0, 20], [6 * k, 20 + d * k]], c, 4); satir(ctx, e, M ? [["Kütle, ısı ve süre", 0, 0], ["aynı; madde farklı.", 0, 0], ["Yağ 60 °C ısındı,", TC.konum, 5], ["su 30 °C.", TC.hiz, 5], ["Yağın öz ısısı", TC.konum, 5.8], ["daha küçük.", TC.konum, 5.8]] : [["6 dakikada ikisine", 0, 0], ["de 3000 cal verildi.", 0, 0], ["100 g: 30 °C arttı.", TC.hiz, 5], ["200 g: 15 °C arttı.", TC.ivme, 5], ["Kütle 2 kat olunca", 0, 5.8], ["artış yarıya iner.", 0, 5.8]], 384, 110); calNot(ctx);
}
