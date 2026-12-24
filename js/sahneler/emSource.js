// `emSource` (12. sınıf Dalgalar, Maarif: elektromanyetik dalganın kaynağı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "durgun", duration: 6 }, { name: "sabit", duration: 6 }, { name: "ivme", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const O = [170, 200]; if (f === "durgun") { for (let i = 0; i < 8; i++) { const a = PI2 * i / 8; ok(ctx, O[0] + 22 * Math.cos(a), O[1] + 22 * Math.sin(a), O[0] + 100 * Math.cos(a), O[1] + 100 * Math.sin(a), TC.kuvvet, 3); } disk(ctx, ...O, 14, TC.kuvvet); m(ctx, 1, "+", O[0], O[1] + 1, TC.cizgi, "center", 20); }
  else if (f === "sabit") { const x = 60 + 220 * p; for (const r of [36, 66]) kalem(ctx, elips(x, 200, r * 0.35, r), TC.konum, 2.6); disk(ctx, x, 200, 14, TC.kuvvet); ok(ctx, x + 18, 200, x + 66, 200, TC.cizgi, 4); m(ctx, 1, "*B*", x, 118, TC.konum, "center"); }
  else { const om = PI2 * 0.7, yy = 200 - 34 * Math.sin(om * sn); kalem(ctx, [[60, 120], [60, 280]], TC.cizgi, 7); disk(ctx, 60, yy, 11, TC.hiz); m(ctx, 1, "anten", 60, 304, TC.cizgi, "center", 16); kirp(ctx, 74, 60, 270, 280, () => { for (let r = (sn * 60) % 43; r < 330; r += 43) yayC(ctx, 60, 200, r, -1.1, 1.1, alfaRenk(TC.konum, Math.max(0.15, 0.9 - r / 360)), 2.8); }); }
  satir(ctx, e, { durgun: [["Durgun yük", TC.kuvvet, 0], ["yalnızca elektrik", 0, 1], ["alan oluşturur.", 0, 1], ["Dalga yok.", TC.soluk, 3]], sabit: [["Sabit hızlı yük", TC.kuvvet, 0], ["manyetik alan da", TC.konum, 1], ["oluşturur.", TC.konum, 1], ["Yine dalga yayılmaz.", TC.soluk, 3]], ivme: [["İvmeli yük", TC.hiz, 0], ["Antende elektronlar", 0, 1], ["ileri geri salınır.", 0, 1], ["Değişen alanlar birbirini", TC.konum, 3], ["oluşturarak yayılır:", TC.konum, 3], ["elektromanyetik dalga.", YESIL, 4.2]] }[f], 354, 104);
}
