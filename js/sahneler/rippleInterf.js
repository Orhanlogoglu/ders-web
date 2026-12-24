// `rippleInterf` (12. sınıf Dalgalar, Maarif: iki kaynaktan girişim deseni; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "halka", duration: 7 }, { name: "cizgi", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const z = f === "cizgi"; ikiKaynak(ctx, { x: 50, yc: 198, c: 54, lam: 34, faz: (sn * 0.8) % 1, dal: z ? e(0.05, 0.3) : 0, dugum: z ? e(0.35, 0.6) : 0, halka: z ? 0.6 : 1 }); m(ctx, 1, "K₁", 30, 126, TC.cizgi, "center", 17); m(ctx, 1, "K₂", 30, 272, TC.cizgi, "center", 17);
  satir(ctx, e, z ? [["Dal çizgileri:", TC.konum, 0], ["tepe + tepe,", TC.konum, 0], ["çukur + çukur", TC.konum, 0], ["Düğüm çizgileri:", TC.kuvvet, 3], ["tepe + çukur", TC.kuvvet, 3], ["Ortadaki çizgi daldır.", 0, 5]] : [["İki kaynak aynı anda", 0, 0], ["aynı biçimde titreşir.", 0, 0], ["Halkalar üst üste", TC.hiz, 2], ["biner: girişim.", TC.hiz, 2]], 360, 104);
}
