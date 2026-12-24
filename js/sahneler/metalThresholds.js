// `metalThresholds` (12. sınıf Madde ve Doğası, Maarif: farklı metallerin eşik enerjisi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "karsilastir", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  [["potasyum", 2.3, TC.hiz], ["kalsiyum", 2.9, YES], ["çinko", 4.3, TC.soluk]].forEach(([a, W, c], i) => { const g = e(0.08 + 0.25 * i, 0.22 + 0.25 * i), y = 126 + 92 * i, kin = 3.1 - W; yazi(ctx, a, 20, y - 26, { renk: c, boyut: 17, ag: 700 }); yazi(ctx, `eşik ${ond(W, 1)} eV`, 340, y - 26, { renk: c, boyut: 16, ag: 700, hiza: "right" }); kutucuk(ctx, 20, y - 10, 70 * W, 20, c, 0.4, 2); if (kin > 0) saydam(ctx, g, () => kutucuk(ctx, 20 + 70 * W, y - 10, 70 * kin, 20, TC.konum, 0.6, 2)); }); kalem(ctx, [[20 + 70 * 3.1, 84], [20 + 70 * 3.1, 336]], MRR, 3, { kesik: [7, 6] }); m(ctx, 1, "mor foton 3,1 eV", 237, 350, MRR, "center", 16);
  satir(ctx, e, [["Aynı mor ışık", MRR, 0], ["üç metale düşüyor.", 0, 0], ["Potasyum: 0,8 eV artar", TC.konum, 1.5], ["Kalsiyum: 0,2 eV artar", TC.konum, 3.6], ["Çinko: 4,3 eV gerekir,", TC.kuvvet, 5.8], ["elektron sökülmez.", TC.kuvvet, 5.8]], 362, 104);
}
