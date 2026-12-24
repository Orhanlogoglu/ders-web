// `populationInv` (12. sınıf Madde ve Doğası, Maarif: nüfus terslenmesi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "normal", duration: 5 }, { name: "ters", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const n = f === "normal" ? 2 : 2 + Math.floor(7.99 * e(0.1, 0.6)); for (const [y, a] of [[150, "üst seviye"], [280, "alt seviye"]]) { kalem(ctx, [[40, y], [320, y]], TC.hiz, 3.4); m(ctx, 1, a, 40, y + 20, TC.hiz, "left", 15); } for (let i = 0; i < 12; i++) { const U = i < n; disk(ctx, 52 + 23 * i, (U ? 150 : 280) - 12, 9, U ? KIR : TC.konum); } if (f === "ters") for (let i = 0; i < 4; i++) ok(ctx, 100 + 56 * i, 250 - ((sn * 30) % 20), 100 + 56 * i, 200 - ((sn * 30) % 20), YESIL, 3.4); if (f === "ters") m(ctx, 1, "pompa", 180, 330, YESIL, "center", 17);
  satir(ctx, e, f === "normal" ? [["Normalde atomların", TC.konum, 0], ["çoğu alt seviyededir.", TC.konum, 0], ["Gelen fotonlar yutulur,", 0, 2], ["ışık çoğalmaz.", 0, 2]] : [["Pompa enerji verir:", YESIL, 0], ["çoğu atom üst seviyeye", KIR, 2], ["çıkar.", KIR, 2], ["Buna nüfus terslenmesi", TC.konum, 4.5], ["denir; ışık çoğalır.", TC.konum, 4.5]], 352, 116);
}
