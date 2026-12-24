// `ionizingRays` (12. sınıf Madde ve Doğası, Maarif: iyonize eden ve etmeyen radyasyon; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "etmez", duration: 6 }, { name: "eder", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const E = f === "eder", c = E ? MOR : KIR, k = (sn * 0.35) % 1; for (const r of [40, 76]) daire(ctx, 200, 200, r, TC.hiz, 2.2); disk(ctx, 200, 200, 14, TC.kuvvet); for (let i = 0; i < 3; i++) { const a = sn * 1.4 + 2.1 * i; if (i || !E) top(ctx, 200 + 76 * Math.cos(a), 200 + 76 * Math.sin(a), 8, TC.konum); } if (E) { const u = e(0.35, 0.95); top(ctx, 124 + 0 + 200 * u * 0.2, 200 - 110 * u, 9, TC.konum); if (p < 0.35) sin(ctx, 10 + 260 * p * 0.9, 50 + 230 * p * 0.9, 200, 9, 10, sn * 3, c, 3.2); if (u > 0.05) ok(ctx, 126 + 40 * u, 188 - 110 * u, 132 + 42 * u, 158 - 110 * u, TC.konum, 3); } else sin(ctx, 20 + 200 * k, 110 + 220 * k, 200, 12, 46, sn, c, 3); m(ctx, 1, E ? "X ışını, gama, alfa, beta" : "radyo, mikrodalga, görünür ışık", 180, 322, c, "center", 16);
  satir(ctx, e, E ? [["Enerjisi büyük ışınım", MOR, 0], ["elektron koparır:", MOR, 0], ["atom iyonlaşır.", TC.konum, 2.5], ["DNA zarar görebilir;", TC.kuvvet, 4.5], ["korunmak gerekir.", TC.kuvvet, 4.5]] : [["Enerjisi küçük ışınım", KIR, 0], ["elektron koparamaz.", KIR, 0], ["Yalnızca titreştirir", 0, 2.5], ["ya da ısıtır.", 0, 2.5]], 352, 116);
}
