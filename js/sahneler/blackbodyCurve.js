// `blackbodyCurve` (12. sınıf Madde ve Doğası, Maarif: siyah cismin ışıma eğrileri; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "dort", duration: 6 }, { name: "bes", duration: 6 }, { name: "alti", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [[4000, KIR], [5000, SAR], [6000, MAV]], K = { dort: 0, bes: 1, alti: 2 }[f], z = e(0.05, 0.4), B = (T, l) => (l < 60 ? 0 : (Math.pow(500 / l, 5) / (Math.exp(14388000 / (l * T)) - 1)) * 1.185e4), G = grafik(ctx, { x: 40, y: 80, w: 290, h: 220 }, { x: [0, 2000], y: [0, 110], xs: [500, 1000, 1500, 2000], ys: [], xAd: "", yAd: "ışıma şiddeti" }); GOKK.slice().reverse().forEach((c, i) => { ctx.fillStyle = alfaRenk(c, 0.28); ctx.fillRect(G.X(400 + 50 * i), 80, G.X(50) - G.X(0) + 0.5, 220); }); m(ctx, 1, "dalga boyu (nm)", 330, 338, TC.cizgi, "right", 16); L.slice(0, K + 1).forEach(([T, c], i) => { G.egri((l) => B(T, l), 100, 100 + 1900 * (i === K ? z : 1), c, 3.4); if (i < K || z >= 1) { const q = 2898000 / T; G.nokta(q, B(T, q), c, 6); yazi(ctx, `● ${T} K`, 250, 146 - 24 * i, { renk: c, boyut: 17, ag: 700 }); } });
  satir(ctx, e, { dort: [["4000 K'deki cisim", KIR, 0], ["Tepe, kırmızı ışığın", 0, 2], ["sınırında.", 0, 2], ["Renkli şerit:", TC.soluk, 3.5], ["görünür bölge", TC.soluk, 3.5]], bes: [["Sıcaklık artınca", SAR, 0], ["toplam ışıma artar,", 0, 2], ["tepe kısa dalgaya", 0, 2.6], ["kayar.", 0, 2.6]], alti: [["6000 K: Güneş'in", MAV, 0], ["yüzeyi kadar sıcak", MAV, 0], ["Tepe görünür bölgede:", 0, 3], ["ışığı beyaz görünür.", 0, 3]] }[f], 366, 116);
}
