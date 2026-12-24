// `surfaceCubes` (12. sınıf Madde ve Doğası, Maarif: küçüldükçe büyüyen yüzey; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "bir", duration: 4 }, { name: "sekiz", duration: 5 }, { name: "cok", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const n = { bir: 1, sekiz: 2, cok: 4 }[f], B = 150 / n, g = n > 1 ? 9 * e(0.05, 0.4) : 0, d = 0.32; for (let k = n - 1; k >= 0; k--) for (let i = 0; i < n; i++) for (let j = n - 1; j >= 0; j--) { if (k > 0 && i < n - 1 && j > 0) continue; const x = 66 + i * (B + g) + k * (B + g) * d - (n - 1) * g * 0.5, y = 300 - (n - 1 - j) * (B + g) - k * (B + g) * d - B + (n - 1) * g * 0.2, q = B * d; dolu(ctx, [[x, y], [x + B, y], [x + B, y + B], [x, y + B]], "#2F86B8", 1); dolu(ctx, [[x, y], [x + q, y - q], [x + B + q, y - q], [x + B, y]], "#4C9E78", 1); dolu(ctx, [[x + B, y], [x + B + q, y - q], [x + B + q, y + B - q], [x + B, y + B]], "#2C62A8", 1); kalem(ctx, [[x, y], [x + B, y], [x + B, y + B], [x, y + B], [x, y]], TC.cizgi, 1.8); kalem(ctx, [[x, y], [x + q, y - q], [x + B + q, y - q], [x + B, y]], TC.cizgi, 1.8); kalem(ctx, [[x + B + q, y - q], [x + B + q, y + B - q], [x + B, y + B]], TC.cizgi, 1.8); }
  satir(ctx, e, { bir: [["Tek küp, kenarı *a*", 0, 0], ["Yüzey: 6·*a*²", TC.konum, 1]], sekiz: [["8 küçük küp,", 0, 0], ["kenarı *a* / 2", 0, 0], ["Hacim aynı,", 0, 2], ["yüzey 2 katı.", TC.konum, 2]], cok: [["64 küp, kenarı *a* / 4", 0, 0], ["Yüzey 4 katı!", TC.konum, 1.5], ["Nano boyutta yüzey", YESIL, 3.5], ["milyonlarca kat büyür;", YESIL, 3.5], ["tepkimeler hızlanır.", YESIL, 3.5]] }[f], 360, 120);
}
