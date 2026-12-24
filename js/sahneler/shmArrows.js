// `shmArrows` (12. sınıf Madde ve Doğası, Maarif: basit harmonik harekette hız ve ivme; web'e özel, 2026-12-25).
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
const yayC2 = (ctx, x0, x1, y, renk = TC.cizgi) => kalem(ctx, Array.from({ length: 25 }, (_, i) => [x0 + ((x1 - x0) * i) / 24, y + (i < 2 || i > 22 ? 0 : i % 2 ? -11 : 11)]), renk, 3);
export const fazlar = [{ name: "denge", duration: 7 }, { name: "uc", duration: 7 }, { name: "yon", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const a = f === "denge" ? -Math.PI / 2 + (Math.PI / 2) * e(0, 0.5) : f === "uc" ? (Math.PI / 2) * e(0, 0.5) : p * PI2 * 1.5, X = 190 + 86 * Math.sin(a), v = Math.cos(a), i = -Math.sin(a), y = 200; kalem(ctx, [[30, 236], [340, 236]], TC.cizgi, 3); kalem(ctx, [[30, 160], [30, 236]], TC.cizgi, 5); yayC2(ctx, 30, X - 24, y + 8); kutucuk(ctx, X - 24, y - 16, 48, 50, TC.konum, 0.5, 3); for (const [q, t] of [[-86, "−*A*"], [0, "O"], [86, "+*A*"]]) { kalem(ctx, [[190 + q, 238], [190 + q, 250]], TC.cizgi, 2); yazi(ctx, t, 190 + q, 266, { hiza: "center", boyut: 16, ag: 700 }); } if (Math.abs(v) > 0.06) ok(ctx, X, 160, X + 64 * v, 160, TC.hiz, 4.4); if (Math.abs(i) > 0.06) ok(ctx, X, 128, X + 64 * i, 128, TC.kuvvet, 4.4); m(ctx, 1, "hız", 30, 96, TC.hiz, "left", 17); m(ctx, 1, "ivme ve kuvvet", 90, 96, TC.kuvvet, "left", 17);
  satir(ctx, e, { denge: [["Denge noktasında", TC.konum, 0], ["sürat en büyük:", TC.hiz, 2], ["*v* = *ω*·*A*", TC.hiz, 2], ["İvme ve kuvvet sıfır.", TC.kuvvet, 4]], uc: [["Uç noktada", TC.konum, 0], ["sürat sıfır.", TC.hiz, 2], ["İvme ve kuvvet en", TC.kuvvet, 4], ["büyük: *a* = *ω*²·*A*", TC.kuvvet, 4]], yon: [["İvme ve kuvvet hep", TC.kuvvet, 0], ["denge noktasına doğru.", TC.kuvvet, 0], ["Dengeye giderken cisim", TC.hiz, 3], ["hızlanır, uzaklaşırken", TC.hiz, 3], ["yavaşlar.", TC.hiz, 3]] }[f], 356, 112);
}
