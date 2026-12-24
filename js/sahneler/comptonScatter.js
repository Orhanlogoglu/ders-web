// `comptonScatter` (12. sınıf Madde ve Doğası, Maarif: Compton saçılması; web'e özel, 2026-12-25).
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
const e2 = (p) => { const q = (p * 3) % 1; return Math.min(1, q * 1.6); };
export const fazlar = [{ name: "once", duration: 5 }, { name: "sonra", duration: 7 }, { name: "aci", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const C = [170, 200]; if (f === "once") { const k = Math.min(1, p / 0.9); disk(ctx, ...C, 12, TC.konum); m(ctx, 1, "elektron", 170, 232, TC.konum, "center", 16); const x = 20 + 90 * k; sin(ctx, x, x + 46, 200, 11, 11, sn * 2, MOR, 3.2); m(ctx, 1, "X-ışını fotonu", 24, 166, MOR, "left", 16); } else { const A = f === "sonra" ? 0.9 : [0.5, 1.4, 2.7][Math.min(2, Math.floor(p * 3))], k = f === "sonra" ? e(0, 0.7) : e2(p), lam = 11 + 7 * (1 - Math.cos(A)), r = 24 + 74 * k, B = -Math.atan2(Math.sin(A), 1.6 - Math.cos(A)) * -1; kalem(ctx, [[20, 200], [340, 200]], alfaRenk(TC.soluk, 0.5), 1.6, { kesik: [6, 6] }); sin(ctx, C[0] + r * Math.cos(A), C[0] + (r + 48) * Math.cos(A), C[1] - r * Math.sin(A), 11, lam, sn * 2, KIR, 3.2, C[1] - (r + 48) * Math.sin(A)); disk(ctx, C[0] + r * 1.1 * Math.cos(B), C[1] + r * 1.1 * Math.sin(B), 12, TC.konum); ok(ctx, C[0], C[1], C[0] + (r - 6) * Math.cos(B), C[1] + (r - 6) * Math.sin(B), alfaRenk(TC.konum, 0.7), 2.6); m(ctx, 1, `açı: ${Math.round((A * 180) / Math.PI)}°`, 24, 330, TC.cizgi, "left", 17); }
  satir(ctx, e, { once: [["Kısa dalga boylu", MOR, 0], ["X-ışını fotonu, duran", MOR, 0], ["bir elektrona gelir.", TC.konum, 0]], sonra: [["Foton enerjisinin", KIR, 0], ["bir kısmını verir.", KIR, 0], ["Dalga boyu uzar,", KIR, 2], ["yönü değişir.", KIR, 2], ["Elektron geri teper.", TC.konum, 4]], aci: [["Saçılma açısı", 0, 0], ["büyüdükçe foton daha", KIR, 0], ["çok enerji verir,", KIR, 0], ["dalga boyu daha çok", KIR, 0], ["uzar.", KIR, 0], ["Sürati hep *c*'dir.", YESIL, 4]] }[f], 356, 110);
}
