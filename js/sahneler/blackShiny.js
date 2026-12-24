// `blackShiny` (9. sınıf Isı Aktarım Yolları: yüzey rengi ve ışıma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kutu", duration: 8 }, { name: "grafik", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kutu") { [["mat siyah", 40, "#0B1B33", 0.9], ["parlak", 220, TC.cizgi, 0.5]].forEach(([ad, x, c, a], i) => { dolu(ctx, [[x, 210], [x + 110, 210], [x + 110, 310], [x, 310]], c, a); kutucuk(ctx, x, 210, 110, 100, i ? TC.cizgi : TC.soluk, 0.02, 3.4); for (const d of [20, 55, 90]) { isiOk(ctx, x + d - 34, 90, x + d, 206, TC.konum, p * 5); if (i) { const k = e(0.2, 0.5); if (k > 0.1) isiOk(ctx, x + d + 4, 200, x + d + 4 + 30 * k, 200 - 100 * k, TC.konum, p * 5, 2.4); } else for (let j = 0; j < 2; j++) disk(ctx, x + d, 224 + 60 * ((p * 3 + j / 2) % 1), 4, TC.ivme); } m(ctx, 1, ad, x + 55, 334, i ? TC.cizgi : TC.soluk, "center", 17); }); } else { const G = grafik(ctx, { x: 66, y: 80, w: 272, h: 226 }, { x: [0, 33], y: [15, 46], xs: [10, 20, 30], ys: [20, 29, 42], xAd: "*t* (dk)", yAd: "*T* (°C)", renk: TC.kuvvet }), s = Math.max(30 * e(0, 0.75), 0.2); G.egri((x) => 20 + 22 * (1 - Math.exp(-x / 30)) / (1 - Math.exp(-1)), 0, s, TC.ivme, 4.5); G.egri((x) => 20 + 9 * (1 - Math.exp(-x / 30)) / (1 - Math.exp(-1)), 0, s, TC.cizgi, 4.5); m(ctx, 1, "siyah", G.X(13), G.Y(36), TC.ivme, "right", 17); m(ctx, 1, "parlak", G.X(22), G.Y(24), TC.cizgi, "left", 17); } satir(ctx, e, f === "kutu" ? [["Siyah yüzey ışımayı", TC.ivme, 0], ["soğurur.", TC.ivme, 0], ["Parlak yüzey çoğunu", TC.cizgi, 3], ["yansıtır.", TC.cizgi, 3]] : [["30 dakikada", 0, 0], ["siyah: +22 °C", TC.ivme, 4], ["parlak: +9 °C", 0, 4], ["Yazın açık renk", TC.konum, 5.5], ["giymek bu yüzden iyi.", TC.konum, 5.5]], 366, 125);
}
