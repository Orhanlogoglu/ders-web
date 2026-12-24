// `atomSpectrum` (12. sınıf Madde ve Doğası, Maarif: çizgi tayfı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "beyaz", duration: 4 }, { name: "gaz", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const G2 = f === "gaz"; m(ctx, 1, "beyaz ışık", 30, 90, TC.cizgi, "left", 16); GOKK.forEach((c, i) => { ctx.fillStyle = alfaRenk(c, 0.75); ctx.fillRect(30 + 50 * i, 106, 50.5, 44); }); if (G2) { m(ctx, 1, "hidrojen", 30, 192, YESIL, "left", 16); kutucuk(ctx, 30, 208, 300, 44, "#0B2347", 0.8, 1.6); [[656, KIR], [486, "#6FD3E8"], [434, MAV], [410, MRR]].forEach(([l, c], i) => { const g = e(0.1 + 0.1 * i, 0.2 + 0.1 * i); kalem(ctx, [[330 - (l - 400), 208], [330 - (l - 400), 252]], alfaRenk(c, g), 5); }); m(ctx, 1, "700 nm", 30, 276, TC.soluk, "left", 14); m(ctx, 1, "400 nm", 330, 276, TC.soluk, "right", 14); }
  satir(ctx, e, G2 ? [["Uyarılmış hidrojen gazı", YESIL, 0], ["yalnız belirli renkler", YESIL, 0], ["yayar.", YESIL, 0], ["Çizgiler, enerji", TC.konum, 3], ["seviyelerinin kanıtı ve", TC.konum, 3], ["elementin parmak izidir.", TC.konum, 3]] : [["Beyaz ışığın tayfı", 0, 0], ["süreklidir: bütün", 0, 0], ["renkler vardır.", 0, 0]], 352, 110);
}
