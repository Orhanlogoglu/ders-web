// `skyBlue` (12. sınıf Dalgalar, Maarif: gökyüzünün rengi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "gunduz", duration: 7 }, { name: "aksam", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const G = f === "gunduz", z = e(0.05, 0.4); kirp(ctx, 8, 50, 336, 330, () => { yayC(ctx, 180, 760, 440, 3.9, 5.5, YES, 4); yayC(ctx, 180, 760, 560, 3.9, 5.5, alfaRenk(TC.hiz, 0.6), 2); }); if (G) { gunes(ctx, 180, 84, 18); kalem(ctx, [[180, 112], [180, 316]], TC.cizgi, 4, { oran: z }); for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = 214 + 14 * i; if (z > 0.5) ok(ctx, 180, y, 180 + s * 70, y + 20 - 8 * i, MAV, 2.8); } } else { gunes(ctx, 26, 296, 14); kalem(ctx, [[48, 292], [180, 312]], TC.cizgi, 4, { oran: z }); for (let i = 0; i < 4; i++) if (z > 0.5) ok(ctx, 66 + 22 * i, 294 + 3 * i, 72 + 24 * i, 236 + 3 * i, MAV, 2.6); kalem(ctx, [[110, 301], [180, 312]], KIR, 5, { oran: e(0.4, 0.6) }); } insan(ctx, 180, 322, { renk: TC.cizgi, s: 0.7 });
  satir(ctx, e, G ? [["Hava, kısa dalga boylu", 0, 0], ["maviyi daha çok saçar.", MAV, 1], ["Saçılan mavi her", MAV, 3], ["yönden gelir:", MAV, 3], ["gökyüzü mavi.", MAV, 3]] : [["Gün batarken ışık", 0, 0], ["havada uzun yol alır.", 0, 0], ["Mavi yolda saçılır,", MAV, 2.5], ["bize kırmızı kalır.", KIR, 3.5]], 358, 116);
}
