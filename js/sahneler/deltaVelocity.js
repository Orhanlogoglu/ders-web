// `deltaVelocity` (12. sınıf Çembersel Hareket: merkezcil ivmenin yönü ve büyüklüğü; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "ciz", duration: 8 }, { name: "fark", duration: 8 }, { name: "buyukluk", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [165, 205], r = 112, N = (d) => [C[0] + r * Math.cos(d * PI2 / 360), C[1] - r * Math.sin(d * PI2 / 360)], V = (d, L) => [-L * Math.sin(d * PI2 / 360), -L * Math.cos(d * PI2 / 360)];
  const vOk = (d, renk, ad) => { const q = N(d), v = V(d, 70); kalem(ctx, [C, q], alfaRenk(TC.cizgi, 0.6), 1.8, { kesik: [6, 5] }); disk(ctx, ...q, 9, TC.konum); ok(ctx, ...q, q[0] + v[0], q[1] + v[1], renk, 4); if (ad) m(ctx, 1, ad, q[0] + 20 * Math.cos(d * PI2 / 360), q[1] - 20 * Math.sin(d * PI2 / 360), TC.cizgi, "center", 18); };
  daire(ctx, ...C, r, TC.soluk, 2.2); disk(ctx, ...C, 4, TC.cizgi);
  if (f === "ciz") { const d = 15 + 60 * e(0.1, 0.75); vOk(15, alfaRenk(TC.hiz, 0.7), "K"); vOk(d, TC.hiz, d > 74 ? "L" : ""); satir(ctx, e, [["Sürat aynı,", 0, 0], ["hızın yönü değişiyor.", TC.hiz, 1], ["Hız hep yarıçapa dik,", 0, 4], ["çembere teğet.", 0, 4]], 372, 130); return; }
  vOk(15, TC.hiz, "K"); vOk(75, TC.hiz, "L");
  const o = [545, 345], a = V(15, 104), c = V(75, 104), A = [o[0] + a[0], o[1] + a[1]], B = [o[0] + c[0], o[1] + c[1]], q = f === "fark" ? e(0.3, 0.6) : 1;
  saydam(ctx, f === "fark" ? e(0, 0.25) : 1, () => { ok(ctx, ...o, ...A, TC.hiz, 4); ok(ctx, ...o, ...B, TC.hiz, 4); yazi(ctx, "*v*ₖ", A[0] + 26, A[1] + 34, { hiza: "center", boyut: 17, renk: TC.hiz }); yazi(ctx, "*v*ʟ", B[0] + 40, B[1] + 28, { hiza: "center", boyut: 17, renk: TC.hiz }); });
  if (q > 0.05) { ok(ctx, ...A, A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q, TC.ivme, 4.4); m(ctx, q, "Δ*v*", 446, 268, TC.ivme, "center", 19); }
  const M = N(45), k = f === "fark" ? e(0.65, 0.95) : 1; if (k > 0.05) { ok(ctx, ...M, M[0] - 62 * k * Math.SQRT1_2, M[1] + 62 * k * Math.SQRT1_2, TC.ivme, 4.6); m(ctx, k, "*a*ₘ", M[0] - 62, M[1] + 40, TC.ivme, "center", 19); }
  satir(ctx, e, f === "fark" ? [["Hızları aynı noktadan", 0, 0], ["çizip farkını al.", 0, 0], ["Δ*v* merkeze doğru:", TC.ivme, 4], ["ivme de öyle.", TC.ivme, 4]] : [["Benzer üçgenler:", 0, 0], ["Δ*v* / *v* = Δ*s* / *r*", TC.konum, 1], ["Δ*s* / Δ*t* → *v*", TC.hiz, 3], ["*a*ₘ = *v*² / *r*", TC.ivme, 5]], 372, 76);
}
