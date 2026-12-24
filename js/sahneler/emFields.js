// `emFields` (12. sınıf Dalgalar, Maarif: elektrik ve manyetik alan; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "alan", duration: 9 }, { name: "foton", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const X = (i) => 30 + 7.2 * i, F = (i) => Math.sin(PI2 * (i / 20 - sn * 0.35)), E1 = Array.from({ length: 43 }, (_, i) => [X(i), 195 - 72 * F(i)]), B1 = Array.from({ length: 43 }, (_, i) => [X(i) - 34 * F(i), 195 + 34 * F(i)]); kalem(ctx, [[20, 195], [346, 195]], TC.cizgi, 2.2); for (let i = 0; i < 43; i += 2) { kalem(ctx, [[X(i), 195], E1[i]], alfaRenk(TC.kuvvet, 0.5), 1.6); kalem(ctx, [[X(i), 195], B1[i]], alfaRenk(TC.konum, 0.5), 1.6); } kalem(ctx, B1, TC.konum, 3.4); kalem(ctx, E1, TC.kuvvet, 3.4); ok(ctx, 280, 312, 340, 312, YESIL, 4.5); m(ctx, 1, "ilerleme yönü", 270, 312, YESIL, "right", 16); m(ctx, 1, "*E*", 36, 100, TC.kuvvet); m(ctx, 1, "*B*", 60, 262, TC.konum);
  satir(ctx, e, f === "alan" ? [["*E*: elektrik alan", TC.kuvvet, 0], ["*B*: manyetik alan", TC.konum, 0.6], ["İkisi birbirine ve", 0, 2], ["ilerleme yönüne diktir:", 0, 2], ["enine dalga.", YESIL, 3.5]] : [["Yük taşımaz: alanda", 0, 0], ["sapmaz.", 0, 0], ["Ortam gerekmez.", YESIL, 2], ["Boşlukta sürati", 0, 3], ["*c* = 3·10⁸ m/s", YESIL, 3]], 360, 112);
}
