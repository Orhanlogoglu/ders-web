// `spectrumShort` (12. sınıf Dalgalar, Maarif: spektrumun kısa dalgaları; web'e özel, 2026-12-25).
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
const sinD = (ctx, x0, x1, y, sn, renk = TC.konum, lam = 24) => { kalem(ctx, Array.from({ length: 61 }, (_, i) => { const x = x0 + (x1 - x0) * i / 60; return [x, y - 6 * Math.sin(PI2 * ((x - x0) / lam - sn))]; }), renk, 2.6); };
const gunesD = (ctx, x, y) => gunes(ctx, x, y, 20);
const AD = ["radyo", "mikro", "kızıl", "ışık", "mor", "X", "gama"], RK = [TC.cizgi, TC.cizgi, "#FF7468", "#7BE495", "#C39BFF", "#6FE3FF", "#FFE27A"];
const tayf = (ctx, s, sn) => { AD.forEach((a, i) => { const x = 18 + 47 * i, v = i === s; kutucuk(ctx, x, 70, 45, 40, RK[i], v ? 0.65 : 0.14, v ? 3.2 : 1.6); yazi(ctx, a, x + 22.5, 90, { hiza: "center", boyut: 14, ag: 700, renk: v ? TC.cizgi : TC.soluk }); }); const lam = [150, 100, 66, 44, 30, 18, 10][s]; kirp(ctx, 18, 120, 330, 80, () => kalem(ctx, Array.from({ length: 331 }, (_, i) => [18 + i, 160 - 28 * Math.sin(PI2 * (i / lam - sn * 0.6))]), RK[s], 2.8)); };
export const fazlar = [{ name: "gorunur", duration: 8 }, { name: "mor", duration: 8 }, { name: "x", duration: 8 }, { name: "gama", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; const V = {gorunur: 3,mor: 4,x: 5,gama: 6}[f]; tayf(ctx, V, sn);
  if (f === "gorunur") { GOKK.forEach((c, i) => { ctx.fillStyle = alfaRenk(c, 0.75); ctx.fillRect(40 + 46 * i, 240, 46.5, 50); }); yazi(ctx, "700 nm", 40, 312, { renk: KIR, boyut: 16, ag: 700 }); yazi(ctx, "400 nm", 316, 312, { renk: MRR, boyut: 16, ag: 700, hiza: "right" }); }
  if (f === "mor") { gunesD(ctx, 80, 270); for (let i = 0; i < 3; i++) sinD(ctx, 120, 226, 246 + 22 * i, sn, MRR, 18); insan(ctx, 270, 330, { renk: TC.cizgi, s: 1.3 }); }
  if (f === "x") { for (let i = 0; i < 4; i++) sinD(ctx, 40, 130, 236 + 26 * i, sn, TC.hiz, 9); const E = [[170, 232], [200, 232], [206, 330], [164, 330]]; dolu(ctx, E, TC.cizgi, 0.15); kalem(ctx, [...E, E[0]], TC.cizgi, 2.4); kalem(ctx, [[185, 236], [185, 326]], TC.cizgi, 9); kutucuk(ctx, 262, 226, 30, 110, TC.cizgi, 0.5, 2.4); kalem(ctx, [[277, 236], [277, 326]], "#0B2347", 8); }
  if (f === "gama") { for (let i = 0; i < 7; i++) disk(ctx, 100 + 13 * Math.cos(i * 0.9) * (i ? 1 : 0), 280 + 13 * Math.sin(i * 0.9) * (i ? 1 : 0), 9, i % 2 ? TC.kuvvet : TC.cizgi); sinD(ctx, 130, 250, 280, sn, GUNES, 8); kutuY(ctx, 262, 226, 34, 110, TC.soluk, ""); yazi(ctx, "kurşun", 279, 350, { hiza: "center", boyut: 15, renk: TC.soluk, ag: 700 }); }
  satir(ctx, e, {gorunur: [["Görünür ışık", YES, 0], ["Gözün algıladığı", 0, 1], ["dar bölge", 0, 1], ["Kırmızı: en uzun", KIR, 2.5], ["Mor: en kısa", MRR, 3.2]], mor: [["Morötesi", MRR, 0], ["Güneş'ten gelir.", 0, 1], ["Azı D vitamini üretir,", YESIL, 2.5], ["fazlası cildi yakar.", TC.kuvvet, 2.5], ["Mikrop öldürür,", 0, 4], ["sahte parayı gösterir.", 0, 4]], x: [["X ışınları", TC.hiz, 0], ["1895: Röntgen buldu.", 0, 1], ["Etten geçer, kemikte", 0, 2.5], ["daha çok soğurulur.", 0, 2.5], ["Röntgen, tomografi,", TC.konum, 4], ["bagaj taraması", TC.konum, 4]], gama: [["Gama ışınları", GUNES, 0], ["Çekirdekten yayılır.", 0, 1], ["Frekansı ve enerjisi", TC.kuvvet, 2.5], ["en büyük ışınım", TC.kuvvet, 2.5], ["Kanser tedavisi,", TC.konum, 4], ["alet mikropsuzlaştırma", TC.konum, 4]]}[f], 362, 90);
}
