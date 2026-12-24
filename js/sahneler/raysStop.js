// `raysStop` (12. sınıf Madde ve Doğası, Maarif: ışınların giriciliği; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "engel", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  [[120, "kâğıt", TC.cizgi, 5], [205, "alüminyum", TC.soluk, 14], [290, "kurşun", MAV, 34]].forEach(([x, a, c, w1], i) => { kutucuk(ctx, x - w1 / 2, 96, w1, 200, c, 0.4, 2.4); yazi(ctx, a, x, 316 + (i % 2) * 20, { hiza: "center", boyut: 16, ag: 700, renk: c }); }); [["α", 130, 118, TC.kuvvet], ["β", 196, 199, TC.konum], ["γ", 262, 345, MOR]].forEach(([a, y, x1, c], i) => { const x = 40 + (x1 - 40) * e(0.05 + 0.2 * i, 0.3 + 0.25 * i); yazi(ctx, a, 22, y, { hiza: "center", boyut: 22, ag: 700, renk: c }); if (i < 2) kalem(ctx, [[40, y], [x, y]], c, 4); else { sin(ctx, 40, Math.min(x, 273), y, 8, 14, sn, c, 3); if (x > 307) sin(ctx, 307, x, y, 3, 14, sn, c, 2); } });
  satir(ctx, e, [["Alfa kâğıtla durur.", TC.kuvvet, 0], ["Beta ince alüminyumla", TC.konum, 2.5], ["durur.", TC.konum, 2.5], ["Gama kalın kurşunda", MOR, 5], ["bile azalarak ilerler.", MOR, 5]], 360, 116);
}
