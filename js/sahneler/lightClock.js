// `lightClock` (12. sınıf Madde ve Doğası, Maarif: ışık saati; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "icte", duration: 7 }, { name: "disarida", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const D = f === "disarida", T2 = 1.6, u = (sn / T2) % 2, h1 = u < 1 ? u : 2 - u, Y = (q) => 282 - 150 * q; if (!D) { kalem(ctx, [[130, 124], [230, 124]], TC.hiz, 7); kalem(ctx, [[130, 290], [230, 290]], TC.hiz, 7); kalem(ctx, [[180, 132], [180, 282]], alfaRenk(SAR, 0.4), 3); disk(ctx, 180, Y(h1), 10, SAR); } else { const Tk = 2.6, t = (sn / Tk) % 2, X = (q) => 60 + 110 * q, hh = (q) => (q < 1 ? q : 2 - q); for (const q of [0, 1, 2]) saydam(ctx, Math.abs(q - t) < 0.5 ? 0.35 : 0.18, () => { kalem(ctx, [[X(q) - 34, 124], [X(q) + 34, 124]], TC.hiz, 5); kalem(ctx, [[X(q) - 34, 290], [X(q) + 34, 290]], TC.hiz, 5); }); kalem(ctx, [[X(t) - 34, 124], [X(t) + 34, 124]], TC.hiz, 7); kalem(ctx, [[X(t) - 34, 290], [X(t) + 34, 290]], TC.hiz, 7); kalem(ctx, t < 1 ? [[X(0), 282], [X(t), Y(t)]] : [[X(0), 282], [X(1), 132], [X(t), Y(hh(t))]], alfaRenk(SAR, 0.6), 3); disk(ctx, X(t), Y(hh(t)), 10, SAR); ok(ctx, 60, 322, 170, 322, TC.hiz, 3.6); }
  satir(ctx, e, D ? [["Yerden bakana göre", TC.konum, 0], ["ışık eğik ve daha uzun", SAR, 0], ["bir yol alır.", SAR, 0], ["Işığın sürati aynı", 0, 3], ["olduğundan tik daha", YESIL, 3], ["uzun sürer: saat yavaş.", YESIL, 3]] : [["Işık iki ayna arasında", SAR, 0], ["gidip gelir: bir tik.", SAR, 0], ["Saatle birlikte giden", TC.hiz, 2.5], ["ışığı dümdüz görür.", TC.hiz, 2.5]], 352, 112);
}
