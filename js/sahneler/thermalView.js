// `thermalView` (12. sınıf Dalgalar, Maarif: termal kamera; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "goster", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  insan(ctx, 70, 300, { renk: TUR, s: 2.4 }); kutucuk(ctx, 110, 240, 34, 60, MAV, 0.4, 2.6); for (let i = 0; i < 3; i++) sin(ctx, 104, 176, 176 + 24 * i, 6, 26, sn, KIR, 2.6); kutuY(ctx, 180, 166, 44, 56, TC.cizgi, ""); daire(ctx, 184, 194, 11, TC.cizgi, 2.6); const z = e(0.15, 0.4); kutucuk(ctx, 240, 120, 104, 160, "#0B2347", 0.9, 2.8); saydam(ctx, z, () => { [[34, TC.kuvvet], [26, TUR], [15, SAR]].forEach(([r, c]) => { ctx.fillStyle = alfaRenk(c, 0.7); ctx.beginPath(); ctx.ellipse(280, 214, r * 0.62, r * 1.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(280, 152, r * 0.56, 0, 7); ctx.fill(); }); ctx.fillStyle = alfaRenk(MAV, 0.8); ctx.fillRect(312, 212, 18, 42); });
  satir(ctx, e, [["Her cisim kızılötesi", KIR, 0], ["ışıma yayar; sıcak", KIR, 0], ["cisim daha çok yayar.", KIR, 0], ["Sıcak yer açık renk,", SAR, 3], ["soğuk yer koyu görünür.", MAV, 3], ["Karanlıkta da çalışır.", YESIL, 4.6]], 358, 104);
}
