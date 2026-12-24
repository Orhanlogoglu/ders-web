// `inclineRace` (12. sınıf Çembersel Hareket: eğik düzlemde kayan ve yuvarlanan cisimler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "yaris", duration: 9 }, { name: "grafik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "yaris") { const A = [40, 96], B = [540, 300], L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [d[1], -d[0]], s = p * 1.02, z = 440 * s * s; dolu(ctx, [A, B, [A[0], B[1]]], TC.soluk, 0.12); kalem(ctx, [A, B, [A[0], B[1]], A], TC.cizgi, 3); const Q = (q, y) => [A[0] + (20 + q) * d[0] + y * n[0], A[1] + (20 + q) * d[1] + y * n[1]]; const k = Q(z, 0), K = [[-14, 0], [14, 0], [14, 28], [-14, 28]].map(([u, v]) => [k[0] + u * d[0] + v * n[0], k[1] + u * d[1] + v * n[1]]); dolu(ctx, K, TC.hiz, 0.6); kalem(ctx, [...K, K[0]], TC.hiz, 2.6); const r = 15, D = Q(z * 2 / 3, r); teker(ctx, ...D, r, z * 2 / 3 / r, { n: 0, renk: TC.konum, im: TC.cizgi, dolgu: 0.6 }); const H = Q(z / 2, r); daire(ctx, ...H, r - 2, TC.kuvvet, 6); disk(ctx, H[0] + 13 * Math.cos(z / 2 / r), H[1] + 13 * Math.sin(z / 2 / r), 4, TC.cizgi); m(ctx, 1, "kayan küp (sürtünmesiz)", 300, 62, TC.hiz, "left", 18); m(ctx, 1, "yuvarlanan disk", 300, 88, TC.konum, "left", 18); m(ctx, 1, "yuvarlanan halka", 300, 114, TC.kuvvet, "left", 18); m(ctx, e(0.8, 1), "Sıra: küp, disk, halka", 292, 346, YESIL, "center", 20); return; }
  const G = grafik(ctx, { x: 62, y: 76, w: 270, h: 236 }, { x: [0, 4.3], y: [0, 13], xs: [1, 2, 3, 4], ys: [3, 6, 8, 12], yAd: "*v* (m/s)", renk: TC.hiz }), q = 4 * e(0, 0.75); for (const [k, c, ad] of [[3, TC.hiz, "küp"], [2, TC.konum, "disk"], [1.5, TC.kuvvet, "halka"]]) { G.cizgi([[0, 0], [q, k * q]], c, 4); m(ctx, e(0.7, 0.9), ad, G.X(3.1), G.Y(3.1 * k) + (k === 3 ? -14 : k === 2 ? -11 : 17), c, "center", 17); } satir(ctx, e, [["Küp dönmez,", TC.hiz, 0], ["en çok o hızlanır.", TC.hiz, 0], ["Halkada kütle eksenden", TC.kuvvet, 3], ["uzak: *I* büyük,", TC.kuvvet, 3], ["en yavaş o hızlanır.", TC.kuvvet, 3]], 358, 125);
}
