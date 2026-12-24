// `waveSum` (12. sınıf Dalgalar, Maarif: iki dalganın üst üste binmesi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "guclu", duration: 7 }, { name: "sonuk", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const z = f === "sonuk" ? 0.5 : 0, fz = sn * 0.45, A = 24; m(ctx, 1, "1. kaynak", 20, 66, TC.hiz, "left", 16); sin(ctx, 20, 340, 108, A, 90, fz, TC.hiz); m(ctx, 1, "2. kaynak", 20, 152, YES, "left", 16); sin(ctx, 20, 340, 192, A, 90, fz + z, YES); const g = e(0.25, 0.45); m(ctx, g, "toplam", 20, 244, TC.konum, "left", 16); saydam(ctx, g, () => sin(ctx, 20, 340, 310, z ? 0 : 2 * A, 90, fz, TC.konum, 4));
  satir(ctx, e, z ? [["Tepe ile çukur", TC.kuvvet, 0], ["buluşuyor.", TC.kuvvet, 0], ["Dalgalar birbirini", 0, 2.5], ["söndürür.", 0, 2.5], ["Düğüm: su kıpırdamaz.", TC.kuvvet, 4]] : [["Tepe ile tepe", TC.konum, 0], ["buluşuyor.", TC.konum, 0], ["Genlikler toplanır:", 0, 2.5], ["dalga güçlenir.", 0, 2.5], ["Dal: en çok salınım.", TC.konum, 4]], 360, 116);
}
