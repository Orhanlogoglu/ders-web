// `filterLight` (12. sınıf Dalgalar, Maarif: renk filtreleri; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "tek", duration: 6 }, { name: "sari", duration: 7 }, { name: "iki", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [KIR, YES, MAV], F1 = f === "sari" ? ["sarı", SAR, [0, 1]] : ["kırmızı", KIR, [0]], z = e(0.1, 0.5), I2 = f === "iki"; C.forEach((c, i) => { const y = 160 + 34 * i; kalem(ctx, [[20, y], [124, y]], c, 5); if (F1[2].includes(i)) kalem(ctx, [[146, y], [I2 ? 226 : 330, y]], c, 5, { oran: z }); }); const F = (x, ad, c) => { kutucuk(ctx, x, 120, 20, 150, c, 0.6, 2.6); m(ctx, 1, ad, x + 10, 292, c, "center", 16); }; F(125, F1[0], F1[1]); if (I2) F(228, "mavi", MAV); if (I2) m(ctx, e(0.5, 0.7), "karanlık", 300, 194, TC.soluk, "center", 17); m(ctx, 1, "beyaz ışık", 20, 128, TC.cizgi, "left", 16);
  satir(ctx, e, { tek: [["Kırmızı filtre", KIR, 0], ["yalnızca kırmızıyı", KIR, 1.5], ["geçirir.", KIR, 1.5]], sari: [["Sarı filtre", SAR, 0], ["kırmızıyı ve yeşili", SAR, 1.5], ["geçirir.", SAR, 1.5], ["Mavi soğurulur.", MAV, 3]], iki: [["Kırmızı filtreden", KIR, 0], ["çıkan ışık mavi", 0, 1.5], ["filtrede soğurulur.", 0, 1.5], ["Işık kalmaz.", TC.soluk, 3.5]] }[f], 360, 130);
}
