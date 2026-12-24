// `levelJumps` (12. sınıf Madde ve Doğası, Maarif: enerji seviyeleri arasında geçiş; web'e özel, 2026-12-25).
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
const SV = [[0, "0"], [2.1, "2,1 eV"], [3.6, "3,6 eV"], [4.9, "4,9 eV"]], Yv = (E) => 316 - 44 * E;
const sev = (ctx) => SV.forEach(([E, a], i) => { kalem(ctx, [[90, Yv(E)], [270, Yv(E)]], TC.hiz, 3.2); yazi(ctx, a, 340, Yv(E), { hiza: "right", boyut: 16, ag: 700, renk: TC.hiz }); yazi(ctx, i ? `*n* = ${i + 1}` : "*n* = 1", 28, Yv(E), { boyut: 16, ag: 700 }); });
export const fazlar = [{ name: "tam", duration: 7 }, { name: "eksik", duration: 6 }, { name: "elektron", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  sev(ctx); const G = { tam: 3.6, eksik: 3.0, elektron: 3.0 }[f], z = f === "eksik" ? 0 : e(0.35, 0.55), H = f === "tam" ? 3.6 : f === "elektron" ? 2.1 : 0; top(ctx, 180, Yv(H * z) - 11, 10, TC.konum); if (f === "elektron") { const k = p / 0.35; if (k < 1) { top(ctx, 100 + 60 * k, 300 - 10, 7, TC.kuvvet); } else { const q = Math.min(1, (p - 0.35) / 0.5); top(ctx, 160 - 60 * q, 290 + 50 * q * 0.6, 7, TC.kuvvet); } m(ctx, 1, "gelen elektron: 3 eV", 90, 340, TC.kuvvet, "left", 16); } else { const k = Math.min(1, p / 0.35); if (f === "eksik" || k < 1) { const x = 20 + (f === "eksik" ? 270 * Math.min(1, p / 0.7) : 110 * k); sin(ctx, x, x + 50, 294, 8, 13, sn * 2, f === "tam" ? MOR : KIR, 3); } m(ctx, 1, `foton: ${ond(G, 1)} eV`, 90, 340, f === "tam" ? MOR : KIR, "left", 16); }
  satir(ctx, e, { tam: [["3,6 eV'luk foton tam", MOR, 0], ["seviye farkı kadar:", MOR, 0], ["soğurulur.", YESIL, 3]], eksik: [["3,0 eV'luk foton hiçbir", KIR, 0], ["farka eşit değil:", KIR, 0], ["soğurulmadan geçer.", TC.kuvvet, 3]], elektron: [["3,0 eV'luk elektron", TC.kuvvet, 0], ["enerjisinin 2,1 eV'unu", TC.konum, 2.8], ["verip atomu uyarır.", TC.konum, 2.8], ["Kalan 0,9 eV ile", YESIL, 5], ["yoluna gider.", YESIL, 5]] }[f], 362, 112);
}
