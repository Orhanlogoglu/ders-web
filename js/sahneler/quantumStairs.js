// `quantumStairs` (12. sınıf Madde ve Doğası, Maarif: sürekli ve kesikli enerji; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "rampa", duration: 6 }, { name: "merdiven", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const R = f === "rampa"; kalem(ctx, [[36, 320], [36, 90]], TC.cizgi, 2.4); m(ctx, 1, "enerji", 28, 72, TC.cizgi, "left", 16); if (R) { kalem(ctx, [[60, 310], [320, 110]], TUR, 5); const z = 0.5 - 0.5 * Math.cos(sn * 1.3), x = 60 + 260 * z; disk(ctx, x - 9, 310 - 200 * z - 13, 14, TC.hiz); } else { const S = 5; for (let i = 0; i < S; i++) { const x = 54 + 47 * i, y = 310 - 46 * i; kalem(ctx, [[x, y], [x + 47, y], ...(i < S - 1 ? [[x + 47, y - 46]] : [])], YESIL, 5); yazi(ctx, i ? `${i > 1 ? i : ""}*h*·*f*` : "0", 346, y, { renk: YESIL, boyut: 16, ag: 700, hiza: "right" }); } const k = Math.min(4, Math.floor(sn / 1.3)); disk(ctx, 54 + 47 * k + 22, 310 - 46 * k - 17, 14, TC.hiz); }
  satir(ctx, e, R ? [["Klasik fizik:", TUR, 0], ["enerji rampa gibidir.", TUR, 0], ["Her değeri alabilir.", 0, 2]] : [["Planck (1900):", YESIL, 0], ["enerji merdiven gibi.", YESIL, 0], ["Basamak yüksekliği", 0, 2.5], ["*h*·*f*", TC.konum, 2.5], ["Ara değer yoktur.", 0, 4.2]], 372, 120);
}
