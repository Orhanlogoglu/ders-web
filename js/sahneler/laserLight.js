// `laserLight` (12. sınıf Madde ve Doğası, Maarif: lamba ve lazer ışığı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "renk", duration: 6 }, { name: "faz", duration: 6 }, { name: "yon", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const L = [KIR, TUR, SAR, YES, MAV]; m(ctx, 1, "lamba", 30, 84, SAR, "left", 17); m(ctx, 1, "lazer", 30, 226, KIR, "left", 17); if (f === "yon") { for (let i = 0; i < 16; i++) { const a = (PI2 * i) / 16; kalem(ctx, [[190 + 30 * Math.cos(a), 146 + 30 * Math.sin(a)], [190 + 118 * Math.cos(a), 146 + 62 * Math.sin(a)]], alfaRenk(SAR, 0.7), 2.6); } ampulC(ctx, 190, 146, 1); kutucuk(ctx, 26, 264, 54, 30, KIR, 0.5, 3); kalem(ctx, [[82, 279], [334, 279]], KIR, 6); } else { for (let i = 0; i < 5; i++) { const fz = f === "faz" ? i * 0.37 : i * 0.2; sin(ctx, 40, 330, 108 + 20 * i, 7, f === "renk" ? 44 - 6 * i : 30 + 3 * ((i * 2) % 5), sn * 0.6 + fz, L[i], 2.6); sin(ctx, 40, 330, 250 + 20 * i, 7, 36, sn * 0.6, KIR, 2.6); } }
  satir(ctx, e, { renk: [["Lamba: çok renkli", SAR, 0], ["Lazer: tek renkli", KIR, 1.5], ["Bütün fotonların", 0, 3], ["enerjisi aynıdır.", 0, 3]], faz: [["Lamba: dalgalar", SAR, 0], ["düzensiz.", SAR, 0], ["Lazer: tepeler hep", KIR, 1.5], ["birlikte, aynı fazda.", KIR, 1.5]], yon: [["Lamba: her yöne", SAR, 0], ["dağılır.", SAR, 0], ["Lazer: dar ve paralel;", KIR, 1.5], ["uzağa küçük bir nokta", KIR, 1.5], ["olarak ulaşır.", KIR, 1.5], ["Asla göze tutulmaz!", TC.kuvvet, 3.5]] }[f], 360, 112);
}
