// `radioDish` (12. sınıf Dalgalar, Maarif: radyo teleskobu; web'e özel, 2026-12-25).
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
const sin2 = (ctx, x, y0, y1, sn) => kalem(ctx, Array.from({ length: 61 }, (_, i) => { const y = y0 + (y1 - y0) * i / 60; return [x + 8 * Math.sin(PI2 * (y / 44 - sn)), y]; }), TC.hiz, 2.6);
export const fazlar = [{ name: "topla", duration: 8 }, { name: "dizi", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const CN = (x, y, s) => { const L = Array.from({ length: 21 }, (_, i) => { const u = -1 + i / 10; return [x + 62 * s * u, y - 30 * s * u * u]; }); kalem(ctx, L, TC.cizgi, 4); kalem(ctx, [[x, y], [x, y + 46 * s]], TC.cizgi, 5); kalem(ctx, [[x - 40 * s, y - 13 * s], [x, y - 52 * s], [x + 40 * s, y - 13 * s]], TC.soluk, 2); disk(ctx, x, y - 52 * s, 6 * s + 1, TC.konum); }; toprak(ctx, 14, 346, 330); if (f === "topla") { CN(180, 262, 1.5); const z = (sn * 0.5) % 1; for (const q of [-0.8, -0.45, 0.45, 0.8]) { const x = 180 + 93 * q, yy = 262 - 45 * q * q; kalem(ctx, [[x, 64], [x, yy], [180, 184]], alfaRenk(TC.hiz, 0.85), 2.6, { oran: Math.min(1, z * 1.6) }); } } else { for (const x of [60, 180, 300]) CN(x, 284, 0.8); for (const x of [60, 180, 300]) sin2(ctx, x, 70, 230, sn); } for (const [x, y] of [[40, 80], [120, 66], [300, 84], [250, 60], [330, 130]]) disk(ctx, x, y, 2.4, GUNES);
  satir(ctx, e, f === "topla" ? [["Gök cisimlerinin", 0, 0], ["radyo dalgalarını", TC.hiz, 0], ["toplar.", TC.hiz, 0], ["Çanak dalgaları odağa", TC.konum, 2.5], ["yansıtır; alıcı orada.", TC.konum, 2.5], ["Bulutta, gündüz çalışır.", YESIL, 4.5]] : [["Radyo dalgası uzundur:", 0, 0], ["ayrıntı için çok büyük", 0, 0], ["çanak gerekir.", 0, 0], ["Çok sayıda çanak", TC.konum, 2.5], ["birlikte tek dev", TC.konum, 2.5], ["teleskop gibi çalışır.", TC.konum, 2.5]], 356, 104);
}
