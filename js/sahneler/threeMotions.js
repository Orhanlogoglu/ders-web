// `threeMotions` (12. sınıf Çembersel Hareket: öteleme, dönme, dönerek öteleme; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "oteleme", duration: 7 }, { name: "donme", duration: 7 }, { name: "yuvarlan", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "oteleme") { const x = 60 + 190 * e(0.05, 0.9); toprak(ctx, 20, 345, 280); kutucuk(ctx, x - 36, 206, 84, 72, TC.konum, 0.35, 3); for (const [a, c] of [[-22, 220], [6, 242], [34, 264]]) { disk(ctx, x + a, c, 5, TC.cizgi); ok(ctx, x + a, c, x + a + 54, c, TC.hiz, 3.4); } satir(ctx, e, [["Öteleme", TC.konum, 0], ["Bütün noktalar aynı", 0, 1], ["hızla gider.", 0, 1], ["Kayan kitap gibi.", TC.soluk, 4]], 366, 140); return; }
  if (f === "donme") { const C = [180, 200], a = 1.5 * t; for (let i = 0; i < 3; i++) { const u = a + PI2 * i / 3, d = [Math.cos(u), Math.sin(u)], n = [-d[1], d[0]], P = (q, z) => [C[0] + q * d[0] + z * n[0], C[1] + q * d[1] + z * n[1]]; const L = [P(14, -8), P(118, -20), P(122, 14), P(14, 8)]; dolu(ctx, L, TC.konum, 0.3); kalem(ctx, [...L, L[0]], TC.cizgi, 2.4); } for (const R of [40, 80, 118]) { const x = C[0] + R * Math.cos(a), y = C[1] + R * Math.sin(a); disk(ctx, x, y, 5, TC.cizgi); ok(ctx, x, y, x - 0.62 * R * Math.sin(a), y + 0.62 * R * Math.cos(a), TC.hiz, 3.4); } kure(ctx, ...C, 14, TC.cizgi, 0.5); satir(ctx, e, [["Dönme", TC.konum, 0], ["Bütün noktaların *ω*'sı", 0, 1], ["aynı; uçtaki daha", 0, 1], ["süratli: *v* = *ω*·*r*", TC.hiz, 3], ["Vantilatör gibi.", TC.soluk, 5]], 366, 125); return; }
  const r = 44, x = 62 + 200 * e(0.05, 0.92), a = (x - 62) / r; toprak(ctx, 14, 345, 280); teker(ctx, x, 280 - r, r, a); ok(ctx, x, 236, x + 66, 236, TC.hiz, 4); kivrik(ctx, x, 236, r + 16, -2.3, -0.9, TC.ivme); satir(ctx, e, [["Dönerek öteleme", TC.konum, 0], ["Hem ilerler", TC.hiz, 1], ["hem döner.", TC.ivme, 2], ["Yuvarlanan top,", TC.soluk, 4], ["bisiklet tekerleği.", TC.soluk, 4]], 366, 130);
}
