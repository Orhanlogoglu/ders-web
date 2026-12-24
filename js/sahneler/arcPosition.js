// `arcPosition` (12. sınıf Çembersel Hareket: taranan açı ve yay; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "aci", duration: 8 }, { name: "dolap", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "aci") { const C = [180, 205], r = 120, q = 1.9 * e(0.05, 0.75), P = [C[0] + r * Math.cos(q), C[1] - r * Math.sin(q)], L = elips(...C, r, r, 0, Math.max(q, 0.01), 40); daire(ctx, ...C, r, TC.soluk, 2); dolu(ctx, [C, ...L], TC.konum, 0.2); kalem(ctx, [C, [C[0] + r, C[1]]], TC.cizgi, 2.4); kalem(ctx, [C, P], TC.cizgi, 2.4); kalem(ctx, L, TC.hiz, 6); disk(ctx, ...P, 10, TC.konum); kalem(ctx, elips(...C, 34, 34, 0, Math.max(q, 0.01), 20), TC.konum, 2.4); m(ctx, e(0.2, 0.4), "*θ*", C[0] + 52 * Math.cos(q / 2), C[1] - 52 * Math.sin(q / 2), TC.konum, "center", 20); m(ctx, e(0.2, 0.4), "*s*", C[0] + 143 * Math.cos(q / 2), C[1] - 143 * Math.sin(q / 2), TC.hiz, "center", 20); m(ctx, 1, "*r*", C[0] + 62, C[1] + 16, TC.cizgi, "center", 18); satir(ctx, e, [["Taranan açı:", 0, 0], ["*θ* = *ω*·*t*", TC.konum, 0.6], ["Alınan yol (yay):", 0, 3], ["*s* = *θ*·*r* = *v*·*t*", TC.hiz, 3.6], ["Bir turda *θ* = 2π rad.", 0, 6]], 366, 130); return; }
  const C = [170, 190], r = 118, T = 30 * e(0.05, 0.9), a = Math.PI / 2 + PI2 * T / 60; toprak(ctx, 30, 320, 338); kalem(ctx, [[120, 337], C, [220, 337]], TC.cizgi, 3); teker(ctx, ...C, r, a, { n: 8, im: null, dolgu: 0.05 });
  for (let i = 0; i < 8; i++) { const u = a + PI2 * i / 8, x = C[0] + r * Math.cos(u), y = C[1] + r * Math.sin(u); kutucuk(ctx, x - 9, y + 2, 18, 15, i ? TC.soluk : TC.konum, i ? 0.15 : 0.7, 2); }
  kalem(ctx, elips(...C, r + 14, r + 14, -Math.PI / 2 - PI2 * T / 60, -Math.PI / 2, 40), TC.hiz, 5);
  satir(ctx, e, [["*r* = 10 m, *T* = 60 s", 0, 0], ["*ω* = 2 · 3 / 60 = 0,1 rad/s", 0, 0.5]], 340, 92); m(ctx, 1, `*t* = ${ond(T, 0)} s`, 366, 180, TC.cizgi, "left", 22); m(ctx, 1, `*θ* = ${ond(0.1 * T, 1)} rad`, 366, 214, TC.konum, "left", 22); m(ctx, 1, `*s* = ${ond(T, 0)} m`, 366, 248, TC.hiz, "left", 22); m(ctx, e(0.88, 1), "Yarım tur: en üstte.", 366, 294, TC.konum); m(ctx, 1, "(π = 3)", 366, 326, TC.soluk, "left", 15);
}
