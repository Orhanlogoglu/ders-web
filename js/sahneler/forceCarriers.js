// `forceCarriers` (12. sınıf Madde ve Doğası, Maarif: dört temel kuvvet ve taşıyıcıları; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "guclu", duration: 6 }, { name: "em", duration: 6 }, { name: "zayif", duration: 6 }, { name: "cekim", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "guclu") { const L = [[-24, -14, 1], [20, -22, 0], [0, 14, 1], [36, 14, 0], [-34, 24, 0], [6, 46, 1]]; for (const [x, y, k] of L) top(ctx, 180 + 1.15 * x, 180 + 1.15 * y, 24, k ? TC.kuvvet : TC.soluk, k ? "p" : "n", 16); daire(ctx, 182, 194, 88 + 3 * Math.sin(sn * 4), YES, 3, { kesik: [8, 7] }); }
  else if (f === "em") { top(ctx, 180, 196, 20, TC.kuvvet, "+", 20); daire(ctx, 180, 196, 100, TC.soluk, 2); const a = sn * 1.4, x = 180 + 100 * Math.cos(a), y = 196 + 100 * Math.sin(a); sin(ctx, 180 + 24 * Math.cos(a), x - 14 * Math.cos(a), 196 + 24 * Math.sin(a), 6, 16, sn * 2, SAR, 2.6, y - 14 * Math.sin(a)); top(ctx, x, y, 12, TC.konum, "−", 18); }
  else if (f === "zayif") { const z = p > 0.4, u = Math.max(0, (p - 0.4) / 0.6); top(ctx, 110, 200, 34, z ? TC.kuvvet : TC.soluk, z ? "p" : "n", 22); if (z) { top(ctx, 150 + 170 * u, 200 - 90 * u, 11, TC.konum, "−", 16); top(ctx, 150 + 170 * u, 200 + 80 * u, 9, YES); m(ctx, 1, "elektron", 224, 118, TC.konum, "center", 16); m(ctx, 1, "karşıt nötrino", 230, 296, YES, "center", 16); } }
  else { top(ctx, 130, 200, 52, MAV); m(ctx, 1, "Dünya", 130, 200, TC.cizgi, "center", 17); const a = sn * 0.7, x = 130 + 108 * Math.cos(a) * 1, y = 200 + 108 * Math.sin(a); daire(ctx, 130, 200, 108, TC.soluk, 1.8); top(ctx, x, y, 15, TC.soluk); ok(ctx, x - 18 * Math.cos(a), y - 18 * Math.sin(a), x - 48 * Math.cos(a), y - 48 * Math.sin(a), TC.kuvvet, 3.4); }
  satir(ctx, e, { guclu: [["Güçlü nükleer kuvvet", YES, 0], ["Taşıyıcısı: gluon", MAV, 1], ["Kuarkları ve çekirdeği", 0, 2], ["bir arada tutar.", 0, 2], ["En şiddetlisi; menzili", 0, 3.4], ["çekirdek kadar.", 0, 3.4]], em: [["Elektromanyetik kuvvet", SAR, 0], ["Taşıyıcısı: foton", MAV, 1], ["Elektronu çekirdeğe", 0, 2], ["bağlar.", 0, 2], ["Menzili sonsuz.", 0, 3.4]], zayif: [["Zayıf nükleer kuvvet", TUR, 0], ["Taşıyıcısı: W ve Z", MAV, 1], ["Beta bozunmasında", 0, 2.4], ["nötronu protona çevirir.", 0, 2.4], ["Menzili çok kısa.", 0, 4]], cekim: [["Kütle çekim kuvveti", TC.kuvvet, 0], ["Gezegenleri ve", 0, 1], ["gökadaları bağlar.", 0, 1], ["En zayıfı, menzili", 0, 2.4], ["sonsuz.", 0, 2.4], ["Gravitonu gözlenmedi.", MAV, 3.8]] }[f], 352, 108);
}
