// `rutherfordScatter` (12. sınıf Madde ve Doğası, Maarif: Rutherford saçılması; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "beklenen", duration: 6 }, { name: "gozlenen", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const B = f === "beklenen"; if (B) [130, 200, 270].forEach((y) => { ctx.beginPath(); ctx.arc(200, y, 33, 0, 7); ctx.fillStyle = alfaRenk(TC.kuvvet, 0.25); ctx.fill(); daire(ctx, 200, y, 33, TC.kuvvet, 2.2); }); else [130, 200, 270].forEach((y) => { daire(ctx, 200, y, 33, alfaRenk(TC.soluk, 0.7), 1.6); disk(ctx, 200, y, 6, TC.kuvvet); }); const Y = [104, 118, 126.5, 144, 158, 172, 186, 200, 214, 228, 242, 256, 266, 284, 298]; Y.forEach((y0, i) => { const k = B ? 1 : Math.min(1, Math.max(0, p * 1.7 - 0.03 * i)), kk = B ? Math.min(1, Math.max(0, p * 1.7 - 0.02 * i)) : k, N = [[20, y0], [194, y0]]; let c = GUNES; if (!B) { if (y0 === 200) { N[1] = [184, 200]; N.push([30, 176]); c = TC.kuvvet; } else if (y0 === 126.5) { N.push([310, 80]); c = TUR; } else if (y0 === 266) { N.push([310, 316]); c = TUR; } else N.push([344, y0]); } else N.push([344, y0]); kalem(ctx, N, c, c === GUNES ? 1.8 : 3.2, { oran: kk }); }); m(ctx, 1, "alfa", 24, 82, GUNES, "left", 16); m(ctx, 1, "altın levha", 200, 330, TC.cizgi, "center", 16);
  satir(ctx, e, B ? [["Thomson'a göre", TC.kuvvet, 0], ["alfa taneciklerinin", GUNES, 0], ["hepsi düz geçmeliydi.", GUNES, 0]] : [["Çoğu düz geçti:", GUNES, 0], ["atomun çoğu boşluk.", GUNES, 0], ["Birazı saptı,", TUR, 3], ["çok azı geri döndü:", TC.kuvvet, 4.2], ["ağır ve artı yüklü bir", YESIL, 6], ["çekirdek var.", YESIL, 6]], 356, 110);
}
