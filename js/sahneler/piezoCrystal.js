// `piezoCrystal` (12. sınıf Dalgalar, Maarif: dönüştürücü: piezoelektrik kristal; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ses", duration: 7 }, { name: "sinyal", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const s = Math.sin(PI2 * sn * 0.6), k = 16 * s, G = f === "ses"; kutucuk(ctx, 130 - k / 2, 140, 70 + k, 120, YES, 0.3, 3); kalem(ctx, [[130 - k / 2, 140], [130 - k / 2, 100], [60, 100], [60, 180]], TC.konum, 3); kalem(ctx, [[200 + k / 2, 260], [200 + k / 2, 306], [60, 306], [60, 220]], TC.konum, 3); daire(ctx, 60, 200, 20, TC.konum, 3); m(ctx, 1, G ? "~" : "V", 60, 201, TC.konum, "center", 22); for (let i = 0; i < 4; i++) { const q = ((sn * 34 + i * 30) % 120); const x = G ? 214 + q : 334 - q; kalem(ctx, [[x, 160], [x, 240]], alfaRenk(TC.hiz, 0.9 - 0.5 * (G ? q : 120 - q) / 120), 3); } m(ctx, 1, "kristal", 165, 200, TC.cizgi, "center", 16);
  satir(ctx, e, G ? [["Değişken gerilim", TC.konum, 0], ["kristali titreştirir:", YES, 0], ["ses dalgası çıkar.", TC.hiz, 1.5]] : [["Dönen yankı kristali", TC.hiz, 0], ["sıkıştırır: gerilim", TC.konum, 1], ["oluşur.", TC.konum, 1], ["Bir enerji türünü", 0, 3], ["ötekine çeviren aygıta", 0, 3], ["dönüştürücü denir.", 0, 3]], 354, 116);
}
