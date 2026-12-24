// `petGamma` (12. sınıf Dalgalar, Maarif: PET görüntüleme; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "topla", duration: 7 }, { name: "yokol", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const O = [180, 200]; if (f === "topla") { for (let i = 0; i < 24; i++) { const u = PI2 * i / 24; kutucuk(ctx, O[0] + 128 * Math.cos(u) - 8, O[1] + 128 * Math.sin(u) - 8, 16, 16, TC.hiz, 0.3, 2); } kalem(ctx, elips(...O, 74, 54), TUR, 3); const z = e(0.1, 0.6); for (let i = 0; i < 14; i++) { const u = i * 2.4, x0 = O[0] + 60 * Math.cos(u), y0 = O[1] + 42 * Math.sin(u), T1 = i < 10 ? [O[0] + 24 + 9 * Math.cos(u * 3), O[1] - 14 + 9 * Math.sin(u * 3)] : [x0, y0]; disk(ctx, x0 + (T1[0] - x0) * z, y0 + (T1[1] - y0) * z, 4, TC.konum); } }
  else { const z = e(0.05, 0.35), g = e(0.42, 0.75); if (z < 1) { disk(ctx, 100 + 72 * z, 200, 13, TC.kuvvet); m(ctx, 1, "e⁺", 100 + 72 * z, 200, TC.cizgi, "center", 15); disk(ctx, 260 - 72 * z, 200, 13, TC.hiz); m(ctx, 1, "e⁻", 260 - 72 * z, 200, TC.cizgi, "center", 15); } else { sin(ctx, 180, 180 + 150 * g, 200, 9, 16, sn, GUNES, 3); ctx.save(); ctx.translate(360, 0); ctx.scale(-1, 1); sin(ctx, 180, 180 + 150 * g, 200, 9, 16, sn, GUNES, 3); ctx.restore(); disk(ctx, 180, 200, 6, TC.cizgi); m(ctx, g, "gama", 70, 170, GUNES, "center", 16); m(ctx, g, "gama", 290, 170, GUNES, "center", 16); } }
  satir(ctx, e, f === "topla" ? [["Hastaya işaretli bir", 0, 0], ["glikoz verilir.", TC.konum, 0], ["Çok çalışan hücrelerde", TC.konum, 2.5], ["(ör. tümörde) toplanır.", TC.konum, 2.5]] : [["İşaretli çekirdek", 0, 0], ["pozitron yayar.", TC.kuvvet, 0], ["Pozitron + elektron:", 0, 2.5], ["zıt yönde iki gama", GUNES, 3.2], ["Dedektör halkası", TC.hiz, 4.6], ["kaynağın yerini bulur.", TC.hiz, 4.6]], 352, 110);
}
