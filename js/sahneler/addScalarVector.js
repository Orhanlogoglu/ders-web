// `addScalarVector` (9. sınıf Skaler ve Vektörel Nicelikler: toplama farkı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "skaler", duration: 6 }, { name: "ayni", duration: 7 }, { name: "zit", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "skaler") { [[90, "2 kg", 26], [190, "3 kg", 32]].forEach(([x, t, r], i) => { const g = e(0.15 * i, 0.15 * i + 0.12); saydam(ctx, g, () => { kutucuk(ctx, x - r, 250 - 2 * r, 2 * r, 2 * r, TC.konum, 0.35, 3); }); m(ctx, g, t, x, 251 - r, TC.cizgi, "center"); }); kalem(ctx, [[40, 252], [330, 252]], TC.cizgi, 3); m(ctx, e(0.5, 0.65), "= 5 kg", 250, 220, TC.konum, "left", 24); } else { const Z = f === "zit", K = { x: Z ? 170 : 70, y: 170, b: 38 }; kutucuk(ctx, K.x - 44, 146, 44, 48, TC.cizgi, 0.2, 3); vek(ctx, K, [0, 0.25], [3, 0], TC.hiz, "3 N", { q: e(0, 0.15) }); if (Z) vek(ctx, { ...K, x: K.x - 44 }, [0, 0], [-2, 0], TC.ivme, "2 N", { q: e(0.15, 0.3), yan: -1 }); else vek(ctx, K, [0, -0.35], [2, 0], TC.ivme, "2 N", { q: e(0.15, 0.3), yan: -1 }); vek(ctx, { ...K, y: 290 }, [0, 0], [Z ? 1 : 5, 0], TC.konum, Z ? "1 N" : "5 N", { q: e(0.5, 0.7), kal: 7 }); } satir(ctx, e, { skaler: [["Skaler toplama:", TC.konum, 0], ["2 kg + 3 kg = 5 kg", 0, 3], ["Her zaman aynı", TC.hiz, 4.6], ["sonuç", TC.hiz, 4.6]], ayni: [["Kuvvetler aynı yönde:", TC.konum, 0], ["3 N + 2 N", 0, 2], ["= 5 N, sağa", TC.konum, 4]], zit: [["Kuvvetler zıt yönde:", TC.konum, 0], ["3 N − 2 N", 0, 2], ["= 1 N, sağa", TC.konum, 4], ["Vektörde yön sonucu", TC.hiz, 5.4], ["değiştirir.", TC.hiz, 5.4]] }[f], 372, 110);
}
