// `nanoStructures` (12. sınıf Madde ve Doğası, Maarif: tasarlanmış nanoyapılar; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "grafen", duration: 6 }, { name: "tup", duration: 7 }, { name: "nokta", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const r = 20, h3 = r * Math.sqrt(3); if (f === "nokta") [[MAV, 14, "2 nm"], [YES, 20, "3 nm"], [SAR, 26, "4 nm"], [KIR, 32, "6 nm"]].forEach(([c, q, a], i) => { const x = 42 + 76 * i, g = e(0.08 * i, 0.2 + 0.08 * i); ctx.beginPath(); ctx.arc(x, 190, q * 1.7, 0, 7); ctx.fillStyle = alfaRenk(c, 0.25 * g); ctx.fill(); top(ctx, x, 190, q, c); yazi(ctx, a, x, 270, { hiza: "center", boyut: 16, ag: 700, renk: c }); }); else { const T = f === "tup", F = (x, y) => (T ? [30 + x * 0.98, 200 + 62 * Math.sin((y / 200) * Math.PI - Math.PI / 2)] : [30 + x, 100 + y + 5 * Math.sin(x / 40 + sn * 2)]); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const x = i * h3 + (j % 2 ? h3 / 2 : 0) + 10, y = j * r * 1.5 + 10; if (x > 300) continue; const P = Array.from({ length: 7 }, (_, k) => F(x + r * Math.cos((Math.PI / 3) * k + Math.PI / 6), y + r * Math.sin((Math.PI / 3) * k + Math.PI / 6))); kalem(ctx, P, TC.hiz, 2.2); for (const q of P) disk(ctx, ...q, 3.4, TC.konum); } if (T) for (const x of [32, 326]) kalem(ctx, elips(x, 200, 13, 62), TC.cizgi, 2.4); }
  satir(ctx, e, { grafen: [["Grafen", TC.hiz, 0], ["Tek atom kalınlığında", 0, 1], ["karbon tabakası.", 0, 1], ["Saydam, esnek ve çok", YESIL, 2.6], ["iyi iletken.", YESIL, 2.6]], tup: [["Karbon nanotüp", TC.hiz, 0], ["Grafen tabakası boru", 0, 1], ["biçiminde kıvrılır.", 0, 1], ["Çok hafif, çelikten", YESIL, 3], ["çok daha sağlam.", YESIL, 3]], nokta: [["Kuantum noktaları", MOR, 0], ["Aynı madde, farklı boy:", 0, 1], ["farklı renk!", 0, 1], ["Küçüldükçe renk maviye", MAV, 3], ["kayar. Ekranlarda", MAV, 3], ["kullanılır.", MAV, 3]] }[f], 358, 110);
}
