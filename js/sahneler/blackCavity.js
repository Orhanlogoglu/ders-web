// `blackCavity` (12. sınıf Madde ve Doğası, Maarif: siyah cisim modeli; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "gir", duration: 7 }, { name: "cik", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const O = [180, 200], G = f === "gir", z = e(0.05, 0.75), P = [[40, 96], [148, 156], [246, 250], [120, 252], [236, 150], [112, 210], [220, 270]]; kalem(ctx, elips(...O, 112, 112, 2.62, 2.62 + PI2 - 0.32), TC.cizgi, 7); if (G) { let k = z * (P.length - 1); for (let i = 0; i < P.length - 1; i++) { const u = Math.min(1, Math.max(0, k - i)); if (u > 0) kalem(ctx, [P[i], [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u]], alfaRenk(SAR, 1 - 0.15 * i), 4.6 - 0.6 * i); } } else { ctx.beginPath(); ctx.arc(...O, 106, 0, 7); ctx.fillStyle = alfaRenk(TUR, 0.35 * e(0, 0.4)); ctx.fill(); sin(ctx, 40, 112, 92, 6, 20, -sn, TUR, 3, 136); } m(ctx, 1, "küçük delik", 40, 70, TC.konum, "left", 16);
  satir(ctx, e, G ? [["Delikten giren ışık", SAR, 0], ["içeride yansıdıkça", 0, 1.5], ["soğurulur, çıkamaz.", 0, 1.5], ["Delik, siyah cisim", TC.konum, 4], ["gibi davranır.", TC.konum, 4]] : [["Kutu ısıtılırsa", TUR, 0], ["delikten ışıma çıkar.", TUR, 0], ["Bu ışıma yalnızca", YESIL, 2.5], ["sıcaklığa bağlıdır;", YESIL, 2.5], ["malzemeye değil.", YESIL, 2.5]], 352, 116);
}
