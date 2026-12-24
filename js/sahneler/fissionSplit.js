// `fissionSplit` (12. sınıf Madde ve Doğası, Maarif: fisyon ve zincirleme tepkime; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "bol", duration: 7 }, { name: "zincir", duration: 7 }, { name: "denetim", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const ck = (x, y, n, s) => { for (let i = 0; i < n; i++) { const a = i * 2.39996, q = 11 * s * Math.sqrt(i + 0.3); top(ctx, x + q * Math.cos(a), y + q * Math.sin(a), 10 * s, i % 5 < 2 ? TC.kuvvet : TC.soluk); } }; if (f === "bol") { const u = Math.min(1, p / 0.3), k = Math.max(0, (p - 0.35) / 0.65); if (p < 0.35) { ck(180 + (u === 1 ? 2 * Math.sin(sn * 30) : 0), 200, 30, 1); top(ctx, 20 + 96 * u, 200, 9, YES); m(ctx, 1, "nötron", 24, 176, YES, "left", 16); m(ctx, 1, "uranyum-235", 180, 296, TC.kuvvet, "center", 16); } else { ck(180 - 26 - 60 * k, 200 - 50 * k, 15, 1); ck(180 + 26 + 60 * k, 200 + 50 * k, 13, 1); for (const a of [-0.9, 0.05, 2.5]) top(ctx, 180 + (20 + 130 * k) * Math.cos(a), 200 + (20 + 110 * k) * Math.sin(a), 9, YES); m(ctx, 1, "enerji!", 180, 316, GUNES, "center", 20); } }
  else { const D = f === "denetim", g = p * 4, N = [[[40, 200]], [[130, 140], [130, 260]], [[220, 104], [220, 168], [220, 232], [220, 296]], [84, 114, 148, 178, 222, 252, 286, 316].map((y) => [310, y])]; N.forEach((R, i) => { if (g < i) return; const son = Math.min(1, g - i); R.forEach(([x, y], j) => { const on = !D || j === 0 || (i > 0 && j === R.length - 1 && false); if (i > 0) { const P = N[i - 1][Math.floor(j / 2)], izin = !D || Math.floor(j / 2) === 0; if (izin) kalem(ctx, [P, D && j === 1 ? [P[0] + 50, P[1] + (y - P[1]) * 0.55] : [x, y]], YES, 2.4, { oran: son }); } if (on) { disk(ctx, x, y, i > 2 ? 11 : 15, TC.kuvvet); if (son > 0.5) for (const s of [-1, 1]) disk(ctx, x + 5, y + s * 8, 5, TUR); } }); }); if (D) for (const x of [84, 174, 264]) { kutucuk(ctx, x, 150 - (x > 84 ? 8 : -46) - (x > 200 ? 28 : 0), 12, 150, MAV, 0.55, 2.4); } }
  satir(ctx, e, { bol: [["Nötron, uranyum-235'i", YES, 0], ["ikiye böler.", YES, 0], ["2–3 yeni nötron ve", TC.konum, 3], ["büyük bir enerji çıkar.", TC.konum, 3]], zincir: [["Çıkan nötronlar başka", YES, 0], ["çekirdekleri böler.", YES, 0], ["1, 2, 4, 8 … hızla artar:", TC.kuvvet, 3], ["zincirleme tepkime.", TC.kuvvet, 3]], denetim: [["Santralde denetim", MAV, 0], ["çubukları fazla", MAV, 0], ["nötronları soğurur.", MAV, 0], ["Her bölünme tek bir", YESIL, 3.5], ["bölünme doğurur: güç", YESIL, 3.5], ["sabit kalır.", YESIL, 3.5]] }[f], 356, 110);
}
