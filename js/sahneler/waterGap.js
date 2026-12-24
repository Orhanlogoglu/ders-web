// `waterGap` (12. sınıf Dalgalar, Maarif: aralıktan geçen su dalgası; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "genis", duration: 7 }, { name: "dar", duration: 7 }, { name: "frekans", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const kisa = f === "frekans" && p > 0.45, lam = f === "frekans" ? (kisa ? 24 : 54) : 28, g = f === "genis" ? 140 : f === "dar" ? 30 : 60; aralikDalga(ctx, { x: 150, yc: 195, g, lam, faz: (sn * 40 / lam) % 1 }); olcuDusey(ctx, 132, 195 - g / 2, 195 + g / 2, TC.konum);
  satir(ctx, e, { genis: [["Geniş aralık", TC.konum, 0], ["Dalga hemen hemen", 0, 1], ["düz geçer.", 0, 1], ["Yalnızca kenarlarda", 0, 3], ["biraz bükülür.", 0, 3]], dar: [["Dar aralık", TC.konum, 0], ["(dalga boyu kadar)", TC.konum, 0], ["Dalga yarım çember", YESIL, 2], ["gibi her yöne yayılır:", YESIL, 2], ["kırınım.", YESIL, 2]], frekans: [["Aralık aynı.", 0, 0], ["Düşük frekans:", TC.hiz, 0.6], ["uzun dalga, çok yayılır.", TC.hiz, 0.6], ["Yüksek frekans:", TC.kuvvet, 4], ["kısa dalga, az yayılır.", TC.kuvvet, 4]] }[f], 356, 110);
}
