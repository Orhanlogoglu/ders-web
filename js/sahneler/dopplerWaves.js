// `dopplerWaves` (12. sınıf Dalgalar, Maarif: Doppler olayı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ses", duration: 8 }, { name: "isik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "ses") { const x = 80 + 24 * sn, k = 1.1; kirp(ctx, 14, 60, 335, 270, () => { for (let i = 0; i < 40; i++) { const t0 = i * 0.42 - 4, d = sn - t0; if (d > 0) yayC(ctx, 80 + 24 * t0, 195, 52 * d, 0, 7, alfaRenk(TC.hiz, Math.max(0.12, 0.9 - d * 0.14)), 2.2); } }); araba(ctx, x, 210, { renk: TC.konum, s: 0.8 }); m(ctx, 1, "kalın ses", 24, 316, KIR, "left", 17); m(ctx, 1, "ince ses", 338, 316, MAV, "right", 17); }
  else { const S1 = [60, 110, 200, 270], z = e(0.2, 0.6); const R = (y, d, ad, c) => { GOKK.slice().reverse().forEach((c1, i) => { ctx.fillStyle = alfaRenk(c1, 0.55); ctx.fillRect(20 + 53 * i, y, 53.5, 38); }); kalem(ctx, [[20, y], [338, y], [338, y + 38], [20, y + 38], [20, y]], TC.cizgi, 1.8); S1.forEach((q) => kalem(ctx, [[20 + q + d, y], [20 + q + d, y + 38]], "#0B2347", 4)); m(ctx, 1, ad, 20, y - 16, c, "left", 16); }; R(92, 0, "duran yıldız", TC.cizgi); R(188, -26 * z, "yaklaşan: maviye kayar", MAV); R(284, 32 * z, "uzaklaşan: kırmızıya kayar", KIR); }
  satir(ctx, e, f === "ses" ? [["Kaynak yaklaşırken", 0, 0], ["dalgalar sıkışır,", MAV, 0], ["frekans artar.", MAV, 0], ["Uzaklaşırken dalgalar", 0, 3], ["seyrekleşir, frekans", KIR, 3], ["azalır.", KIR, 3]] : [["Işıkta da olur.", 0, 0], ["Çizgiler yer değiştirir.", 0, 1], ["Gökadaların çoğu", KIR, 3.5], ["kırmızıya kayar:", KIR, 3.5], ["evren genişliyor.", TC.konum, 4.5]], 358, 104);
}
