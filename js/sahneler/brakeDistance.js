// `brakeDistance` (12. sınıf Enerji, Maarif: hız iki katına çıkarsa durma yolu; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "iki", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Ar = (y, D, v, q, c) => { const s = q * (2 - q), X = 40 + 262 * D * s / 40; toprak(ctx, 10, 350, y); kalem(ctx, [[40, y + 16], [X, y + 16]], c, 4); araba(ctx, X, y, { renk: c, s: 0.9 }); m(ctx, 1, `${v} m/s`, 14, y - 50, c, "left", 18); if (q >= 1) m(ctx, 1, `${D} m`, Math.max(X, 60), y + 34, c, "center"); };
  Ar(130, 10, 10, Math.min(p / 0.3, 1), TC.hiz); Ar(280, 40, 20, Math.min(p / 0.6, 1), TC.kuvvet);
  satir(ctx, e, [["Aynı yol, *k* = 0,5", 0, 0], ["½·*m*·*v*² = *k*·*m*·*g*·*d*", YESIL, 2], ["Kütle sadeleşir:", 0, 3], ["*d* = *v*² / (2·*k*·*g*)", YESIL, 3.6], ["Hız 2 katıysa", TC.kuvvet, 5], ["durma yolu 4 katı!", TC.kuvvet, 5]], 366, 100);
}
