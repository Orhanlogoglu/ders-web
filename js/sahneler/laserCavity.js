// `laserCavity` (12. sınıf Madde ve Doğası, Maarif: lazerin yapısı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "pompa", duration: 6 }, { name: "cogal", duration: 8 }, { name: "cik", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const K = { pompa: 0, cogal: 1, cik: 2 }[f]; kutucuk(ctx, 60, 160, 210, 70, YES, 0.18, 3); kalem(ctx, [[44, 146], [44, 244]], TC.cizgi, 9); kalem(ctx, [[286, 146], [286, 244]], TC.cizgi, 4, { kesik: [10, 6] }); m(ctx, 1, "tam ayna", 24, 116, TC.cizgi, "left", 15); m(ctx, 1, "yarı geçirgen ayna", 344, 116, TC.cizgi, "right", 15); m(ctx, 1, "etkin ortam", 165, 142, YES, "center", 16); for (let i = 0; i < 5; i++) kalem(ctx, [[88 + 38 * i, 312], [82 + 38 * i, 292], [94 + 38 * i, 290], [88 + 38 * i, 244 + 6 * Math.sin(sn * 6 + i)]], TUR, 3); m(ctx, 1, "pompa", 165, 330, TUR, "center", 16); for (let i = 0; i < 12; i++) disk(ctx, 76 + 34 * (i % 6), 178 + 34 * Math.floor(i / 6), 6, i < (K ? 9 : 11 * e(0.1, 0.7)) ? KIR : TC.soluk); if (K) { const n = K === 1 ? 1 + Math.floor(5 * p) : 5; for (let i = 0; i < n; i++) { const t = (sn * 0.7 + i * 0.21) % 2, x = 60 + 170 * (t < 1 ? t : 2 - t); sin(ctx, x, x + 40, 174 + 11 * i, 5, 10, sn * 2, KIR, 2.6); } } if (K === 2) kalem(ctx, [[290, 195], [290 + 56 * e(0, 0.3), 195]], KIR, 8);
  satir(ctx, e, { pompa: [["Pompa, ortamdaki", TUR, 0], ["atomları uyarır.", TUR, 0]], cogal: [["Fotonlar iki ayna", KIR, 0], ["arasında gidip gelir.", KIR, 0], ["Her geçişte yeni özdeş", 0, 3], ["fotonlar doğar.", 0, 3]], cik: [["Işığın bir bölümü yarı", KIR, 0], ["geçirgen aynadan çıkar:", KIR, 0], ["lazer ışını.", KIR, 0], ["Dik gidenler çoğaldığı", 0, 3], ["için ışın paraleldir.", 0, 3]] }[f], 362, 112);
}
