// `sonarMap` (12. sınıf Dalgalar, Maarif: sonar ile derinlik; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "dip", duration: 8 }, { name: "suru", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const D = 210, X = f === "dip" ? 130 : 210, d = f === "dip" ? D : D / 2, z = Math.min(p / 0.7, 1), k = z < 0.5 ? 2 * z : 2 - 2 * z, y0 = 116; kalem(ctx, [[14, 110], [346, 110]], TC.hiz, 3); const G = [[X - 36, 96], [X + 36, 96], [X + 24, 114], [X - 24, 114], [X - 36, 96]]; dolu(ctx, G, TC.cizgi, 0.3); kalem(ctx, G, TC.cizgi, 2.8); toprak(ctx, 14, 346, y0 + D); const B = (x, y) => { kalem(ctx, [[x - 9, y], [x, y - 5], [x + 9, y], [x, y + 5], [x - 9, y], [x - 15, y - 5], [x - 15, y + 5], [x - 9, y]], TC.konum, 2); }; if (f === "suru") for (let i = 0; i < 7; i++) B(180 + 24 * (i % 4), y0 + D / 2 + 8 + 14 * (i % 2) + (i > 3 ? 14 : 0)); const y = y0 + d * k; for (let i = 0; i < 3; i++) { const u = y - (z < 0.5 ? 1 : -1) * 10 * i; if (z < 1 && u > y0) yayC(ctx, X, u - (z < 0.5 ? 26 : -26), 28, z < 0.5 ? 0.9 : -2.24, z < 0.5 ? 2.24 : -0.9, z < 0.5 ? TC.hiz : TC.konum, 3); } m(ctx, 1, `${ond(0.4 * (f === "dip" ? 1 : 0.5) * z, 2)} s`, X, 76, TC.konum, "center");
  satir(ctx, e, f === "dip" ? [["Ses suda 1500 m/s", TC.hiz, 0], ["Yankı 0,4 s'de döndü.", TC.konum, 3.5], ["*d* = *v*·*t* / 2", YESIL, 4.6], ["= 1500 · 0,4 / 2", YESIL, 4.6], ["= 300 m", YESIL, 5.2]] : [["Balık sürüsünün", TC.konum, 0], ["yankısı 0,2 s'de döndü.", TC.konum, 3.5], ["*d* = 1500 · 0,2 / 2", YESIL, 4.6], ["= 150 m", YESIL, 5.2]], 360, 116);
}
