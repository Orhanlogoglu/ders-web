// `iceMath` (9. sınıf Isıl Denge: buzlu su hesabı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "erit", duration: 9 }, { name: "kalan", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kalan", q = e(0.1, 0.5), W1 = 320, o = W1 / 5000; m(ctx, 1, "200 g su 25 °C → 0 °C: 5000 cal", 24, 92, TC.hiz, "left", 16); kutucuk(ctx, 24, 108, W1 * (K ? 1 : Math.max(q, 0.01)), 40, TC.hiz, 0.4); const r = K ? 1 : e(0.55, 0.85); m(ctx, r, "40 g buzu eritmek: 3200 cal", 24, 184, TC.cizgi, "left", 16); if (r > 0.02) kutucuk(ctx, 24, 200, 3200 * o * r, 40, TC.cizgi, 0.3); if (K) { m(ctx, 1, "kalan: 1800 cal", 24 + 3200 * o, 262, TC.konum, "left", 16); kutucuk(ctx, 24 + 3200 * o, 200, Math.max(1800 * o * q, 2), 40, TC.konum, 0.5); bardak(ctx, 60, 344, 110, 62, 46, TC.hiz, 0.35); m(ctx, 1, "240 g su", 115, 320, TC.cizgi, "center", 16); } satir(ctx, e, K ? [["Kalan ısı 240 g suyu", 0, 0], ["ısıtır:", 0, 0], ["1800 / 240 = 7,5", 0, 3], ["*T* = 7,5 °C", TC.konum, 4]] : [["Önce: buz biter mi?", TC.konum, 0], ["Suyun verebileceği:", 0, 1], ["200 · 1 · 25 = 5000", TC.hiz, 1], ["Buzun istediği:", 0, 4], ["40 · 80 = 3200", 0, 4], ["Yeter: buz biter.", TC.konum, 5.5]], 372, 115); calNot(ctx);
}
