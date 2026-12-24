// `bohrOrbits` (12. sınıf Madde ve Doğası, Maarif: uyarılma ve ışıma; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "temel", duration: 5 }, { name: "uyar", duration: 7 }, { name: "isima", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const O = [180, 200], R = [36, 70, 110], u = f === "uyar" ? e(0.4, 0.55) : f === "isima" ? 1 - e(0.35, 0.5) : 0, r = 36 + 74 * u, a = sn * 1.5; R.forEach((q, i) => { daire(ctx, ...O, q, TC.hiz, 2.2); yazi(ctx, `*n* = ${i + 1}`, 180, 200 - q - 11, { hiza: "center", boyut: 14, ag: 700, renk: TC.hiz }); }); disk(ctx, ...O, 12, TC.kuvvet); const x = 180 + r * Math.cos(a), y = 200 + r * Math.sin(a); top(ctx, x, y, 9, TC.konum); if (f === "uyar" && p < 0.42) sin(ctx, 20 + 90 * (p / 0.42), 70 + 90 * (p / 0.42), 110 + 60 * (p / 0.42), 8, 13, sn * 2, MOR, 3, 134 + 60 * (p / 0.42)); if (f === "isima" && p > 0.45) { const k = (p - 0.45) / 0.55; sin(ctx, 210 + 90 * k, 260 + 90 * k, 160 - 60 * k, 8, 13, sn * 2, MOR, 3, 136 - 60 * k); }
  satir(ctx, e, { temel: [["Temel hâl", TC.hiz, 0], ["Elektron en düşük", 0, 1], ["enerjili yörüngededir;", 0, 1], ["ışıma yapmaz.", 0, 1]], uyar: [["Uyarılma", MOR, 0], ["Atom, iki seviyenin", 0, 1], ["farkına eşit enerjili", 0, 1], ["fotonu soğurur.", 0, 1], ["Elektron üst yörüngeye", TC.konum, 3.5], ["çıkar.", TC.konum, 3.5]], isima: [["Işıma", MOR, 0], ["Elektron alt yörüngeye", TC.konum, 1], ["iner.", TC.konum, 1], ["Aradaki enerji foton", MOR, 3], ["olarak yayılır.", MOR, 3]] }[f], 356, 112);
}
