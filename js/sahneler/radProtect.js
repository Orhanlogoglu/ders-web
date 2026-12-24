// `radProtect` (12. sınıf Madde ve Doğası, Maarif: radyasyondan korunma; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "sure", duration: 5 }, { name: "uzak", duration: 6 }, { name: "engel", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const X = f === "uzak" ? 130 + 170 * e(0.1, 0.6) : 180 + 60, k = [44, 200]; disk(ctx, ...k, 16, MOR); daire(ctx, ...k, 24, MOR, 3); toprak(ctx, 14, 346, 300); const n = 8; for (let i = 0; i < n; i++) { const a = -0.55 + (1.1 * i) / (n - 1), u = (sn * 0.6 + i * 0.13) % 1, L = f === "engel" ? 74 : 280, r = 30 + (L - 0) * u; saydam(ctx, 1 - u * 0.7, () => sin(ctx, k[0] + r * Math.cos(a), k[0] + (r + 26) * Math.cos(a), k[1] + r * Math.sin(a), 4, 9, sn * 2, MOR, 2.4, k[1] + (r + 26) * Math.sin(a))); } insan(ctx, X, 298, { renk: TC.cizgi, s: 1.7, adim: f === "uzak" && p < 0.6 ? sn : null }); if (f === "engel") { kutucuk(ctx, 146, 110, 26, 188, MAV, 0.6, 3); m(ctx, 1, "kurşun", 159, 90, MAV, "center", 16); } if (f === "sure") { daire(ctx, 300, 120, 30, TC.konum, 3.4); const a = -Math.PI / 2 + PI2 * p; kalem(ctx, [[300, 120], [300 + 22 * Math.cos(a), 120 + 22 * Math.sin(a)]], TC.kuvvet, 3.4); }
  satir(ctx, e, { sure: [["1. Süre", TC.konum, 0], ["Kaynağın yanında kısa", 0, 1], ["kal: doz süreyle artar.", 0, 1]], uzak: [["2. Uzaklık", TC.konum, 0], ["Uzaklaş: 2 kat uzakta", 0, 1], ["doz dörtte birine iner.", 0, 1]], engel: [["3. Engel", TC.konum, 0], ["Kurşun ya da kalın beton", 0, 1], ["ışınımın çoğunu soğurur.", 0, 1], ["Röntgende kurşun önlük", YESIL, 3], ["bunun içindir.", YESIL, 3]] }[f], 352, 116);
}
