// `harborWaves` (12. sınıf Dalgalar, Maarif: limana giren dalgalar; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "kisa", duration: 7 }, { name: "uzun", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const u = f === "uzun", lam = u ? 76 : 14, g = 58; aralikDalga(ctx, { x: 140, yc: 195, g, lam, faz: (sn * 34 / lam) % 1 }); const T = (x, y, c) => { const d = 0; kalem(ctx, [[x - 20, y + d], [x + 20, y + d], [x + 13, y + 11 + d], [x - 13, y + 11 + d], [x - 20, y + d]], c, 2.6); kalem(ctx, [[x, y + d], [x, y - 24 + d], [x + 14, y - 6 + d], [x, y - 6 + d]], c, 2.2); }; const c1 = u ? TC.kuvvet : YESIL; T(230, 96, c1); T(225, 296, c1); T(300, 190, TC.kuvvet); m(ctx, 1, "mendirek", 134, 348, TC.ivme, "center", 16);
  satir(ctx, e, u ? [["60 m'lik dalgalar", TC.hiz, 0], ["girişten (30 m) uzun:", 0, 1], ["köşelere kadar yayılır.", TC.kuvvet, 2], ["Bütün tekneler sallanır.", TC.kuvvet, 3]] : [["10 m'lik dalgalar", TC.hiz, 0], ["girişten (30 m) kısa:", 0, 1], ["düz geçer.", 0, 2], ["Köşedeki tekneler", YESIL, 3], ["sakin suda kalır.", YESIL, 3]], 352, 116);
}
