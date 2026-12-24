// `orbitSpeed` (12. sınıf Çembersel Hareket: yörünge sürati ve periyodu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "turet", duration: 8 }, { name: "ornek", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [175, 205], R = 32, r = f === "turet" ? 118 : 128, a = 0.5 + 0.5 * t, P = [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; daire(ctx, ...C, r, TC.soluk, 1.8, { kesik: [7, 5] }); kure(ctx, ...C, R, YER, 0.4); ok(ctx, ...P, P[0] - 56 * Math.cos(a), P[1] + 56 * Math.sin(a), TC.kuvvet, 4.2); ok(ctx, ...P, P[0] - 60 * Math.sin(a), P[1] - 60 * Math.cos(a), TC.hiz, 4.2); kure(ctx, ...P, 9, TC.konum, 0.9);
  satir(ctx, e, f === "turet" ? [["Çekim = merkezcil kuvvet", TC.kuvvet, 0], ["*G*·*M*·*m* / *r*² = *m*·*v*² / *r*", 0, 1], ["*v* = √(*G*·*M* / *r*)", TC.hiz, 3], ["Uydunun kütlesi yok.", 0, 4], ["*G*·*M* = *g*·*R*² yazılır.", TC.konum, 6]] : [["*r* = 4*R* = 25 600 km", TC.konum, 0], ["*v*² = *g*·*R* / 4", 0, 1.5], ["= 1,6·10⁷ m²/s²", 0, 1.5], ["*v* = 4000 m/s", TC.hiz, 3], ["*T* = 2 · 3 · *r* / *v*", 0, 5], ["= 38 400 s ≈ 10,7 saat", YESIL, 5]], 346, 115);
}
