// `laserUses` (12. sınıf Madde ve Doğası, Maarif: lazerin kullanım alanları; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "olc", duration: 6 }, { name: "fiber", duration: 7 }, { name: "kes", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "olc") { kutucuk(ctx, 24, 184, 50, 30, KIR, 0.4, 3); kalem(ctx, [[320, 120], [320, 290]], TC.cizgi, 7); const k = (sn * 0.45) % 1, x = k < 0.5 ? 74 + 480 * k : 314 - 480 * (k - 0.5); kalem(ctx, [[74, 199], [316, 199]], alfaRenk(KIR, 0.45), 2.6); disk(ctx, x, 199, 7, KIR); olcuYatay(ctx, 250, 74, 318, TC.konum); m(ctx, 1, "*d* = *c*·*t* / 2", 196, 280, TC.konum, "center", 18); } else if (f === "fiber") { const Y = (x) => 200 + 50 * Math.sin((x - 30) / 48); for (const q of [-13, 13]) kalem(ctx, Array.from({ length: 61 }, (_, i) => [30 + 5 * i, Y(30 + 5 * i) + q]), TC.hiz, 3); for (let i = 0; i < 6; i++) { const x = 30 + ((sn * 80 + 50 * i) % 298); if (i !== 3) disk(ctx, x, Y(x) + 6 * Math.sin(x / 9), 6, KIR); } m(ctx, 1, "1 1 1 0 1 1", 180, 312, KIR, "center", 18); } else { const x = 60 + 220 * e(0, 1); kutucuk(ctx, 30, 230, 300, 22, TC.soluk, 0.5, 3); kalem(ctx, [[60, 224], [60, 258]], "#0B2347", 3); kalem(ctx, [[60, 241], [x, 241]], "#0B2347", 7); dolu(ctx, [[x - 22, 130], [x + 22, 130], [x, 232]], KIR, 0.45); kutucuk(ctx, x - 26, 92, 52, 38, KIR, 0.4, 3); for (let i = 0; i < 7; i++) { const a = -2.8 + 0.4 * i, r = 10 + ((sn * 60 + 9 * i) % 26); disk(ctx, x + r * Math.cos(a), 232 + r * Math.sin(a), 2.6, GUNES); } }
  satir(ctx, e, { olc: [["Lazer metre", KIR, 0], ["Işığın gidip dönme", 0, 1], ["süresinden uzaklık", 0, 1], ["bulunur.", 0, 1], ["Ay'ın uzaklığı da böyle", YESIL, 3], ["ölçülür.", YESIL, 3]], fiber: [["Fiber optik internet", KIR, 0], ["Işık atmaları cam lifte", 0, 1], ["tam yansıyarak ilerler.", 0, 1], ["Atma var: 1, yok: 0", YESIL, 3.5]], kes: [["Kesme ve ameliyat", KIR, 0], ["Mercek ışını çok küçük", 0, 1], ["bir noktada toplar.", 0, 1], ["Metal bile eriyip", YESIL, 3], ["kesilir; göz ameliyatı", YESIL, 3], ["da böyle yapılır.", YESIL, 3]] }[f], 354, 112);
}
