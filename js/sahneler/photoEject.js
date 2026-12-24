// `photoEject` (12. sınıf Madde ve Doğası, Maarif: ışıkla elektron sökmek; web'e özel, 2026-12-25).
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
const levha = (ctx, renk = TC.soluk, ad = "metal") => { kutucuk(ctx, 60, 250, 250, 40, renk, 0.45, 3); yazi(ctx, ad, 185, 271, { hiza: "center", boyut: 17, ag: 700 }); };
const foton = (ctx, x, y, X, Y, k, sn, c, lam) => { const a = x + (X - x) * Math.max(0, k - 0.3), b = y + (Y - y) * Math.max(0, k - 0.3); if (k < 1.0) sin(ctx, a, x + (X - x) * k, b, 7, lam, sn * 2, c, 3, y + (Y - y) * k); };
export const fazlar = [{ name: "kirmizi", duration: 6 }, { name: "parlak", duration: 6 }, { name: "mor", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  levha(ctx, TC.hiz, "potasyum"); const M = f === "mor", c = M ? MRR : KIR, n = f === "parlak" ? 6 : 2, lam = M ? 14 : 30; for (let i = 0; i < 6; i++) if (!M || i % 3) disk(ctx, 90 + 38 * i, 238, 7, TC.konum); for (let i = 0; i < n; i++) { const k = (sn * 0.55 + i / n) % 1, X = M ? [90, 204][i] : 80 + (220 / n) * (i + 0.5); foton(ctx, X - 60, 80, X, 236, Math.min(k * 1.6, 1), sn, c, lam); if (M) { const u = Math.max(0, (k - 0.62) / 0.38); disk(ctx, X + 90 * u, 238 - 150 * u, 7, TC.konum); if (u > 0.05) ok(ctx, X + 90 * u + 4, 230 - 150 * u, X + 90 * u + 18, 206 - 150 * u, TC.konum, 2.6); } }
  satir(ctx, e, { kirmizi: [["Kırmızı ışık", KIR, 0], ["elektron sökemez.", KIR, 0], ["Fotonunun enerjisi", 0, 2.5], ["yetmez.", 0, 2.5]], parlak: [["Kırmızı ışığı", KIR, 0], ["parlaklaştıralım.", KIR, 0], ["Daha çok foton gelir", 0, 2], ["ama her biri yine zayıf:", 0, 2], ["elektron sökülmez.", TC.kuvvet, 3.5]], mor: [["Mor ışık sönük olsa", MRR, 0], ["bile elektronu hemen", MRR, 0], ["söker.", MRR, 0], ["Belirleyici olan", YESIL, 3], ["frekanstır.", YESIL, 3]] }[f], 352, 110);
}
