// `starColors` (12. sınıf Madde ve Doğası, Maarif: yıldızların rengi ve sıcaklığı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "yildiz", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  [[KIR, 34, 80, "3000 K", "kırmızı"], ["#FFF3C4", 26, 190, "6000 K", "sarımsı beyaz"], ["#9CCBFF", 38, 292, "20 000 K", "mavi"]].forEach(([c, r, x, T, a], i) => { const g = e(0.05 + 0.25 * i, 0.25 + 0.25 * i); saydam(ctx, g, () => { ctx.beginPath(); ctx.arc(x, 180, r * 1.4, 0, 7); ctx.fillStyle = alfaRenk(c, 0.2); ctx.fill(); disk(ctx, x, 180, r, c); yazi(ctx, T, x, 264, { hiza: "center", boyut: 18, ag: 700, renk: c }); yazi(ctx, a, x, 290, { hiza: "center", boyut: 16, renk: TC.cizgi, ag: 700 }); }); });
  satir(ctx, e, [["Kırmızı yıldızlar", KIR, 0], ["daha soğuktur.", KIR, 0], ["Güneş ortalardadır.", SAR, 2.6], ["Mavi yıldızlar", MAV, 4.8], ["en sıcak olanlardır.", MAV, 4.8]], 362, 120);
}
