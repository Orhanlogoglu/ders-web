// `uvCatastrophe` (12. sınıf Madde ve Doğası, Maarif: morötesi felaketi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "deney", duration: 6 }, { name: "klasik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.5), B = (l) => (l < 60 ? 0 : (Math.pow(500 / l, 5) / (Math.exp(14388000 / (l * 5000)) - 1)) * 2.95e4), G = grafik(ctx, { x: 40, y: 80, w: 290, h: 220 }, { x: [0, 2000], y: [0, 140], xs: [500, 1000, 1500, 2000], ys: [], xAd: "", yAd: "ışıma şiddeti" }), C = (l) => 3.2e14 / Math.pow(l, 4); m(ctx, 1, "dalga boyu (nm)", 330, 338, TC.cizgi, "right", 16); ctx.fillStyle = alfaRenk(MRR, 0.2); ctx.fillRect(G.X(0), 80, G.X(400) - G.X(0), 220); m(ctx, 1, "morötesi", G.X(200), 96, MRR, "center", 14); G.egri(B, 100, 100 + 1900 * (f === "deney" ? z : 1), YESIL, 3.6); m(ctx, 1, "deney", G.X(690), G.Y(42), YESIL, "center", 17); if (f === "klasik") { kirp(ctx, 40, 70, 300, 235, () => G.egri((l) => Math.min(C(l), 200), 2000 - 850 * z, 2000, TC.kuvvet, 3.6)); m(ctx, z, "klasik fizik", G.X(1330), G.Y(112), TC.kuvvet, "left", 17); }
  satir(ctx, e, f === "deney" ? [["Deneyde ölçülen eğri", YESIL, 0], ["bir tepe yapar.", YESIL, 0], ["Kısa dalga boylarında", 0, 2.5], ["sıfıra iner.", 0, 2.5]] : [["Klasik fiziğe göre", TC.kuvvet, 0], ["ışıma kısa dalgada", TC.kuvvet, 0], ["sonsuza gitmeli.", TC.kuvvet, 0], ["Sıcak bir soba bile", 0, 3.5], ["morötesi saçardı!", 0, 3.5], ["Morötesi felaketi", MRR, 5.5]], 362, 108);
}
