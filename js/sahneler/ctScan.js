// `ctScan` (12. sınıf Dalgalar, Maarif: bilgisayarlı tomografi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "don", duration: 8 }, { name: "kesit", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const O = [130, 200], a = sn * 0.8, C = Math.cos(a), N = Math.sin(a); daire(ctx, ...O, 108, TC.cizgi, 3); dolu(ctx, elips(...O, 56, 40), TUR, 0.25); kalem(ctx, elips(...O, 56, 40), TUR, 2.8); disk(ctx, O[0], O[1] + 20, 8, TC.cizgi); disk(ctx, O[0] + 20, O[1] - 8, 7, TC.kuvvet); const K = [O[0] - 96 * C, O[1] - 96 * N]; dolu(ctx, [K, [O[0] + 96 * C - 50 * N, O[1] + 96 * N + 50 * C], [O[0] + 96 * C + 50 * N, O[1] + 96 * N - 50 * C]], TC.hiz, 0.22); disk(ctx, ...K, 11, TC.hiz); yayC(ctx, ...O, 98, a - 0.5, a + 0.5, TC.konum, 8); const z = f === "kesit" ? e(0.05, 0.4) : 0; saydam(ctx, z, () => { kutucuk(ctx, 252, 146, 96, 108, "#0B2347", 0.9, 2.4); kalem(ctx, elips(300, 200, 40, 29), TC.cizgi, 5); disk(ctx, 300, 215, 6, TC.cizgi); disk(ctx, 314, 194, 6, TC.soluk); });
  satir(ctx, e, f === "don" ? [["X ışını tüpü ve", TC.hiz, 0], ["dedektörler hastanın", TC.konum, 0], ["çevresinde döner.", TC.konum, 0], ["Yüzlerce yönden", 0, 3], ["ölçüm alınır.", 0, 3]] : [["Bilgisayar ölçümleri", 0, 0], ["birleştirir:", 0, 0], ["vücudun kesiti.", YESIL, 2], ["Organlar üst üste", 0, 3], ["binmez.", 0, 3]], 366, 116);
}
