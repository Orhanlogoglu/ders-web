// `torqueAngle` (12. sınıf Kuvvet ve Hareket, Maarif: torkun açıya bağlı değişimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "tara", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = 180 * e(0.05, 0.92), A = D * Math.PI / 180, O = [46, 200], P = anahtar(ctx, ...O, 110); ok(ctx, ...P, P[0] + 72 * Math.cos(A), P[1] + 72 * Math.sin(A), TC.kuvvet, 5); m(ctx, 1, `*θ* = ${ond(D)}°`, 60, 140, TC.konum); const G = grafik(ctx, { x: 300, y: 96, w: 250, h: 190 }, { x: [0, 180], y: [0, 14], xs: [30, 90, 150], ys: [6, 12], xAd: "*θ* (°)", yAd: "*τ* (N·m)", renk: TC.ivme, boyut: 15 }); G.cizgi(Array.from({ length: 46 }, (_, i) => [D * i / 45, 12 * Math.sin(A * i / 45)]), TC.ivme, 4.5); G.nokta(D, 12 * Math.sin(A), TC.cizgi, 6);
  m(ctx, e(0.5, 0.65), "Kuvvet kola dikken (90°) tork en büyüktür;", 292, 344, TC.cizgi, "center"); m(ctx, e(0.8, 0.95), "kol doğrultusundayken (0° ve 180°) sıfırdır.", 292, 368, TC.cizgi, "center");
}
