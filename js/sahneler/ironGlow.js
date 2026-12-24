// `ironGlow` (12. sınıf Madde ve Doğası, Maarif: ısıtılan demirin rengi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "soguk", duration: 5 }, { name: "kirmizi", duration: 6 }, { name: "beyaz", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const R = { soguk: TC.soluk, kirmizi: "#FF5A3C", beyaz: "#FFF1C2" }[f], K = f === "soguk" ? 0 : f === "kirmizi" ? 1 : 2, z = e(0.05, 0.4); if (K) { ctx.beginPath(); ctx.ellipse(170, 150, 130, 50, 0, 0, 7); ctx.fillStyle = alfaRenk(R, 0.2 * z); ctx.fill(); } kutucuk(ctx, 70, 132, 200, 36, K ? R : TC.soluk, K ? 0.3 + 0.6 * z : 0.4, 3); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) sin(ctx, 90 + 40 * i, 90 + 40 * i + 0.1 + 26, 150 + s * 46, 4 + 2 * K, [30, 20, 12][K], sn, K ? R : KIR, 2, 150 + s * 74); kalem(ctx, [[40, 292], [320, 292]], TC.cizgi, 3); [["oda", 60], ["700 °C", 170], ["1500 °C", 290]].forEach(([a, x], i) => { disk(ctx, x, 292, i === K ? 10 : 5, i === K ? TC.konum : TC.soluk); yazi(ctx, a, x, 320, { hiza: "center", boyut: 16, ag: 700, renk: i === K ? TC.konum : TC.soluk }); });
  satir(ctx, e, { soguk: [["Oda sıcaklığında", 0, 0], ["demir de ışıma yapar.", 0, 0], ["Ama bu ışıma", KIR, 2], ["kızılötesidir: görünmez.", KIR, 2]], kirmizi: [["Isınınca", 0, 0], ["önce koyu kırmızı,", KIR, 1], ["sonra turuncu parlar.", TUR, 2]], beyaz: [["Daha da ısınınca", 0, 0], ["sarımsı beyaz olur.", SAR, 1.5], ["Renk, sıcaklığı", YESIL, 3], ["ele verir.", YESIL, 3]] }[f], 356, 116);
}
