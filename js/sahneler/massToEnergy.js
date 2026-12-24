// `massToEnergy` (12. sınıf Madde ve Doğası, Maarif: kütle ve enerji; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "fark", duration: 7 }, { name: "denklem", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.1, 0.4); if (f === "fark") { kalem(ctx, [[180, 130], [180, 300]], TC.cizgi, 5); kalem(ctx, [[150, 302], [210, 302]], TC.cizgi, 5); const a = 0.13 * z; const L = [180 - 110 * Math.cos(a), 130 + 110 * Math.sin(a)], R = [180 + 110 * Math.cos(a), 130 - 110 * Math.sin(a)]; kalem(ctx, [L, R], TC.cizgi, 5); for (const [P, n, c, t] of [[L, 28, TC.kuvvet, "önce"], [R, 26, TUR, "sonra"]]) { kalem(ctx, [P, [P[0], P[1] + 60]], TC.cizgi, 2); kalem(ctx, [[P[0] - 40, P[1] + 102], [P[0] + 40, P[1] + 102]], TC.cizgi, 3.4); kalem(ctx, [[P[0] - 40, P[1] + 102], [P[0], P[1] + 40], [P[0] + 40, P[1] + 102]], TC.cizgi, 1.6); if (n === 28) disk(ctx, P[0], P[1] + 80, 20, c); else for (const q of [-14, 14]) disk(ctx, P[0] + q, P[1] + 86, 14, c); yazi(ctx, t, P[0], P[1] + 124, { hiza: "center", boyut: 16, ag: 700, renk: c }); } } else { yazi(ctx, "*E* = *m*·*c*²", 180, 130, { hiza: "center", boyut: 34, ag: 700, renk: GUNES }); [["1 kg uranyum-235", 280, TC.kuvvet, 0.1], ["≈ 3000 ton kömür", 280, TC.soluk, 0.4]].forEach(([a, b, c, t], i) => { const g = e(t, t + 0.15); saydam(ctx, g, () => { yazi(ctx, a, 180, 200 + 72 * i, { hiza: "center", boyut: 18, ag: 700, renk: c }); kutucuk(ctx, 40, 216 + 72 * i, b, 16, c, 0.5, 2); }); }); }
  satir(ctx, e, f === "fark" ? [["Tepkimeden sonra", TUR, 0], ["toplam kütle biraz", TUR, 0], ["azalır.", TUR, 0], ["Eksilen kütle enerjiye", GUNES, 3], ["dönüşmüştür.", GUNES, 3]] : [["Einstein (1905):", GUNES, 0], ["*c*² çok büyük olduğu", 0, 1], ["için azıcık kütle bile", 0, 1], ["dev bir enerji verir.", 0, 1], ["Enerjileri yaklaşık", YESIL, 4], ["eşittir.", YESIL, 4]], 356, 116);
}
