// `michelsonArms` (12. sınıf Madde ve Doğası, Maarif: Michelson–Morley deneyi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "yol", duration: 8 }, { name: "sonuc", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const O = [160, 210], don = f === "sonuc" ? 0.9 * Math.sin(p * Math.PI) : 0, D = (x, y) => [O[0] + x * Math.cos(don) - y * Math.sin(don), O[1] + x * Math.sin(don) + y * Math.cos(don)]; kalem(ctx, [D(-120, 0), D(110, 0)], SAR, 3); kalem(ctx, [D(0, -100), D(0, 70)], SAR, 3); kalem(ctx, [D(-18, 18), D(18, -18)], TC.hiz, 5); kalem(ctx, [D(112, -20), D(112, 20)], TC.cizgi, 6); kalem(ctx, [D(-20, -104), D(20, -104)], TC.cizgi, 6); for (const q of [0, 0.5]) { const k = (sn * 0.35 + q) % 1; if (k < 0.4) disk(ctx, ...D(-120 + 300 * k, 0), 6, TC.konum); else { const r = k < 0.65 ? (k - 0.4) / 0.25 : 1 - (k - 0.65) / 0.25; if (r > 0) { disk(ctx, ...D(110 * r, 0), 6, KIR); disk(ctx, ...D(0, -100 * r), 6, YES); } else disk(ctx, ...D(0, 70 * ((k - 0.9) / 0.1)), 6, TC.konum); } } if (f === "yol") { m(ctx, 1, "kaynak", 40, 236, TC.konum, "center", 15); m(ctx, 1, "ayna", 272, 246, TC.cizgi, "center", 15); m(ctx, 1, "ayna", 206, 100, TC.cizgi, "center", 15); } for (let i = 0; i < 7; i++) kutucuk(ctx, 250 + 13 * i, 300, 6, 36, SAR, 0.7, 1); m(ctx, 1, "saçaklar", 294, 286, SAR, "center", 15);
  satir(ctx, e, f === "yol" ? [["Işık ikiye ayrılır,", SAR, 0], ["birbirine dik iki koldan", 0, 0], ["dönüp birleşir.", 0, 0], ["Girişim saçakları", SAR, 3], ["oluşur.", SAR, 3]] : [["Düzenek döndürüldü.", TC.hiz, 0], ["Esir rüzgârı olsaydı", MOR, 2], ["saçaklar kayardı.", MOR, 2], ["Kaymadı!", YESIL, 4.5], ["Esir diye bir ortam", YESIL, 4.5], ["bulunamadı.", YESIL, 4.5]], 356, 112);
}
