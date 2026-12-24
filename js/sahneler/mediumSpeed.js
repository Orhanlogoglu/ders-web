// `mediumSpeed` (12. sınıf Dalgalar, Maarif: ortamda sürat ve dalga boyu; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "cam", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  dolu(ctx, [[150, 90], [260, 90], [260, 300], [150, 300]], TC.hiz, 0.28); kalem(ctx, [[150, 90], [260, 90], [260, 300], [150, 300], [150, 90]], TC.hiz, 2.6); m(ctx, 1, "cam", 205, 112, TC.hiz, "center", 17); const L1 = 48, L2 = 32, v = sn * 0.7, F = (x) => (x < 150 ? x / L1 : x < 260 ? 150 / L1 + (x - 150) / L2 : 150 / L1 + 110 / L2 + (x - 260) / L1); kalem(ctx, Array.from({ length: 325 }, (_, i) => [20 + i, 210 - 36 * Math.sin(PI2 * (F(20 + i) - v))]), TC.konum, 3.6); m(ctx, 1, "boşluk", 80, 320, TC.soluk, "center", 16); m(ctx, 1, "boşluk", 304, 320, TC.soluk, "center", 16);
  satir(ctx, e, [["Camda ışık yavaşlar:", TC.hiz, 0], ["yaklaşık 2·10⁸ m/s", TC.hiz, 0.6], ["Dalga boyu kısalır.", TC.konum, 2.4], ["Frekans değişmez.", YESIL, 3.6], ["Frekansı kaynak,", 0, 4.6], ["sürati ortam belirler.", 0, 4.6]], 358, 112);
}
