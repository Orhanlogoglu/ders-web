// `wheelPoints` (12. sınıf Çembersel Hareket: kaymadan yuvarlanan tekerin noktaları; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "tur", duration: 9 }, { name: "topla", duration: 9 }, { name: "hizlar", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "tur") { const r = 50, x0 = 80, q = e(0.05, 0.85), x = x0 + PI2 * r * q, Y = 270; toprak(ctx, 14, 571, Y); kalem(ctx, Array.from({ length: 41 }, (_, i) => { const u = PI2 * q * i / 40; return [x0 + r * u - r * Math.sin(u), Y - r + r * Math.cos(u)]; }), alfaRenk(TC.konum, 0.75), 2.6, { kesik: [6, 5] }); teker(ctx, x, Y - r, r, -Math.PI / 2 * 1 + Math.PI + PI2 * q); olcuYatay(ctx, 312, x0, x0 + PI2 * r, TC.hiz, e(0.7, 0.95)); m(ctx, e(0.8, 1), "2π·*r*", x0 + Math.PI * r, 336, TC.hiz, "center", 20); m(ctx, 1, "Kaymadan yuvarlanma: 1 turda merkez 2π·*r* ilerler.", 292, 72, TC.cizgi, "center", 19); m(ctx, e(0.8, 1), "*v* = *ω*·*r*", 292, 106, TC.konum, "center", 20); return; }
  const V = (C, R, a, L, tur) => [[0, -1], [0, 0], [0, 1]].forEach(([, j]) => { const y = C[1] + j * R, v = (tur === "o" ? 1 : tur === "d" ? -j : 1 - j) * L; disk(ctx, C[0], y, 5, TC.cizgi); if (Math.abs(v) > 2) ok(ctx, C[0], y, C[0] + v, y, tur === "o" ? TC.hiz : tur === "d" ? TC.ivme : YESIL, 4); });
  if (f === "topla") { for (const [i, [x, tur, ad, c]] of [[90, "o", "öteleme", TC.hiz], [275, "d", "dönme", TC.ivme], [440, "t", "yuvarlanma", YESIL]].entries()) saydam(ctx, e(0.05 + 0.25 * i, 0.2 + 0.25 * i), () => { teker(ctx, x, 210, 58, tur === "o" ? 0.4 : 0.4 + 1.2 * t, { im: null }); V([x, 210], 58, 0, 46, tur); yazi(ctx, ad, x, 306, { hiza: "center", boyut: 19, renk: c, ag: 700 }); }); m(ctx, e(0.2, 0.35), "+", 184, 210, TC.cizgi, "center", 30); m(ctx, e(0.45, 0.6), "=", 362, 210, TC.cizgi, "center", 30); m(ctx, 1, "Her noktanın hızı iki hızın toplamıdır.", 292, 84, TC.cizgi, "center", 19); return; }
  const C = [130, 205], R = 92; toprak(ctx, 14, 345, C[1] + R); teker(ctx, ...C, R, 0.5 * t, { im: null, dolgu: 0.06 }); V(C, R, 0, 84, "t"); ok(ctx, C[0] + R, C[1], C[0] + R + 60, C[1] + 60, YESIL, 3); disk(ctx, C[0] + R, C[1], 5, TC.cizgi); m(ctx, 1, "2*v*", C[0] + 184, C[1] - R, YESIL, "left", 20); m(ctx, 1, "*v*", C[0] + 60, C[1] - 18, YESIL, "center", 20); m(ctx, 1, "√2·*v*", C[0] + R + 66, C[1] + 46, YESIL, "left", 18); m(ctx, 1, "0", C[0] - 16, C[1] + R - 14, YESIL, "center", 20); satir(ctx, e, [["En üst: 2*v*", YESIL, 0], ["Merkez: *v*", YESIL, 1], ["Yere değen nokta", 0, 3], ["o an durgun.", 0, 3]], 400, 150);
}
