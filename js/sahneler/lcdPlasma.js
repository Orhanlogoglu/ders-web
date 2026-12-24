// `lcdPlasma` (12. sınıf Dalgalar, Maarif: LCD ve plazma ekran; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "acik", duration: 7 }, { name: "kapali", duration: 7 }, { name: "plazma", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "plazma") { ["#FF3B30", "#30D158", "#2F6BFF"].forEach((c, i) => { const x = 40 + 104 * i, z = 0.4 + 0.6 * Math.abs(Math.sin(sn * 2 + i)); kutucuk(ctx, x, 150, 92, 100, TC.cizgi, 0.06, 2.6); kutucuk(ctx, x + 6, 236, 80, 10, c, 0.9, 1.6); for (let j = 0; j < 6; j++) disk(ctx, x + 18 + 28 * (j % 3), 178 + 26 * Math.floor(j / 3), 4, MRR); for (let j = 0; j < 3; j++) ok(ctx, x + 20 + 26 * j, 144, x + 20 + 26 * j, 144 - 52 * z, c, 3.4); }); m(ctx, 1, "gaz + gerilim → morötesi", 190, 282, MRR, "center", 16); m(ctx, 1, "fosfor → renkli ışık", 190, 310, YESIL, "center", 16); }
  else { const A = f === "acik", z = e(0.05, 0.55); kutuY(ctx, 16, 110, 34, 180, GUNES, ""); m(ctx, 1, "arka ışık", 50, 310, GUNES, "center", 15); const F = (x, d, ad, dy) => { kutucuk(ctx, x, 110, 18, 180, TC.hiz, 0.15, 2.4); for (let i = 0; i < 6; i++) kalem(ctx, d ? [[x + 9, 118 + 28 * i], [x + 9, 138 + 28 * i]] : [[x + 2, 128 + 28 * i], [x + 16, 128 + 28 * i]], TC.hiz, 2.4); m(ctx, 1, ad, x + 9, dy, TC.hiz, "center", 15); }; F(92, 1, "süzgeç", 92); F(262, 0, "süzgeç", 92); for (let i = 0; i < 6; i++) { const a = A ? (Math.PI / 2) * (1 - i / 5) : 0; const x = 132 + 20 * i; kalem(ctx, [[x - 9 * Math.cos(a), 200 - 9 * Math.sin(a)], [x + 9 * Math.cos(a), 200 + 9 * Math.sin(a)]], YES, 5); } m(ctx, 1, "sıvı kristal", 184, 310, YES, "center", 15); ok(ctx, 52, 164, 90, 164, GUNES, 4); kalem(ctx, [[112, 164], [112 + 148 * z, 164]], GUNES, 4); if (A && z >= 1) ok(ctx, 282, 164, 342, 164, GUNES, 4); if (!A && z >= 1) m(ctx, 1, "koyu", 316, 164, TC.soluk, "center", 17); }
  satir(ctx, e, { acik: [["Arka ışık birinci", 0, 0], ["süzgeçte kutuplanır.", 0, 0], ["Burulmuş kristaller", YES, 2.5], ["ışığı döndürür: ikinci", YES, 2.5], ["süzgeçten geçer.", YES, 2.5]], kapali: [["Gerilim verilince", 0, 0], ["kristaller hizalanır.", YES, 0], ["Işık dönmez, ikinci", 0, 2.5], ["süzgeçte kalır:", 0, 2.5], ["piksel koyu.", TC.soluk, 4]], plazma: [["Her hücre kendi ışığını", 0, 0], ["üretir.", 0, 0], ["Arka ışık gerekmez.", YESIL, 2.5]] }[f], 362, 104);
}
