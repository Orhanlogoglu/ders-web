// `quarkBuild` (12. sınıf Madde ve Doğası, Maarif: proton ve nötronun kuarkları; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "proton", duration: 6 }, { name: "notron", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const P = f === "proton", c = P ? TC.kuvvet : TC.soluk, z = e(0.05, 0.35), Q3 = P ? ["u", "u", "d"] : ["u", "d", "d"]; ctx.beginPath(); ctx.arc(180, 196, 104, 0, 7); ctx.fillStyle = alfaRenk(c, 0.18 * z); ctx.fill(); daire(ctx, 180, 196, 104, alfaRenk(c, z), 3.4); const N = Q3.map((s, i) => { const a = -Math.PI / 2 + (PI2 * i) / 3 + 0.15 * Math.sin(sn * 3 + i), r = 52 + 60 * (1 - z); return [180 + r * Math.cos(a), 196 + r * Math.sin(a), s]; }); for (let i = 0; i < 3; i++) { const A = N[i], B = N[(i + 1) % 3]; kalem(ctx, Array.from({ length: 31 }, (_, k) => { const t = k / 30, d = 6 * Math.sin(t * 28 + sn * 5), L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [A[0] + (B[0] - A[0]) * t - ((B[1] - A[1]) / L) * d, A[1] + (B[1] - A[1]) * t + ((B[0] - A[0]) / L) * d]; }), YES, 2.4); } for (const [x, y, s] of N) top(ctx, x, y, 24, s === "u" ? TUR : MAV, s, 20); m(ctx, 1, P ? "proton" : "nötron", 180, 326, P ? TC.kuvvet : TC.cizgi, "center", 18);
  satir(ctx, e, [["u: +2/3 *e*", TUR, 0], ["d: −1/3 *e*", MAV, 0.8], ...(P ? [["2/3 + 2/3 − 1/3 = +1", TC.kuvvet, 2.4], ["Protonun yükü +*e*", TC.kuvvet, 2.4]] : [["2/3 − 1/3 − 1/3 = 0", 0, 2.4], ["Nötron yüksüzdür.", 0, 2.4]]), ["Gluonlar kuarkları", YES, 4], ["bir arada tutar.", YES, 4]], 356, 110);
}
