// `photoGraph` (12. sınıf Madde ve Doğası, Maarif: kinetik enerji–frekans grafiği; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ciz", duration: 8 }, { name: "metal", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = f === "ciz" ? e(0.05, 0.6) : 1, y = e(0.1, 0.6), G = grafik(ctx, { x: 46, y: 90, w: 280, h: 210 }, { x: [0, 14], y: [0, 4], xs: [2, 4, 6, 8, 10, 12, 14], ys: [1, 2, 3], xAd: "", yAd: "*E*ₖ (eV)" }); m(ctx, 1, "frekans (10¹⁴ Hz)", 330, 338, TC.cizgi, "right", 16); const h1 = 0.414, L = (W, c, k) => { const f0 = W / h1; G.cizgi([[f0, 0], [f0 + (14 - f0) * k, h1 * (14 - f0) * k]], c, 3.8); G.nokta(f0, 0, c, 6); }; L(2.3, TC.hiz, z); m(ctx, 1, "potasyum", 214, G.Y(2.9), TC.hiz, "center", 16); if (f === "metal") { L(4.3, TC.konum, y); m(ctx, y, "çinko", G.X(13.2), G.Y(0.4), TC.konum, "center", 16); }
  satir(ctx, e, f === "ciz" ? [["Eşik frekansından", TC.hiz, 0], ["sonra enerji düzgün", TC.hiz, 0], ["artar.", TC.hiz, 0], ["Doğrunun eğimi", YESIL, 4.5], ["Planck sabitidir: *h*", YESIL, 4.5]] : [["Çinkonun eşiği daha", TC.konum, 0], ["büyüktür.", TC.konum, 0], ["Doğrular paraleldir:", YESIL, 3.5], ["*h* bütün metallerde", YESIL, 3.5], ["aynıdır.", YESIL, 3.5]], 362, 116);
}
