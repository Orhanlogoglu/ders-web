// `zeroResist` (12. sınıf Madde ve Doğası, Maarif: direncin sıfıra düşmesi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "metal", duration: 6 }, { name: "super", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = f === "super", z = e(0.05, 0.6), G = grafik(ctx, { x: 46, y: 90, w: 280, h: 210 }, { x: [0, 10], y: [0, 5], xs: [2, 4, 6, 8, 10], ys: [], xAd: "", yAd: "direnç" }); m(ctx, 1, "sıcaklık (K)", 330, 338, TC.cizgi, "right", 16); const M = (t) => 1.6 + 0.014 * t * t; G.egri((t) => M(10 - t), 0, 0, TC.hiz); G.cizgi(Array.from({ length: 41 }, (_, i) => { const t = 10 - (10 * i * (S ? 1 : z)) / 40; return [t, M(t)]; }), TC.hiz, 3.6); m(ctx, 1, "metal", G.X(8.6), G.Y(M(8.6)) - 16, TC.hiz, "center", 16); if (S) { const R = (t) => (t > 4.2 ? 0.7 + 0.03 * t * t : 0), t1 = 10 - 10 * z; G.cizgi(Array.from({ length: 81 }, (_, i) => 10 - ((10 - t1) * i) / 80).map((t) => [t, R(t)]), YESIL, 4); if (t1 < 4.2) { kalem(ctx, [[G.X(4.2), G.Y(0)], [G.X(4.2), G.Y(4)]], TC.konum, 2, { kesik: [6, 6] }); m(ctx, 1, "*T*ₖ = 4,2 K", G.X(4.2), G.Y(4.3), TC.konum, "center", 16); } m(ctx, 1, "cıva", G.X(6.6), G.Y(R(6.6)) + 20, YESIL, "center", 16); }
  satir(ctx, e, S ? [["Cıva 4,2 K'e inince", YESIL, 0], ["direnci birden", YESIL, 0], ["sıfır olur.", YESIL, 0], ["Bu sıcaklığa kritik", TC.konum, 4], ["sıcaklık (*T*ₖ) denir.", TC.konum, 4]] : [["Bakır gibi bir metal", TC.hiz, 0], ["soğudukça direnci", TC.hiz, 0], ["azalır ama sıfır olmaz.", TC.hiz, 0]], 358, 120);
}
