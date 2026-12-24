// `elasticLimit` (12. sınıf Enerji, Maarif: esneklik sınırı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "sinir", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const G = grafik(ctx, { x: 60, y: 74, w: 266, h: 230 }, { x: [0, 10], y: [0, 8], xs: [], ys: [], xAd: "*x*", yAd: "*F*", renk: TC.cizgi, boyut: 15 }), T = 9 * e(0.05, 0.75), F = (x) => (x < 5 ? x : 5 + 1.7 * (1 - Math.exp(-(x - 5) / 1.7))); const L = []; for (let x = 0; x <= Math.min(T, 5); x += 0.25) L.push([x, F(x)]); if (L.length > 1) G.cizgi(L, YESIL, 4.5); const K = []; for (let x = 5; x <= T; x += 0.2) K.push([x, F(x)]); if (K.length > 1) G.cizgi(K, TC.kuvvet, 4.5); G.nokta(T, F(T), TC.cizgi, 6);
  if (T > 5) { kalem(ctx, [[G.X(5), G.Y(0)], [G.X(5), G.Y(5)]], TC.soluk, 2, { kesik: [5, 5] }); m(ctx, 1, "esneklik sınırı", G.X(5), G.Y(0) + 22, TC.soluk, "center", 16); }
  satir(ctx, e, [["Sınıra kadar", YESIL, 0], ["*F* = *k*·*x* geçerlidir.", YESIL, 0], ["Sınır aşılırsa grafik", TC.kuvvet, 4.4], ["doğru olmaktan çıkar,", TC.kuvvet, 4.4], ["yay eski boyuna", TC.kuvvet, 5.2], ["dönemez.", TC.kuvvet, 5.2]], 350, 110);
}
