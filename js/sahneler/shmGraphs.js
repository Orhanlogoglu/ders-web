// `shmGraphs` (12. sınıf Madde ve Doğası, Maarif: konum, hız ve ivme grafikleri; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ucu", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Z = [[(t) => Math.sin(t), "*x*", YESIL, 0.03], [(t) => Math.cos(t), "*v*", TC.hiz, 0.33], [(t) => -Math.sin(t), "*a*", TC.kuvvet, 0.63]]; for (const q of [1, 2, 3, 4]) kalem(ctx, [[50 + 65 * q, 76], [50 + 65 * q, 336]], alfaRenk(TC.cizgi, 0.3), 1.4, { kesik: [5, 6] }); Z.forEach(([F, ad, c, t0], i) => { const y0 = 116 + 90 * i, z = e(t0, t0 + 0.28); ok(ctx, 50, y0, 330, y0, TC.cizgi, 1.8); ok(ctx, 50, y0 + 38, 50, y0 - 42, TC.cizgi, 1.8); yazi(ctx, ad, 28, y0 - 28, { hiza: "center", renk: c, boyut: 19, ag: 700 }); if (z > 0) kalem(ctx, Array.from({ length: 61 }, (_, k) => { const t = (PI2 * k * z) / 60; return [50 + (260 * t) / PI2, y0 - 32 * F(t)]; }), c, 3.6); }); yazi(ctx, "*T*", 310, 352, { hiza: "center", boyut: 17, ag: 700, renk: TC.konum });
  satir(ctx, e, [["*x* en büyükken", YESIL, 0.5], ["*v* sıfırdır.", TC.hiz, 3], ["*a*, *x* ile hep zıt", TC.kuvvet, 6], ["işaretlidir:", TC.kuvvet, 6], ["*a* = −*ω*²·*x*", TC.kuvvet, 6]], 362, 130);
}
