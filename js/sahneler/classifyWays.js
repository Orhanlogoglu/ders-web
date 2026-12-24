// `classifyWays` (9. sınıf Isı Aktarım Yolları: sınıflama; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "soru1", duration: 8 }, { name: "soru2", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const I = f === "soru2", K = (x, y, w1, h1, t, c, a = 1) => saydam(ctx, a, () => { kutucuk(ctx, x - w1 / 2, y - h1 / 2, w1, h1, c, 0.2, 3); t.forEach((s, i) => yazi(ctx, s, x, y + (i - (t.length - 1) / 2) * 22, { hiza: "center", boyut: 18, renk: c, ag: 700 })); }), O = (a, x0, y0, x1, y1, s, c, d) => { if (a < 0.05) return; ok(ctx, x0, y0, x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, c, 4); m(ctx, a, s, (x0 + x1) / 2 + d, (y0 + y1) / 2 - 8, c, d > 0 ? "left" : "right", 17); }; const a1 = I ? 1 : e(0.3, 0.5), b1 = I ? 1 : e(0.55, 0.75), a2 = I ? e(0.15, 0.35) : 0, b2 = I ? e(0.45, 0.65) : 0; K(290, 70, 330, 58, ["Madde gerekir mi?"], TC.cizgi); O(a1, 200, 102, 120, 160, "hayır", TC.ivme, -12); K(112, 196, 170, 64, ["IŞIMA", "boşlukta da olur"], TC.ivme, a1); O(b1, 380, 102, 420, 158, "evet", TC.hiz, 14); K(420, 190, 290, 58, ["Madde akıyor mu?"], TC.cizgi, b1); O(a2, 370, 222, 316, 284, "hayır", TC.konum, -12); K(296, 320, 180, 64, ["İLETİM", "tanecik çarpışması"], TC.konum, a2); O(b2, 460, 222, 488, 284, "evet", TC.kuvvet, 14); K(490, 320, 176, 64, ["KONVEKSİYON", "sıvı ve gazlarda"], TC.kuvvet, b2);
}
