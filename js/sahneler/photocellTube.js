// `photocellTube` (12. sınıf Madde ve Doğası, Maarif: fotosel devresi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 2.6, y1 = y) => { if (Math.hypot(x1 - x0, y1 - y) > 3) { const L = Math.hypot(x1 - x0, y1 - y), n = [-(y1 - y) / L, (x1 - x0) / L]; kalem(ctx, Array.from({ length: 81 }, (_, i) => { const s = (L * i) / 80, q = -A * Math.sin(PI2 * (s / lam - faz)); return [x0 + ((x1 - x0) * i) / 80 + n[0] * q, y + ((y1 - y) * i) / 80 + n[1] * q]; }), renk, kal); } };
const kutuY = (ctx, x, y, en, boy, renk, ad, bo = 16) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: bo, ag: 700 }); };
const top = (ctx, x, y, r, renk, ad, bo = 16) => { disk(ctx, x, y, r, renk); if (ad) yazi(ctx, ad, x, y + 1, { hiza: "center", boyut: bo, ag: 700, renk: "#0B2347" }); };
const ampulC = (ctx, x, y, a) => { if (a > 0.02) { ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fillStyle = alfaRenk(GUNES, 0.35 * a); ctx.fill(); } daire(ctx, x, y, 18, a > 0.3 ? GUNES : TC.soluk, 3); kalem(ctx, [[x - 6, y + 8], [x - 4, y - 6], [x + 4, y - 6], [x + 6, y + 8]], a > 0.3 ? GUNES : TC.soluk, 2.2); };
export const fazlar = [{ name: "karanlik", duration: 5 }, { name: "isik", duration: 7 }, { name: "siddet", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const K = f === "karanlik", n = f === "siddet" ? 6 : 3; kalem(ctx, [...elips(180, 150, 130, 58), [310, 150]], TC.cizgi, 2.8); kalem(ctx, elips(116, 150, 34, 42, 1.9, 4.4), TC.hiz, 7); kalem(ctx, [[250, 126], [250, 174]], TC.ivme, 6); m(ctx, 1, "katot", 90, 222, TC.hiz, "center", 16); m(ctx, 1, "anot", 262, 222, TC.ivme, "center", 16); kalem(ctx, [[82, 150], [30, 150], [30, 300], [130, 300]], TC.cizgi, 2.6); kalem(ctx, [[250, 150], [334, 150], [334, 300], [230, 300]], TC.cizgi, 2.6); daire(ctx, 180, 300, 50, TC.cizgi, 2.8); const a = -2.4 + (K ? 0 : n === 3 ? 0.8 : 1.6) * e(0.1, 0.4); kalem(ctx, [[180, 318], [180 + 40 * Math.cos(a), 318 + 40 * Math.sin(a)]], TC.kuvvet, 3.4); m(ctx, 1, "A", 180, 336, TC.cizgi, "center", 16); if (!K) for (let i = 0; i < n; i++) { const k = (sn * 0.5 + i / n) % 1, y = 124 + (52 / n) * (i + 0.5); disk(ctx, 88 + 160 * k, y, 6, TC.konum); sin(ctx, 150 + 14 * i, 98 + 4 * i, 62, 5, 14, sn, MRR, 2.4, y - 4); }
  satir(ctx, e, { karanlik: [["Havası boşaltılmış", 0, 0], ["tüpte iki levha.", 0, 0], ["Karanlıkta akım yok.", TC.soluk, 2]], isik: [["Işık katottan elektron", MRR, 0], ["söker.", MRR, 0], ["Elektronlar anoda", TC.konum, 2], ["gider: akım geçer.", TC.konum, 2]], siddet: [["Işık şiddeti 2 katı:", MRR, 0], ["2 kat foton gelir.", MRR, 0], ["2 kat elektron sökülür,", TC.konum, 2], ["akım 2 katına çıkar.", TC.konum, 2], ["Elektronların en büyük", 0, 4.2], ["enerjisi değişmez.", 0, 4.2]] }[f], 356, 104);
}
