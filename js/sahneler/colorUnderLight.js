// `colorUnderLight` (12. sınıf Dalgalar, Maarif: renkli ışık altında cisimler; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "beyaz", duration: 6 }, { name: "kirmizi", duration: 7 }, { name: "mavi", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = { beyaz: TC.cizgi, kirmizi: KIR, mavi: MAV }[f], K = "#0B2347", G = { beyaz: [KIR, MAV, TC.cizgi], kirmizi: [KIR, K, KIR], mavi: [K, MAV, MAV] }[f], z = e(0.1, 0.4); dolu(ctx, [[180, 76], [340, 290], [20, 290]], L, 0.16 * z); kutucuk(ctx, 160, 58, 40, 20, L, 0.7, 2.6); ["kırmızı", "mavi", "beyaz"].forEach((a, i) => { const x = 82 + 98 * i; kure(ctx, x, 246, 32, z > 0.5 ? G[i] : TC.soluk, 0.8, 2.8); yazi(ctx, a, x, 312, { hiza: "center", boyut: 16, ag: 700, renk: [KIR, MAV, TC.cizgi][i] }); }); m(ctx, 1, "topların beyaz ışıktaki renkleri", 180, 340, TC.soluk, "center", 15);
  satir(ctx, e, { beyaz: [["Beyaz ışıkta her top", 0, 0], ["kendi rengindedir.", 0, 2]], kirmizi: [["Kırmızı ışıkta", KIR, 0], ["kırmızı ve beyaz top", KIR, 2], ["kırmızı görünür.", KIR, 2], ["Mavi top yansıtacak", 0, 3.5], ["ışık bulamaz: siyah.", 0, 3.5]], mavi: [["Mavi ışıkta", MAV, 0], ["mavi ve beyaz top", MAV, 2], ["mavi görünür.", MAV, 2], ["Kırmızı top siyah", 0, 3.5], ["görünür.", 0, 3.5]] }[f], 360, 116);
}
