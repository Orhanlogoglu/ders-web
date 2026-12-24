// `iceInWater` (9. sınıf Isıl Denge: suya buz atmak; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "cok", duration: 10 }, { name: "az", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = f === "cok", s = 10 * e(0.05, 0.9), Tb = C ? 0 : 7.5, F = (x) => (C ? 25 * Math.exp(-x / 2.2) * (1 - x / 12) : x < 5 ? 25 - 19 * (1 - Math.exp(-x / 2)) / (1 - Math.exp(-2.5)) : 6 + 1.5 * (1 - Math.exp(-(x - 5) / 1.2))), T = Math.max(F(s), 0); bardak(ctx, 20, 296, 130, 150, C ? 104 : 92, renkT(T, 0, 50), 0.35); const n = C ? 6 : 2, kb = C ? 1 - 0.35 * s / 10 : Math.max(1 - s / 5, 0), b1 = 30 * Math.sqrt(kb); if (kb > 0.02) for (let i = 0; i < n; i++) kutucuk(ctx, 28 + 39 * (i % 3) + (30 - b1) / 2, 178 + 34 * Math.floor(i / 3) + (C ? 0 : 14), b1, b1, TC.cizgi, 0.4, 2.4); m(ctx, 1, `${ond(T, C ? 0 : 1)} °C`, 85, 128, TC.hiz, "center", 19); m(ctx, 1, C ? "200 g su, 150 g buz" : "200 g su, 40 g buz", 85, 320, TC.cizgi, "center", 15); const G = grafik(ctx, { x: 206, y: 90, w: 146, h: 206 }, { x: [0, 11], y: [0, 28], xs: [5, 10], ys: C ? [10, 25] : [7.5, 25], xAd: "*t* (dk)", yAd: "*T* (°C)", renk: TC.kuvvet, boyut: 14 }); G.egri((x) => Math.max(F(x), 0), 0, Math.max(s, 0.1), TC.hiz, 4); satir(ctx, e, C ? [["Su soğur, buz erir.", 0, 0], ["Su 0 °C'ye indiğinde", TC.hiz, 4], ["buz bitmemişse", TC.hiz, 4], ["denge 0 °C'dir:", TC.konum, 5], ["buz + su birlikte.", TC.konum, 5]] : [["Az buz: hepsi erir.", 0, 0], ["Erimiş su da ısınır.", 0, 3], ["Denge 0 °C'nin", TC.konum, 5], ["üstünde: 7,5 °C.", TC.konum, 5]], 374, 125);
}
