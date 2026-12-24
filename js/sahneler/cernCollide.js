// `cernCollide` (12. sınıf Madde ve Doğası, Maarif: CERN'de çarpıştırma; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "hizlan", duration: 6 }, { name: "carp", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "hizlan") { const a = sn * (0.8 + 2.2 * p); daire(ctx, 180, 200, 108, TC.hiz, 6); top(ctx, 180 + 108 * Math.cos(a), 200 + 108 * Math.sin(a), 10, TC.kuvvet, "p", 13); top(ctx, 180 + 108 * Math.cos(-a), 200 - 108 * Math.sin(a), 10, TC.konum, "p", 13); kutucuk(ctx, 270, 180, 36, 40, MAV, 0.5, 2.6); m(ctx, 1, "27 km'lik halka", 180, 200, TC.cizgi, "center", 17); m(ctx, 1, "algılayıcı", 224, 236, MAV, "center", 15); }
  else { const u = Math.min(1, p / 0.3); daire(ctx, 180, 200, 60, MAV, 2.4); daire(ctx, 180, 200, 104, MAV, 2.4); if (u < 1) { top(ctx, 20 + 150 * u, 200, 12, TC.kuvvet, "p", 14); top(ctx, 340 - 150 * u, 200, 12, TC.konum, "p", 14); } else { const k = Math.min(1, (p - 0.3) / 0.35); [[0.3, 1, YES], [1.1, -1, TUR], [1.9, 1.4, MOR], [2.7, -0.7, SAR], [3.6, 0.8, TC.hiz], [4.4, -1.2, KIR], [5.3, 0.5, YES], [5.9, -0.9, TC.cizgi]].forEach(([a, b, c]) => kalem(ctx, Array.from({ length: 20 }, (_, i) => { const r = (i / 19) * 118 * k; return [180 + r * Math.cos(a + (b * r) / 260), 200 + r * Math.sin(a + (b * r) / 260)]; }), c, 3)); } }
  satir(ctx, e, f === "hizlan" ? [["CERN'de protonlar", TC.kuvvet, 0], ["ışık süratine çok yakın", 0, 0], ["süratle döner.", 0, 0], ["Zıt yönde iki demet", TC.konum, 3], ["vardır.", TC.konum, 3]] : [["Çarpışma enerjisinden", TC.konum, 0], ["yeni parçacıklar doğar.", TC.konum, 0], ["Algılayıcı izlerini", MAV, 3], ["kaydeder.", MAV, 3], ["Higgs bozonu böyle", YESIL, 5], ["bulundu (2012).", YESIL, 5]], 352, 110);
}
