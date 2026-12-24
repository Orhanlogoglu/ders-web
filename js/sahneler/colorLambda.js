// `colorLambda` (12. sınıf Dalgalar, Maarif: renklerin dalga boyları; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "dizi", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const A = ["kırmızı", "turuncu", "sarı", "yeşil", "mavi", "mor"], N = [700, 620, 580, 530, 470, 400]; GOKK.forEach((c, i) => { const g = e(0.03 + 0.11 * i, 0.12 + 0.11 * i), yy = 76 + 46 * i; saydam(ctx, g, () => { yazi(ctx, A[i], 16, yy, { renk: c, boyut: 16, ag: 700 }); sin(ctx, 92, 280, yy, 14, N[i] / 11, sn * 0.5, c, 3); yazi(ctx, `${N[i]} nm`, 292, yy, { renk: c, boyut: 16, ag: 700 }); }); });
  satir(ctx, e, [["Kırmızı: dalga boyu", KIR, 0], ["en uzun, frekansı", KIR, 0], ["en küçük", KIR, 0], ["Mor: dalga boyu en", MRR, 4.4], ["kısa, frekansı ve foton", MRR, 4.4], ["enerjisi en büyük", MRR, 4.4]], 374, 104);
}
