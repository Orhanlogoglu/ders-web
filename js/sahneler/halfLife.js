// `halfLife` (12. sınıf Madde ve Doğası, Maarif: yarı ömür; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "say", duration: 6 }, { name: "egri", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = f === "say" ? Math.min(3, Math.floor(p * 4)) : 3, n = [64, 32, 16, 8][z]; if (f === "say") { for (let i = 0; i < 64; i++) { const s = (i * 37) % 64 < n; disk(ctx, 62 + 34 * (i % 8), 96 + 27 * Math.floor(i / 8), 9, s ? TC.konum : alfaRenk(TC.soluk, 0.4)); } m(ctx, 1, `${z} yarı ömür: ${n} çekirdek kaldı`, 180, 334, TC.konum, "center", 18); } else { const u = e(0.05, 0.6), G = grafik(ctx, { x: 50, y: 90, w: 270, h: 210 }, { x: [0, 4], y: [0, 64], xs: [1, 2, 3, 4], ys: [8, 16, 32, 64], xAd: "", yAd: "kalan çekirdek" }); m(ctx, 1, "yarı ömür sayısı", 326, 338, TC.cizgi, "right", 16); G.egri((t) => 64 * Math.pow(2, -t), 0, 4 * u, TC.konum, 4); for (let i = 0; i < 5; i++) if (4 * u >= i) G.nokta(i, 64 / 2 ** i, YESIL, 6.5); }
  satir(ctx, e, f === "say" ? [["Hangi çekirdeğin ne", 0, 0], ["zaman bozunacağı", 0, 0], ["bilinmez.", 0, 0], ["Ama her yarı ömürde", YESIL, 2], ["yarısı bozunur.", YESIL, 2]] : [["Kalan miktar her yarı", TC.konum, 0], ["ömürde yarıya iner.", TC.konum, 0], ["Karbon-14: 5730 yıl", YESIL, 3], ["Eski kemiklerin yaşı", 0, 4.5], ["böyle bulunur.", 0, 4.5]], 356, 116);
}
