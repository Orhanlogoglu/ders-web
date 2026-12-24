// `comShapes` (12. sınıf Kuvvet ve Hareket, Maarif: düzgün cisimlerin kütle merkezi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "duzgun", duration: 8 }, { name: "ucgen", duration: 8 }, { name: "halka", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "duzgun") { const g = (i) => e(0.05 + 0.25 * i, 0.2 + 0.25 * i); cubuk(ctx, 180, 100, 120, 0, TC.cizgi, 6); if (g(0) > 0.05) merkez(ctx, 180, 100); kutucuk(ctx, 44, 160, 130, 110, TC.cizgi, 0.2, 3); saydam(ctx, g(1), () => { kalem(ctx, [[44, 160], [174, 270]], TC.soluk, 1.6, { kesik: [5, 5] }); kalem(ctx, [[174, 160], [44, 270]], TC.soluk, 1.6, { kesik: [5, 5] }); merkez(ctx, 109, 215); }); kure(ctx, 266, 215, 58, TC.cizgi, 0.2); if (g(2) > 0.05) merkez(ctx, 266, 215); satir(ctx, e, [["Çubuk: ortası", TC.konum, 0], ["Dikdörtgen:", TC.konum, 2], ["köşegenlerin kesişimi", TC.konum, 2], ["Daire, küre: merkezi", TC.konum, 4], ["(düzgün türdeş cisimler)", TC.soluk, 5]], 350, 100); return; }
  if (f === "ucgen") { const A = [60, 290], B = [310, 290], C = [120, 90], O = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; dolu(ctx, [A, B, C], TC.cizgi, 0.2); kalem(ctx, [A, B, C, A], TC.cizgi, 3); [[A, O(B, C)], [B, O(A, C)], [C, O(A, B)]].forEach(([P, Q], i) => { const q = e(0.05 + 0.2 * i, 0.25 + 0.2 * i); if (q > 0.02) kalem(ctx, [P, [P[0] + (Q[0] - P[0]) * q, P[1] + (Q[1] - P[1]) * q]], TC.hiz, 2.2, { kesik: [6, 5] }); }); if (p > 0.7) merkez(ctx, ...G); satir(ctx, e, [["Üçgen levha:", 0, 0], ["kenarortayların", TC.hiz, 1], ["kesişimi", TC.hiz, 1], ["Tabandan uzaklığı", TC.konum, 5], ["yüksekliğin üçte biri", TC.konum, 5]], 356, 110); return; }
  daire(ctx, 170, 210, 92, TC.cizgi, 5); daire(ctx, 170, 210, 62, TC.cizgi, 5); dolu(ctx, [...elips(170, 210, 92, 92), ...elips(170, 210, 62, 62, PI2, 0)], TC.cizgi, 0.2); if (p > 0.35) merkez(ctx, 170, 210); satir(ctx, e, [["Halkanın kütle", TC.konum, 1], ["merkezi boşluktadır.", TC.konum, 1], ["Kütle merkezi cismin", 0, 4], ["dışında da olabilir.", 0, 4]], 356, 140);
}
