// `electronRings` (12. sınıf Madde ve Doğası, Maarif: elektron kırınımı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "halka", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  kutucuk(ctx, 20, 180, 40, 40, TC.hiz, 0.4, 3); m(ctx, 1, "elektron", 20, 160, TC.hiz, "left", 15); kalem(ctx, [[116, 150], [116, 250]], TC.soluk, 6); m(ctx, 1, "folyo", 116, 272, TC.soluk, "center", 15); for (let i = 0; i < 4; i++) disk(ctx, 62 + ((sn * 60 + 14 * i) % 52), 200, 4.5, TC.konum); const O = [250, 200], n = Math.floor(420 * e(0.05, 0.75)); kalem(ctx, elips(...O, 88, 104), TC.cizgi, 3); for (let i = 0; i < n; i++) { const s = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, a = i * 2.39996, R = [0, 32, 32, 56, 56, 78][i % 6] + 7 * (s - 0.5); ctx.beginPath(); ctx.arc(O[0] + 0.85 * R * Math.cos(a), O[1] + R * Math.sin(a), 1.8, 0, 7); ctx.fillStyle = YESIL; ctx.fill(); }
  satir(ctx, e, [["Elektronlar ince", TC.hiz, 0], ["metal folyodan geçer.", TC.hiz, 0], ["Ekranda halkalar", YESIL, 3], ["oluşur: kırınım!", YESIL, 3], ["Yalnız dalgalar", TC.konum, 5.5], ["kırınıma uğrar.", TC.konum, 5.5]], 356, 116);
}
