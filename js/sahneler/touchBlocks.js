// `touchBlocks` (9. sınıf Isıl Denge: temas eden iki blok; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "temas", duration: 8 }, { name: "grafik", duration: 9 }, { name: "neden", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const u = f === "temas" ? e(0.1, 0.9) : 1, z = Math.exp(-4.5 * u) - Math.exp(-4.5) * u, TK = 40 + 40 * z, TL = 40 - 20 * z; if (f === "grafik") { const G = grafik(ctx, { x: 66, y: 76, w: 272, h: 230 }, { x: [0, 10], y: [0, 90], xs: [2, 4, 6, 8], ys: [20, 40, 80], xAd: "*t* (dk)", yAd: "*T* (°C)", renk: TC.kuvvet }), s = Math.max(10 * e(0, 0.75), 0.1); G.cizgi([[0, 40], [10, 40]], TC.konum, 2, { kesik: [7, 6] }); G.egri((x) => 40 + 40 * Math.exp(-x / 2), 0, s, TC.kuvvet, 4); G.egri((x) => 40 - 20 * Math.exp(-x / 2), 0, s, TC.hiz, 4); m(ctx, 1, "K", G.X(0.9), G.Y(74), TC.kuvvet, "left", 18); m(ctx, 1, "L", G.X(0.9), G.Y(20), TC.hiz, "left", 18); } else { kutucuk(ctx, 24, 130, 326, 180, TC.soluk, 0.08, 6); const a = f === "temas" ? 30 * (1 - e(0, 0.12)) : 0; for (const [x, w1, T, ad] of [[70 - a, 80, TK, "K"], [150 + a, 160, TL, "L"]]) { const c = renkT(T, 10, 85); kutucuk(ctx, x, 200, w1, 100, c, 0.35, 3); parca(ctx, x + 4, 222, w1 - 8, 76, { nx: Math.round(w1 / 20), ny: 4, v: 0.3 + T / 80, t: p * 6, hal: "kati", renk: c, r: 4 }); m(ctx, 1, `${ad}: ${ond(T, 0)} °C`, x + w1 / 2, 180, c, "center", 17); } if (f === "temas") isiOk(ctx, 128, 250, 128 + 14 + 66 * z, 250, TC.ivme, p * 6, 3 + 3 * z); m(ctx, 1, "yalıtılmış kutu", 187, 332, TC.soluk, "center", 16); } satir(ctx, e, { temas: [["L'nin ısı sığası K'nin", 0, 0], ["2 katı.", 0, 0], ["Isı K'den L'ye", TC.ivme, 2], ["akar; sıcaklıklar", TC.ivme, 2], ["yaklaşır.", TC.ivme, 2]], grafik: [["40 °C'de buluşurlar:", TC.konum, 2], ["ısıl denge.", TC.konum, 2], ["Net ısı akışı durur.", 0, 5]], neden: [["Verilen ısı = alınan ısı", TC.konum, 0], ["K 40 °C soğudu,", TC.kuvvet, 2], ["L 20 °C ısındı.", TC.hiz, 2], ["Isı sığası küçük olan", 0, 4], ["daha çok değişir.", 0, 4]] }[f], 366, 125);
}
