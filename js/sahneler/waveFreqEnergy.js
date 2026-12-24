// `waveFreqEnergy` (12. sınıf Dalgalar, Maarif: dalga boyu, frekans ve enerji; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "uzun", duration: 6 }, { name: "kisa", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const K = f === "kisa"; m(ctx, 1, "uzun dalga", 20, 72, KIR, "left", 17); sin(ctx, 20, 340, 120, 30, 107, sn * 0.4, KIR, 3.4); if (K) { m(ctx, 1, "kısa dalga", 20, 178, MRR, "left", 17); sin(ctx, 20, 340, 226, 30, 36, sn * 1.2, MRR, 3.4); } const B = (y, v, c, ad) => { yazi(ctx, ad, 20, y, { renk: TC.cizgi, boyut: 16, ag: 700 }); kutucuk(ctx, 100, y - 9, 220 * v, 18, c, 0.5, 1.8); }; if (K) { const z = e(0.2, 0.5); B(296, z * 0.95, MRR, "frekans"); B(328, z * 0.95, MRR, "enerji"); } else { B(296, 0.32, KIR, "frekans"); B(328, 0.32, KIR, "enerji"); }
  satir(ctx, e, K ? [["Dalga boyu 3 kat kısa:", MRR, 0], ["frekans 3 kat büyük,", MRR, 1.5], ["foton enerjisi de", MRR, 2.5], ["3 kat büyük.", MRR, 2.5], ["Enerji frekansla", YESIL, 4.2], ["doğru orantılıdır.", YESIL, 4.2]] : [["Boşlukta hepsinin", 0, 0], ["sürati aynı:", 0, 0], ["*c* = *λ*·*f*", TC.konum, 2], ["Uzun dalga,", KIR, 3], ["küçük frekans", KIR, 3]], 358, 104);
}
