// `timeDilation` (12. sınıf Madde ve Doğası, Maarif: zaman genişlemesi grafiği; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "egri", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.6), G = grafik(ctx, { x: 46, y: 86, w: 280, h: 214 }, { x: [0, 1], y: [0, 5], xs: [0.2, 0.4, 0.6, 0.8, 1], ys: [1, 2, 3, 4], xAd: "", yAd: "*t* / *t*₀" }); m(ctx, 1, "*v* / *c*", 326, 338, TC.cizgi, "right", 17); const N = Array.from({ length: 90 }, (_, i) => (0.98 * i * z) / 89).map((v) => [v, 1 / Math.sqrt(1 - v * v)]).filter((q) => q[1] < 5); G.cizgi(N, TC.konum, 4); for (const [v, t] of [[0.6, 1.25], [0.8, 1.667]]) if (0.98 * z > v) G.nokta(v, t, YESIL, 6); kalem(ctx, [[G.X(1), G.Y(0)], [G.X(1), G.Y(5)]], TC.kuvvet, 2.4, { kesik: [7, 6] });
  satir(ctx, e, [["Günlük süratlerde", 0, 0], ["fark yok gibidir.", 0, 0], ["0,6 *c*: 1,25 kat", YESIL, 3], ["0,8 *c*: 1,67 kat", YESIL, 4], ["Işık süratine", TC.kuvvet, 5.5], ["ulaşılamaz.", TC.kuvvet, 5.5]], 362, 120);
}
