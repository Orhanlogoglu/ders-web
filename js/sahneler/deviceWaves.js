// `deviceWaves` (12. sınıf Dalgalar, Maarif: cihazların kullandığı dalgalar; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "mekanik", duration: 7 }, { name: "em", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const M = f === "mekanik", L = M ? [["ultrason", 1], ["sonar", 1]] : [["radar", 1], ["radyo teleskobu", 1], ["MR", 1], ["X-ray", 1], ["tomografi", 1], ["metal dedektörü", 1]]; const T = [["Mekanik dalga", 90, TC.hiz], ["Elektromanyetik dalga", 262, TC.konum]]; T.forEach(([a, x, c], i) => { kutucuk(ctx, x - 78, 66, 156, 40, c, M === !i ? 0.5 : 0.15, 2.8); yazi(ctx, a, x, 86, { hiza: "center", boyut: 13, ag: 700 }); }); const U = (a, i, x, c, g) => saydam(ctx, g, () => { kutucuk(ctx, x - 70, 122 + 36 * i, 140, 28, c, 0.2, 2); yazi(ctx, a, x, 136 + 36 * i, { hiza: "center", boyut: 15, ag: 700 }); }); ["ultrason", "sonar"].forEach((a, i) => U(a, i, 90, TC.hiz, M ? e(0.1 + 0.2 * i, 0.25 + 0.2 * i) : 1)); if (!M) L.forEach(([a], i) => U(a, i, 262, TC.konum, e(0.04 + 0.11 * i, 0.14 + 0.11 * i)));
  satir(ctx, e, M ? [["Ultrason ve sonar", TC.hiz, 0], ["ses dalgası kullanır.", TC.hiz, 0], ["Ses mekanik dalgadır:", 0, 2.5], ["ortam ister.", 0, 2.5]] : [["Ötekiler:", TC.konum, 0], ["elektromanyetik dalga", TC.konum, 0], ["ya da alan kullanır.", TC.konum, 0], ["Radyo dalgaları uzaydan", 0, 3.5], ["bile gelir: ortam", 0, 3.5], ["gerekmez.", 0, 3.5]], 356, 104);
}
