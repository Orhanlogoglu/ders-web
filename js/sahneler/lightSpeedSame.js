// `lightSpeedSame` (12. sınıf Madde ve Doğası, Maarif: ışık sürati herkes için aynı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "top", duration: 6 }, { name: "isik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const T = f === "top", k = (p * 1.6) % 1, x = 30 + 70 * k; dolu(ctx, [[x, 170], [x + 70, 170], [x + 100, 186], [x + 70, 202], [x, 202]], TC.hiz, 0.35); kalem(ctx, [[x, 170], [x + 70, 170], [x + 100, 186], [x + 70, 202], [x, 202], [x, 170]], TC.hiz, 3); ok(ctx, x + 20, 150, x + 70, 150, TC.hiz, 3.6); m(ctx, 1, T ? "20 m/s" : "0,5 *c*", x + 40, 130, TC.hiz, "center", 16); const X = x + 104 + 150 * k; if (T) disk(ctx, X, 186, 8, TC.konum); else kalem(ctx, [[x + 102, 186], [Math.min(X + 60, 344), 186]], SAR, 5); insan(ctx, 180, 318, { renk: TC.cizgi, s: 1.1 }); m(ctx, 1, T ? "topu 30 m/s görür" : "ışığı *c* ile görür", 180, 340, T ? TC.konum : SAR, "center", 16);
  satir(ctx, e, T ? [["Gemi 20 m/s ile gidiyor,", TC.hiz, 0], ["top gemiye göre 10 m/s.", TC.konum, 0], ["Yerdeki gözlemci:", 0, 2], ["20 + 10 = 30 m/s", 0, 2]] : [["Işıkta toplama olmaz!", SAR, 0], ["Gemi ne kadar hızlı", 0, 2], ["olursa olsun ışık", 0, 2], ["herkese göre *c* ile", SAR, 2], ["gider.", SAR, 2], ["*c* = 3·10⁸ m/s", YESIL, 5]], 352, 112);
}
