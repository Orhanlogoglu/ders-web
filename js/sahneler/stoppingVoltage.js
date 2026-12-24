// `stoppingVoltage` (12. sınıf Madde ve Doğası, Maarif: durdurma gerilimi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ileri", duration: 6 }, { name: "ters", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const T = f === "ters", V = T ? -0.8 * e(0.15, 0.6) : 0, son = T && V <= -0.79; kalem(ctx, [[60, 90], [60, 210]], TC.hiz, 8); kalem(ctx, [[310, 90], [310, 210]], T ? TC.kuvvet : TC.ivme, 8); m(ctx, 1, T ? "−" : "+", 332, 150, T ? TC.kuvvet : TC.ivme, "center", 26); m(ctx, 1, "katot", 60, 232, TC.hiz, "center", 16); m(ctx, 1, "anot", 310, 232, TC.ivme, "center", 16); for (let i = 0; i < 4; i++) { const k = (sn * 0.4 + i / 4) % 1, u = T ? (son ? 0.96 * Math.sin(Math.PI * k) : k) : k; disk(ctx, 70 + 230 * u, 108 + 28 * i, 7, TC.konum); } m(ctx, 1, "akım", 24, 280, TC.cizgi, "left", 16); kutucuk(ctx, 90, 270, 220, 20, TC.cizgi, 0.06, 2); kutucuk(ctx, 90, 270, Math.max(1, 220 * (1 + V / 0.8)), 20, TC.konum, 0.55, 1.6); m(ctx, 1, T ? `gerilim: ${ond(V, 1).replace("-", "−")} V` : "gerilim: +1 V", 24, 322, T ? TC.kuvvet : TC.cizgi, "left", 18);
  satir(ctx, e, T ? [["Üreteç ters bağlanınca", TC.kuvvet, 0], ["anot elektronları iter.", TC.kuvvet, 0], ["0,8 V'ta en hızlı", TC.konum, 5], ["elektron bile durur.", TC.konum, 5], ["En büyük kinetik enerji:", YESIL, 6.2], ["0,8 eV", YESIL, 6.2]] : [["Sökülen elektronlar", TC.konum, 0], ["anoda ulaşır,", TC.konum, 0], ["devreden akım geçer.", 0, 2]], 352, 110);
}
