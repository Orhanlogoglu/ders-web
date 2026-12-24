// `matterWaves` (12. sınıf Madde ve Doğası, Maarif: madde dalgaları; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "yavas", duration: 6 }, { name: "hizli", duration: 6 }, { name: "buyuk", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const B = f === "buyuk", H = f === "hizli", x = 40 + ((sn * (H ? 90 : 36)) % 230), lam = H ? 16 : 44; m(ctx, 1, B ? "futbol topu" : "elektron", 30, 92, B ? TC.cizgi : TC.konum, "left", 17); if (!B) { kalem(ctx, Array.from({ length: 91 }, (_, i) => { const d = i - 45; return [x + d * 1.3 + 30, 200 - 40 * Math.exp((-d * d) / 500) * Math.sin((PI2 * d * 1.3) / lam)]; }), YESIL, 3.4); disk(ctx, x + 30, 200, 9, TC.konum); ok(ctx, x + 30, 262, x + 30 + (H ? 80 : 32), 262, TC.hiz, 4); } else { daire(ctx, x + 20, 200, 30, TC.cizgi, 3); kalem(ctx, elips(x + 20, 200, 11, 11, 0, PI2, 5), TC.cizgi, 2.6); ok(ctx, x + 20, 262, x + 80, 262, TC.hiz, 4); }
  satir(ctx, e, { yavas: [["Hareket eden elektrona", TC.konum, 0], ["bir dalga eşlik eder.", YESIL, 0], ["Yavaşsa dalga boyu", 0, 2], ["uzundur.", 0, 2]], hizli: [["Hızlanınca momentumu", TC.hiz, 0], ["artar, dalga boyu", YESIL, 0], ["kısalır.", YESIL, 0], ["*λ* = *h* / (*m*·*v*)", TC.konum, 2.5]], buyuk: [["Topun kütlesi çok", 0, 0], ["büyük: dalga boyu", 0, 0], ["ölçülemeyecek kadar", TC.kuvvet, 0], ["küçüktür.", TC.kuvvet, 0], ["Dalga gibi davranmaz.", 0, 3]] }[f], 356, 116);
}
