// `nucleusForces` (12. sınıf Madde ve Doğası, Maarif: çekirdekteki kuvvetler; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "kucuk", duration: 7 }, { name: "buyuk", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const B = f === "buyuk", n = B ? 34 : 6, r = B ? 11 : 20; for (let i = 0; i < n; i++) { const a = i * 2.39996, q = (B ? 13.2 : 19) * Math.sqrt(i + 0.4), t = B ? 1.5 * Math.sin(sn * 9 + i * 3) : 0; top(ctx, 170 + q * Math.cos(a) + t, 196 + q * Math.sin(a), r, i % 5 < 2 ? TC.kuvvet : TC.soluk, B ? null : i % 5 < 2 ? "p" : "n", 15); } if (!B) { for (const s of [-1, 1]) { ok(ctx, 170 + s * 118, 170, 170 + s * 76, 170, YES, 4.4); ok(ctx, 170 + s * 76, 230, 170 + s * 104, 230, TC.kuvvet, 3); } m(ctx, 1, "çekme", 170, 100, YES, "center", 17); m(ctx, 1, "itme", 170, 300, TC.kuvvet, "center", 17); } else { for (let i = 0; i < 8; i++) { const a = (PI2 * i) / 8; ok(ctx, 170 + 88 * Math.cos(a), 196 + 88 * Math.sin(a), 170 + 118 * Math.cos(a), 196 + 118 * Math.sin(a), TC.kuvvet, 3.4); } }
  satir(ctx, e, B ? [["Çok büyük çekirdekte", TC.kuvvet, 0], ["protonlar birbirini", TC.kuvvet, 0], ["iter, güçlü kuvvet ise", YES, 1.5], ["yalnız komşuları tutar.", YES, 1.5], ["Çekirdek kararsız olur:", TC.konum, 4], ["ışıma yapar.", TC.konum, 4]] : [["Protonlar birbirini iter.", TC.kuvvet, 0], ["Güçlü nükleer kuvvet", YES, 1.5], ["komşu nükleonları", YES, 1.5], ["çeker ve üstün gelir.", YES, 1.5], ["Çekirdek kararlıdır.", TC.konum, 4]], 352, 110);
}
