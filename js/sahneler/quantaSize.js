// `quantaSize` (12. sınıf Madde ve Doğası, Maarif: enerji paketlerinin büyüklüğü; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "kucuk", duration: 6 }, { name: "buyuk", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.6), K = f === "kucuk", c = K ? KIR : MRR, n = K ? 8 : 2; m(ctx, 1, "cismin verebileceği enerji", 30, 84, TC.cizgi, "left", 16); kutucuk(ctx, 30, 100, 300, 34, GUNES, 0.35, 2.4); m(ctx, 1, K ? "kırmızı ışığın paketleri" : "morötesi ışığın paketi", 30, 192, c, "left", 16); if (K) for (let i = 0; i < n; i++) { if (z > i / n) kutucuk(ctx, 30 + 37 * i, 210, 34, 40, c, 0.5, 2.2); } else { kutucuk(ctx, 30, 210, 310 * Math.min(1, z * 1.3) , 40, c, 0.45, 2.6); kalem(ctx, [[340, 200], [340, 260]], c, 3); if (z > 0.8) { kalem(ctx, [[332, 96], [332, 262]], TC.kuvvet, 2.4, { kesik: [6, 5] }); m(ctx, 1, "yetmiyor", 300, 284, TC.kuvvet, "right", 17); } }
  satir(ctx, e, K ? [["Kırmızı ışığın", KIR, 0], ["frekansı küçük:", KIR, 0], ["paketi küçüktür.", KIR, 0], ["Cisim bol bol yayar.", YESIL, 3]] : [["Morötesinin frekansı", MRR, 0], ["büyük: paketi büyük.", MRR, 0], ["Cismin enerjisi bir", 0, 3], ["pakete bile zor yeter.", 0, 3], ["Kısa dalgada ışıma", YESIL, 5], ["bu yüzden azalır.", YESIL, 5]], 358, 104);
}
