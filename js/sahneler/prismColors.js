// `prismColors` (12. sınıf Dalgalar, Maarif: beyaz ışığın ayrışması; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ayir", duration: 8 }, { name: "birles", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.5), T = (x, s = 1) => { const K = s > 0 ? [[x, 110], [x + 62, 236], [x - 62, 236]] : [[x, 250], [x + 62, 124], [x - 62, 124]]; dolu(ctx, K, TC.hiz, 0.16); kalem(ctx, [...K, K[0]], TC.cizgi, 2.8); }; if (f === "ayir") { kalem(ctx, [[14, 220], [106, 182]], TC.cizgi, 5); GOKK.forEach((c, i) => kalem(ctx, [[106, 182], [170, 176 + 2.4 * i], [338, 200 + 22 * i]], c, 4.4, { oran: z })); T(140); m(ctx, z, "kırmızı", 336, 180, KIR, "right", 16); m(ctx, z, "mor", 336, 336, MRR, "right", 16); m(ctx, 1, "beyaz ışık", 14, 246, TC.cizgi, "left", 16); }
  else { kalem(ctx, [[10, 206], [56, 186]], TC.cizgi, 5); GOKK.forEach((c, i) => kalem(ctx, [[56, 186], [112, 180 + 2 * i], [208, 172 + 6 * i], [264, 184 + 1.5 * i]], c, 3.6, { oran: z })); T(86); T(236, -1); if (z > 0.95) kalem(ctx, [[266, 188], [346, 188]], TC.cizgi, 6); m(ctx, z, "beyaz", 318, 166, TC.cizgi, "center", 16); }
  satir(ctx, e, f === "ayir" ? [["Prizma beyaz ışığı", 0, 0], ["renklerine ayırır:", 0, 0], ["tayf.", TC.konum, 1], ["En az kırmızı,", KIR, 3], ["en çok mor kırılır.", MRR, 3]] : [["Newton ters bir prizma", 0, 0], ["ekledi: renkler", 0, 0], ["yine beyaz oldu.", 0, 2], ["Renkler prizmada", TC.konum, 3.5], ["oluşmaz; beyaz ışığın", TC.konum, 3.5], ["içinde zaten vardır.", TC.konum, 3.5]], 356, 104);
}
