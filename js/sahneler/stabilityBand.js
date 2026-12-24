// `stabilityBand` (12. sınıf Madde ve Doğası, Maarif: kararlı çekirdekler; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "band", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.5), G = grafik(ctx, { x: 48, y: 84, w: 270, h: 220 }, { x: [0, 90], y: [0, 140], xs: [20, 40, 60, 80], ys: [40, 80, 120], xAd: "", yAd: "nötron sayısı" }); m(ctx, 1, "proton sayısı", 326, 340, TC.cizgi, "right", 16); const N = (q) => q * (1 + 0.0064 * Math.max(0, q - 8)); G.cizgi([[0, 0], [90, 90]], TC.soluk, 2.4, { kesik: [7, 7] }); G.egri(N, 0, 82 * z, YESIL, 9); m(ctx, 1, "*N* = *Z*", G.X(72), G.Y(58), TC.soluk, "center", 16); const L = [["C-12", 6, 6], ["Fe-56", 26, 30], ["Pb-208", 82, 126]]; L.forEach(([a, x, y], i) => { const g = e(0.3 + 0.12 * i, 0.4 + 0.12 * i); saydam(ctx, g, () => { G.nokta(x, y, TC.konum, 7); yazi(ctx, a, G.X(x) + (i ? -12 : 26), G.Y(y) - (i ? 10 : 3), { hiza: i ? "right" : "left", boyut: 15, ag: 700, renk: TC.konum }); }); });
  satir(ctx, e, [["Küçük çekirdeklerde", 0, 0], ["nötron ve proton sayısı", 0, 0], ["yaklaşık eşittir.", 0, 0], ["Büyüdükçe daha çok", YESIL, 4], ["nötron gerekir.", YESIL, 4], ["Bandın dışı kararsızdır.", TC.kuvvet, 6]], 352, 110);
}
