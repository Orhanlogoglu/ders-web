// `ultrasoundProbe` (12. sınıf Dalgalar, Maarif: ultrason; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "gonder", duration: 8 }, { name: "goruntu", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  kutucuk(ctx, 60, 64, 60, 34, TC.cizgi, 0.3, 2.8); m(ctx, 1, "prob", 90, 81, TC.cizgi, "center", 15); dolu(ctx, [[60, 98], [120, 98], [124, 106], [56, 106]], TC.hiz, 0.6); kalem(ctx, [[16, 108], [186, 108]], TUR, 3.4); const O = [90, 230]; daire(ctx, ...O, 56, TUR, 2.8); daire(ctx, O[0] - 8, O[1] - 14, 17, TC.konum, 2.6); kalem(ctx, elips(O[0] + 8, O[1] + 18, 24, 15), TC.konum, 2.6); const z = (sn * 0.35) % 1, k = z < 0.5 ? 2 * z : 2 - 2 * z; for (let i = 0; i < 3; i++) { const y = 112 + 62 * k - (z < 0.5 ? 1 : -1) * 8 * i; if (y > 110) kalem(ctx, [[68, y], [112, y]], z < 0.5 ? TC.hiz : TC.konum, 2.6); } const g = f === "goruntu" ? e(0.05, 0.4) : 0.15; kutucuk(ctx, 206, 110, 136, 176, TC.cizgi, 0.06, 2.8); saydam(ctx, g, () => { dolu(ctx, [[274, 118], [334, 278], [214, 278]], TC.cizgi, 0.12); daire(ctx, 274, 220, 38, TC.cizgi, 5); daire(ctx, 268, 208, 11, TC.cizgi, 4); kalem(ctx, elips(280, 230, 16, 10), TC.cizgi, 4); }); m(ctx, 1, "jel", 142, 98, TC.hiz, "center", 15);
  satir(ctx, e, f === "gonder" ? [["Duyulmayan ses", TC.hiz, 0], ["dalgaları gönderilir.", TC.hiz, 0], ["Doku sınırlarından", TC.konum, 2.5], ["yankılar döner.", TC.konum, 2.5], ["Jel arada hava", 0, 4], ["kalmasını önler.", 0, 4]] : [["Geç dönen yankı", 0, 0], ["derinden gelir.", 0, 0], ["Güçlü yankı parlak", 0, 2.5], ["görünür.", 0, 2.5], ["İyonlaştırmaz: bebek", YESIL, 4], ["güvenle izlenir.", YESIL, 4]], 360, 104);
}
