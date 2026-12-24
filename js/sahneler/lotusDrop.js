// `lotusDrop` (12. sınıf Madde ve Doğası, Maarif: nilüfer etkisi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "duz", duration: 5 }, { name: "nilufer", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const N = f === "nilufer", x = N ? 90 + 170 * e(0.35, 1) : 180; if (!N) { kutucuk(ctx, 30, 250, 300, 24, TC.soluk, 0.4, 3); dolu(ctx, elips(180, 250, 92, 34, 0, Math.PI), MAV, 0.6); kalem(ctx, elips(180, 250, 92, 34, 0, Math.PI), MAV, 3.4); for (const q of [-50, -10, 40]) disk(ctx, 180 + q, 246, 5, TUR); } else { for (let i = 0; i < 22; i++) { const X = 34 + 14 * i; kalem(ctx, [[X, 276], [X, 254], ...elips(X + 5, 254, 5, 7, Math.PI, 0), [X + 10, 276]], YES, 2.4); for (const s of [2, 5, 8]) kalem(ctx, [[X + s, 247], [X + s, 242]], YES, 1.4); } kalem(ctx, [[30, 278], [344, 278]], YES, 4); const R = 42; ctx.beginPath(); ctx.arc(x, 240 - R, R, 0, 7); ctx.fillStyle = alfaRenk(MAV, 0.5); ctx.fill(); daire(ctx, x, 240 - R, R, MAV, 3.4); for (let i = 0; i < 4; i++) { const q = 130 + 40 * i, al = x > q, a = (x - q) / R + Math.PI / 2; disk(ctx, al ? x + (R - 6) * Math.cos(a) : q, al ? 240 - R + (R - 6) * Math.sin(a) : 238, 5, TUR); } }
  satir(ctx, e, N ? [["Nilüfer yaprağında", YES, 0], ["nano çıkıntılar vardır.", YES, 0], ["Damla çok az noktaya", MAV, 2.5], ["değer, yuvarlanır.", MAV, 2.5], ["Giderken tozu da", TUR, 4.5], ["toplar.", TUR, 4.5]] : [["Düz yüzeyde damla", MAV, 0], ["yayılır, yapışır.", MAV, 0], ["Toz yerinde kalır.", TUR, 2]], 358, 116);
}
