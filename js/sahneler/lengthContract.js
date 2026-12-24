// `lengthContract` (12. sınıf Madde ve Doğası, Maarif: uzunluk kısalması; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "dur", duration: 5 }, { name: "hizli", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hizli", z = H ? e(0.1, 0.5) : 0, L = 250 * (1 - 0.4 * z), x = 180 - L / 2, P = [[x, 160], [x + 0.75 * L, 160], [x + L, 196], [x + 0.75 * L, 232], [x, 232]]; if (H) { kalem(ctx, [[55, 160], [242, 160], [305, 196], [242, 232], [55, 232], [55, 160]], alfaRenk(TC.soluk, 0.6), 2, { kesik: [7, 6] }); } dolu(ctx, P, TC.hiz, 0.35); kalem(ctx, [...P, P[0]], TC.hiz, 3.4); for (const q of [0.2, 0.4, 0.6]) kalem(ctx, elips(x + q * L, 196, 14 * (1 - 0.4 * z), 14), TC.cizgi, 2.6); olcuYatay(ctx, 270, x, x + L, TC.konum); m(ctx, 1, H ? `${ond(100 - 40 * z, 0)} m` : "100 m", 180, 296, TC.konum, "center", 18); if (H) { ok(ctx, 150, 124, 230, 124, TC.kuvvet, 4.4); m(ctx, 1, "0,8 *c*", 190, 100, TC.kuvvet, "center", 17); }
  satir(ctx, e, H ? [["0,8 *c* ile geçen gemi", TC.kuvvet, 0], ["yerden 60 m ölçülür.", TC.konum, 2], ["Yalnız hareket", 0, 4], ["doğrultusunda kısalır;", 0, 4], ["yüksekliği değişmez.", 0, 4]] : [["Duran geminin boyu", TC.hiz, 0], ["100 m: öz uzunluk.", TC.konum, 0], ["İçindeki için hep", 0, 2], ["100 m'dir.", 0, 2]], 356, 116);
}
