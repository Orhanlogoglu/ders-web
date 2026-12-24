// `meltMass` (9. sınıf Hâl Değişimi: erime ısısı ve kütle; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kutle", duration: 10 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", k = H ? 1 : e(0.05, 0.85); if (!H) for (const [i, [ad, M, c]] of [["100 g", 1, TC.hiz], ["200 g", 2, TC.ivme]].entries()) { const x = 18 + 88 * i, q = sinirla((12 * k) / (4 * M)), s = (M === 1 ? 40 : 56) * Math.sqrt(1 - 0.98 * q); isitici(ctx, x + 35, 300, 72, p * 8); bardak(ctx, x, 298, 72, 110, 8 + 26 * M * q, TC.hiz, 0.3); if (q < 0.99) kutucuk(ctx, x + 36 - s / 2, 294 - s - 4 * M * q, s, s, TC.cizgi, 0.4, 3); m(ctx, 1, ad, x + 35, 336, c, "center", 16); m(ctx, 1, q < 1 ? "0 °C" : "ısınıyor", x + 35, 168, c, "center", 16); } const G = H ? grafik(ctx, { x: 70, y: 80, w: 262, h: 220 }, { x: [0, 18], y: [0, 230], xs: [8, 16], ys: [100, 200], xAd: "*Q* (kcal)", yAd: "eriyen buz (g)", renk: TC.hiz }) : grafik(ctx, { x: 226, y: 90, w: 132, h: 210 }, { x: [0, 13], y: [0, 48], xs: [4, 8, 12], ys: [20, 40], xAd: "*t* (dk)", yAd: "*T* (°C)", renk: TC.kuvvet, boyut: 14 }); if (H) { G.cizgi([[0, 0], [16 * e(0, 0.4), 200 * e(0, 0.4)]], TC.hiz, 4); G.nokta(8, 100, TC.konum, 7); } else for (const [M, c] of [[1, TC.hiz], [2, TC.ivme]]) { const s = 12 * k, L = [[0, 0], [Math.min(s, 4 * M), 0]]; if (s > 4 * M) L.push([s, (s - 4 * M) * 20 / M * (M === 1 ? 0.25 * 1 : 0.5)]); G.cizgi(L, c, 4.5); } satir(ctx, e, H ? [["*L* = *Q* / *m*", TC.konum, 0], ["= 8000 / 100", 0, 3], ["= 80 cal/g", TC.hiz, 4], ["1 g buzu eritmek için", 0, 5.5], ["80 cal gerekir.", 0, 5.5]] : [["Özdeş ısıtıcılar,", 0, 0], ["0 °C'de buzlar.", 0, 0], ["100 g buz 4 dk'da,", TC.hiz, 4], ["200 g buz 8 dk'da", TC.ivme, 5.5], ["erir.", TC.ivme, 5.5], ["Erirken *T* sabit.", 0, 6]], 382, 110); calNot(ctx);
}
