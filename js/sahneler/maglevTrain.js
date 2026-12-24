// `maglevTrain` (12. sınıf Madde ve Doğası, Maarif: manyetik kaldırmalı tren; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 2.6, y1 = y) => { if (Math.hypot(x1 - x0, y1 - y) > 3) { const L = Math.hypot(x1 - x0, y1 - y), n = [-(y1 - y) / L, (x1 - x0) / L]; kalem(ctx, Array.from({ length: 81 }, (_, i) => { const s = (L * i) / 80, q = -A * Math.sin(PI2 * (s / lam - faz)); return [x0 + ((x1 - x0) * i) / 80 + n[0] * q, y + ((y1 - y) * i) / 80 + n[1] * q]; }), renk, kal); } };
const kutuY = (ctx, x, y, en, boy, renk, ad, bo = 16) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: bo, ag: 700 }); };
const top = (ctx, x, y, r, renk, ad, bo = 16) => { disk(ctx, x, y, r, renk); if (ad) yazi(ctx, ad, x, y + 1, { hiza: "center", boyut: bo, ag: 700, renk: "#0B2347" }); };
const ampulC = (ctx, x, y, a) => { if (a > 0.02) { ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fillStyle = alfaRenk(GUNES, 0.35 * a); ctx.fill(); } daire(ctx, x, y, 18, a > 0.3 ? GUNES : TC.soluk, 3); kalem(ctx, [[x - 6, y + 8], [x - 4, y - 6], [x + 4, y - 6], [x + 6, y + 8]], a > 0.3 ? GUNES : TC.soluk, 2.2); };
export const fazlar = [{ name: "kaldir", duration: 7 }, { name: "it", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const I = f === "it", x = I ? 20 + ((sn * 30) % 60) : 70, y = 232 - 16 * (I ? 1 : e(0.1, 0.4)); kalem(ctx, [[14, 270], [345, 270]], TC.cizgi, 4); for (let i = 0; i < 6; i++) { const n = I ? (i + Math.floor(sn * 2)) % 2 : 0, c = n ? TC.kuvvet : MAV; kutucuk(ctx, 18 + 55 * i, 274, 46, 26, c, 0.45, 2.4); yazi(ctx, n ? "N" : "S", 41 + 55 * i, 288, { hiza: "center", boyut: 15, ag: 700 }); } dolu(ctx, [[x, y], [x, y - 70], [x + 170, y - 70], [x + 220, y - 20], [x + 220, y]], TC.hiz, 0.3); kalem(ctx, [[x, y], [x, y - 70], [x + 170, y - 70], [x + 220, y - 20], [x + 220, y], [x, y]], TC.hiz, 3.2); for (let i = 0; i < 4; i++) kutucuk(ctx, x + 16 + 36 * i, y - 56, 24, 20, TC.cizgi, 0.3, 2); for (const q of [40, 110, 180]) { ok(ctx, x + q, y + 34, x + q, y + 4, YESIL, 3.4); } if (I) ok(ctx, x + 224, y - 34, x + 268, y - 34, TC.konum, 4.6);
  satir(ctx, e, I ? [["Yoldaki bobinlerin", MAV, 0], ["kutupları sırayla", MAV, 0], ["değişir.", MAV, 0], ["Öndeki çeker, arkadaki", TC.konum, 3], ["iter: tren hızlanır.", TC.konum, 3]] : [["Trendeki süper iletken", TC.hiz, 0], ["mıknatıslar treni", TC.hiz, 0], ["yoldan kaldırır.", YESIL, 1.5], ["Tekerlek sürtünmesi", 0, 3.5], ["kalkar.", 0, 3.5]], 356, 110);
}
