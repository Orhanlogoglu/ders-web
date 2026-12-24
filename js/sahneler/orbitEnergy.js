// `orbitEnergy` (12. sınıf Çembersel Hareket: yörüngedeki uydunun enerjisi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "cubuk", duration: 9 }, { name: "periyot", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "cubuk") { const Y = (v) => 180 - 3.6 * v; kalem(ctx, [[24, Y(0)], [340, Y(0)]], TC.cizgi, 2.4); m(ctx, 1, "0", 16, Y(0), TC.soluk, "center", 15); [[80, 16, TC.hiz, "*E*ₖ"], [180, -32, TC.konum, "*E*ₚ"], [280, -16, YESIL, "*E*"]].forEach(([x, v, c, ad], i) => { const q = e(0.05 + 0.2 * i, 0.3 + 0.2 * i), H = Math.abs(3.6 * v * q); if (H > 1) kutucuk(ctx, x - 26, v > 0 ? Y(0) - H : Y(0), 52, H, c, 0.5, 2.4); m(ctx, q, `${ond(v, 0)} GJ`, x, v > 0 ? Y(v) - 16 : Y(v) + 18, c, "center", 17); m(ctx, 1, ad, x, v > 0 ? Y(0) + 18 : Y(0) - 18, c, "center", 20); }); satir(ctx, e, [["1000 kg'lık uydu,", TC.soluk, 0], ["*r* = 2*R*", TC.soluk, 0], ["*E*ₖ = *G*·*M*·*m* / (2*r*)", TC.hiz, 1.5], ["*E*ₚ = −*G*·*M*·*m* / *r*", TC.konum, 3], ["*E* = −*G*·*M*·*m* / (2*r*)", YESIL, 5], ["Kurtarmak için 16 GJ.", 0, 6]], 360, 110); return; }
  const C = [170, 205], a = 0.5 + 0.55 * t, r = 112, P = [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; daire(ctx, ...C, r, TC.soluk, 1.8, { kesik: [7, 5] }); gunes(ctx, ...C, 18); ok(ctx, ...P, P[0] - 54 * Math.cos(a), P[1] + 54 * Math.sin(a), TC.kuvvet, 4.2); kure(ctx, ...P, 10, YER, 0.9); m(ctx, 1, "*M*", C[0], C[1] + 42, GUNES, "center", 18); satir(ctx, e, [["*G*·*M*·*m* / *r*² = *m*·*ω*²·*r*", TC.kuvvet, 0], ["*ω* = 2π / *T* yazılır:", 0, 1.5], ["*T*² / *r*³ = 4π² / (*G*·*M*)", TC.konum, 3], ["Periyot ve uzaklık", 0, 5], ["ölçülünce yıldızın", 0, 5], ["kütlesi bulunur.", GUNES, 6]], 340, 115);
}
