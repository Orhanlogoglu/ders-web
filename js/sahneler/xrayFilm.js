// `xrayFilm` (12. sınıf Dalgalar, Maarif: X ışınıyla görüntüleme; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "gec", duration: 8 }, { name: "bagaj", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const BG = f === "bagaj"; kutuY(ctx, 16, 170, 54, 54, TC.cizgi, "tüp"); for (let i = 0; i < 5; i++) { const y = 116 + 40 * i, kem = i === 2; sin(ctx, 74, 170, y, 6, 14, sn, TC.hiz, 2.6); sin(ctx, 212, kem ? 226 : 272, y, kem ? 3 : 5, 14, sn, alfaRenk(TC.hiz, kem ? 0.4 : 0.9), 2.4); } if (BG) { kutucuk(ctx, 170, 96, 44, 204, TUR, 0.2, 2.8); kutucuk(ctx, 178, 176, 28, 40, TC.cizgi, 0.8, 2.6); } else { kutucuk(ctx, 170, 96, 42, 204, TUR, 0.25, 2.8); kutucuk(ctx, 180, 178, 22, 36, TC.cizgi, 0.85, 2.6); } kutucuk(ctx, 280, 96, 44, 204, "#0B2347", 0.85, 2.8); kutucuk(ctx, 286, 176, 32, 40, TC.cizgi, 0.85 * e(0.2, 0.5), 1.2); m(ctx, 1, BG ? "bavul" : "kol", 191, 318, TUR, "center", 16); m(ctx, 1, "dedektör", 302, 318, TC.cizgi, "center", 16);
  satir(ctx, e, BG ? [["Bagaj taraması:", TC.konum, 0], ["yoğun metal X ışınını", 0, 1.5], ["çok soğurur, belirgin", 0, 1.5], ["görünür.", 0, 1.5], ["Bavul açılmadan içi", YESIL, 3.5], ["görülür.", YESIL, 3.5]] : [["Kas X ışınını geçirir:", TUR, 0], ["dedektör koyu.", 0, 1], ["Kemik soğurur:", TC.cizgi, 2.5], ["dedektör açık.", 0, 2.5], ["İyonlaştırır: kurşun", TC.kuvvet, 4], ["önlükle korunulur.", TC.kuvvet, 4]], 348, 104);
}
