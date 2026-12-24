// `pathDifference` (12. sınıf Dalgalar, Maarif: yol farkı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "dal", duration: 7 }, { name: "dugum", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const d = f === "dal", K1 = [60, 110], K2 = [60, 280], P = d ? [310, 246] : [310, 222], z = e(0.05, 0.4), L = (K, c) => kalem(ctx, [K, P], c, 3, { oran: z }); L(K1, TC.hiz); L(K2, YES); disk(ctx, ...K1, 7, TC.hiz); disk(ctx, ...K2, 7, YES); disk(ctx, ...P, 8, d ? TC.konum : TC.kuvvet); m(ctx, 1, "K₁", 38, 100, TC.hiz, "center"); m(ctx, 1, "K₂", 38, 300, YES, "center"); m(ctx, 1, "P", 332, P[1], TC.cizgi, "center"); m(ctx, z, d ? "4*λ*" : "3,5*λ*", 196, d ? 150 : 140, TC.hiz, "center", 20); m(ctx, z, "3*λ*", 190, d ? 288 : 280, YES, "center", 20);
  satir(ctx, e, d ? [["Yol farkı:", 0, 1], ["4*λ* − 3*λ* = *λ*", TC.konum, 2], ["Tam kat: iki dalga", 0, 3], ["tepe tepeye varır.", 0, 3], ["P bir dal noktasıdır.", TC.konum, 4]] : [["Yol farkı:", 0, 1], ["3,5*λ* − 3*λ* = *λ*/2", TC.kuvvet, 2], ["Yarım kat: tepe,", 0, 3], ["çukurla buluşur.", 0, 3], ["P bir düğümdür.", TC.kuvvet, 4]], 362, 116);
}
