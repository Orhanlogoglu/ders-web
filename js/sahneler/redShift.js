// `redShift` (12. sınıf Madde ve Doğası, Maarif: kırmızıya kayma; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "yakin", duration: 5 }, { name: "uzak", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const B = (y, d, ad, r) => { GOKK.slice().reverse().forEach((c, i) => { ctx.fillStyle = alfaRenk(c, 0.6); ctx.fillRect(24 + 50 * i, y, 50.5, 50); }); for (const q of [60, 130, 176]) kalem(ctx, [[24 + q + d * (1 + q / 200), y], [24 + q + d * (1 + q / 200), y + 50]], "#0B2347", 5); m(ctx, 1, ad, 24, y - 16, r, "left", 16); }; B(116, 0, "durgun kaynağın çizgileri", TC.cizgi); if (f === "uzak") { const d = 46 * e(0.1, 0.6); B(230, d, "uzaklaşan gökadanın çizgileri", TC.kuvvet); ok(ctx, 150, 306, 260, 306, TC.kuvvet, 4); m(ctx, 1, "kırmızıya doğru", 205, 326, TC.kuvvet, "center", 16); }
  satir(ctx, e, f === "yakin" ? [["Her elementin tayfında", 0, 0], ["belirli koyu çizgiler", 0, 0], ["vardır.", 0, 0]] : [["Gökada uzaklaşıyorsa", TC.kuvvet, 0], ["dalga boyu uzar, çizgiler", TC.kuvvet, 0], ["kırmızıya kayar.", TC.kuvvet, 0], ["Evrenin genişlediğinin", YESIL, 3.5], ["kanıtlarından biridir.", YESIL, 3.5]], 348, 110);
}
