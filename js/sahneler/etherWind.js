// `etherWind` (12. sınıf Madde ve Doğası, Maarif: esir düşüncesi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ses", duration: 5 }, { name: "esir", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "ses") { kutucuk(ctx, 40, 176, 34, 50, TC.konum, 0.5, 3); for (let i = 0; i < 5; i++) { const r = 30 + ((sn * 50 + 50 * i) % 250); yayC(ctx, 74, 200, r, -0.6, 0.6, alfaRenk(TC.hiz, 1 - r / 290), 3); } m(ctx, 1, "hava", 200, 306, TC.hiz, "center", 17); } else { gunes(ctx, 180, 200, 22); daire(ctx, 180, 200, 100, TC.soluk, 1.8); const a = sn * 0.5; top(ctx, 180 + 100 * Math.cos(a), 200 + 100 * Math.sin(a), 13, MAV); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = 24 + ((sn * 26 + 74 * i) % 310); ok(ctx, x, 100 + 66 * j, x + 26, 100 + 66 * j, alfaRenk(MOR, 0.55), 2.2); } m(ctx, 1, "esir (varsayım)", 30, 78, MOR, "left", 16); }
  satir(ctx, e, f === "ses" ? [["Ses havada ilerler.", TC.hiz, 0], ["Işık da bir ortamda", 0, 2], ["ilerliyor olmalı", 0, 2], ["diye düşünüldü.", 0, 2]] : [["Bu ortama esir dendi.", MOR, 0], ["Dünya esirin içinde", MAV, 2], ["30 km/s ile gidiyorsa", MAV, 2], ["bir “esir rüzgârı”", MOR, 4], ["ölçülebilmeliydi.", MOR, 4]], 356, 112);
}
