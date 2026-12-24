// `photonEnergyBar` (12. sınıf Madde ve Doğası, Maarif: fotonun enerjisi nereye gider; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "az", duration: 6 }, { name: "esit", duration: 6 }, { name: "fazla", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const E1 = { az: 2, esit: 2.3, fazla: 3.1 }[f], W = 2.3, z = e(0.05, 0.4), B = 80, c = { az: KIR, esit: YES, fazla: MRR }[f]; levha(ctx, TC.hiz, "potasyum"); const g = e(0.4, 0.9); disk(ctx, 185, f === "fazla" ? 238 - 130 * g : f === "esit" ? 238 - 16 * g : 238, 8, TC.konum); if (f === "fazla" && g > 0.05) ok(ctx, 185, 226 - 130 * g, 185, 196 - 130 * g, TC.konum, 3); foton(ctx, 60, 200, 176, 236, Math.min(1, z * 1.1), sn, c, 18); m(ctx, 1, "foton", 20, 312, c, "left", 16); kutucuk(ctx, 80, 304, B * E1 * z, 18, c, 0.55, 1.8); m(ctx, 1, "eşik", 20, 340, TC.hiz, "left", 16); kutucuk(ctx, 80, 332, B * W, 18, TC.hiz, 0.45, 1.8); if (f === "fazla") { const q = e(0.5, 0.7); saydam(ctx, q, () => kutucuk(ctx, 80 + B * W, 332, B * 0.8, 18, TC.konum, 0.6, 1.8)); }
  satir(ctx, e, { az: [["Foton: 2 eV", KIR, 0], ["Potasyumun eşik", TC.hiz, 1], ["enerjisi: 2,3 eV", TC.hiz, 1], ["Yetmez, sökülmez.", TC.kuvvet, 3]], esit: [["Foton: 2,3 eV", YES, 0], ["Eşik enerjisi: 2,3 eV", TC.hiz, 1], ["Elektron ancak kopar;", 0, 3], ["hızı olmaz.", 0, 3]], fazla: [["Foton: 3,1 eV", MRR, 0], ["Eşik enerjisi: 2,3 eV", TC.hiz, 1], ["Artan 0,8 eV elektronun", TC.konum, 3], ["kinetik enerjisi olur.", TC.konum, 3], ["*h*·*f* = *W*₀ + *E*ₖ", YESIL, 5]] }[f], 358, 104);
}
