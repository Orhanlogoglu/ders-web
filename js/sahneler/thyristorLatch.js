// `thyristorLatch` (12. sınıf Madde ve Doğası, Maarif: tristör; web'e özel, 2026-12-25).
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
const devreC = (ctx, a, sn, yon = 1) => { kalem(ctx, [[60, 130], [60, 300], [170, 300]], TC.cizgi, 2.8); kalem(ctx, [[190, 300], [310, 300], [310, 232]], TC.cizgi, 2.8); kalem(ctx, [[310, 196], [310, 130]], TC.cizgi, 2.8); ampulC(ctx, 310, 214, a); const P = yon > 0 ? [170, 190] : [190, 170]; kalem(ctx, [[P[0], 276], [P[0], 324]], TC.cizgi, 3.4); kalem(ctx, [[P[1], 288], [P[1], 312]], TC.cizgi, 6); yazi(ctx, "+", P[0] + (yon > 0 ? -16 : 16), 278, { hiza: "center", renk: TC.kuvvet, boyut: 20, ag: 700 }); yazi(ctx, "−", P[1] + (yon > 0 ? 16 : -16), 278, { hiza: "center", renk: TC.hiz, boyut: 20, ag: 700 }); if (a > 0.1) { const L = [[60, 300], [60, 130], [310, 130], [310, 300], [60, 300]], S = [170, 250, 170, 250], T = 840; for (let i = 0; i < 7; i++) { let q = (sn * 60 + (i * T) / 7) % T, j = 0; while (q > S[j]) q -= S[j++]; const k = q / S[j]; disk(ctx, L[j][0] + (L[j + 1][0] - L[j][0]) * k, L[j][1] + (L[j + 1][1] - L[j][1]) * k, 5, YESIL); } } };
export const fazlar = [{ name: "bekle", duration: 5 }, { name: "tetik", duration: 6 }, { name: "kal", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const a = f === "bekle" ? 0 : f === "tetik" ? e(0.4, 0.6) : 1; devreC(ctx, a, sn, 1); kalem(ctx, [[60, 130], [150, 130]], TC.cizgi, 2.8); kalem(ctx, [[200, 130], [310, 130]], TC.cizgi, 2.8); const c = a > 0.5 ? YESIL : TC.soluk; dolu(ctx, [[152, 104], [152, 156], [198, 130]], c, 0.4); kalem(ctx, [[152, 104], [152, 156], [198, 130], [152, 104]], c, 3); kalem(ctx, [[200, 104], [200, 156]], c, 5); kalem(ctx, [[200, 146], [222, 184]], TC.konum, 3); m(ctx, 1, "tetik ucu", 214, 200, TC.konum, "center", 15); m(ctx, 1, "tristör", 175, 84, c, "center", 17); if (f === "tetik" && p < 0.6) { const u = Math.min(1, p / 0.4); disk(ctx, 240 - 38 * u, 215 - 66 * u, 8, TC.konum); }
  satir(ctx, e, { bekle: [["Tristör, tetik ucu olan", 0, 0], ["bir diyot gibidir.", 0, 0], ["Tetiklenmeden", TC.kuvvet, 2], ["iletmez.", TC.kuvvet, 2]], tetik: [["Tetik ucuna kısa bir", TC.konum, 0], ["akım verilince", TC.konum, 0], ["iletime geçer.", YESIL, 3]], kal: [["Tetik kesilse de", 0, 0], ["iletmeyi sürdürür.", YESIL, 0], ["Lamba kısıcıda ve", 0, 3], ["motor hız denetiminde", 0, 3], ["kullanılır.", 0, 3]] }[f], 356, 110);
}
