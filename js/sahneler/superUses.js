// `superUses` (12. sınıf Madde ve Doğası, Maarif: süper iletkenlerin kullanımı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "mr", duration: 6 }, { name: "kablo", duration: 8 }, { name: "halka", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "mr") { daire(ctx, 180, 200, 106, TC.hiz, 4); daire(ctx, 180, 200, 62, TC.cizgi, 3); for (let i = 0; i < 16; i++) { const a = (PI2 * i) / 16 + sn * 0.8; disk(ctx, 180 + 84 * Math.cos(a), 200 + 84 * Math.sin(a), 6, TC.konum); } kutucuk(ctx, 130, 216, 100, 12, TC.cizgi, 0.4, 2.4); disk(ctx, 146, 205, 9, TC.cizgi); kalem(ctx, [[156, 209], [224, 211]], TC.cizgi, 8); m(ctx, 1, "süper iletken bobin", 180, 334, TC.hiz, "center", 16); }
  else if (f === "kablo") { const C = (y, c, a, n, k) => { kalem(ctx, [[20, y - 18], [336, y - 18]], c, 3); kalem(ctx, [[20, y + 18], [336, y + 18]], c, 3); for (let i = 0; i < n; i++) disk(ctx, 24 + ((sn * 50 + (i * 310) / n) % 310), y + (i % 3) * 8 - 8, 5.5, TC.konum); m(ctx, 1, a, 20, y - 36, c, "left", 16); if (k) for (let i = 0; i < 6; i++) kalem(ctx, [[50 + 50 * i, y + 26], [56 + 50 * i, y + 36 + 3 * Math.sin(sn * 6 + i)], [50 + 50 * i, y + 46]], TC.kuvvet, 3); }; C(140, TUR, "bakır kablo", 9, true); C(270, TC.hiz, "süper iletken kablo", 9, false); }
  else { const a = sn * (1.4 + p * 2); daire(ctx, 180, 200, 100, TC.hiz, 7); daire(ctx, 180, 200, 118, TC.cizgi, 2); for (let i = 0; i < 8; i++) { const u = (PI2 * i) / 8; kutucuk(ctx, 180 + 118 * Math.cos(u) - 9, 200 + 118 * Math.sin(u) - 9, 18, 18, MAV, 0.6, 2); } top(ctx, 180 + 100 * Math.cos(a), 200 + 100 * Math.sin(a), 9, TC.kuvvet); top(ctx, 180 + 100 * Math.cos(-a + 0.6), 200 + 100 * Math.sin(-a + 0.6), 9, TC.konum); m(ctx, 1, "CERN", 180, 200, TC.cizgi, "center", 20); }
  satir(ctx, e, { mr: [["MR cihazı", TC.hiz, 0], ["Süper iletken bobinden", 0, 1], ["çok büyük akım geçer.", 0, 1], ["Güçlü ve kararlı bir", YESIL, 3], ["manyetik alan oluşur.", YESIL, 3]], kablo: [["Enerji iletimi", TC.konum, 0], ["Bakır kablo ısınır:", TC.kuvvet, 1], ["enerji kaybolur.", TC.kuvvet, 1], ["Süper iletken kabloda", YESIL, 3.5], ["direnç yok, kayıp yok.", YESIL, 3.5], ["Ama soğutmak gerekir.", 0, 5.5]], halka: [["Hızlandırıcı", TC.kuvvet, 0], ["Süper iletken mıknatıs", MAV, 1], ["hızlı parçacıkların", MAV, 1], ["yolunu büker.", MAV, 1], ["Halka 27 km uzunlukta,", 0, 4], ["mıknatıslar 1,9 K'dedir.", 0, 4]] }[f], 352, 104);
}
