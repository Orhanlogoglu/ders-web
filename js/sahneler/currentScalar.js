// `currentScalar` (9. sınıf Skaler ve Vektörel Nicelikler: akım neden skaler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "akim", duration: 8 }, { name: "kuvvet", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Q = f === "kuvvet", O = [190, 196], u = [[-120, -70], [-120, 70]], n = u.map(([a, b1]) => { const L = Math.hypot(a, b1); return [a / L, b1 / L]; }); if (!Q) { u.forEach(([a, b1], i) => { kalem(ctx, [[O[0] + a, O[1] + b1], O], TC.cizgi, 4); for (let j = 0; j < 3 - i; j++) { const s = 1 - ((j / (3 - i) + 2 * p) % 1); disk(ctx, O[0] + a * s, O[1] + b1 * s, 5, TC.konum); } }); kalem(ctx, [O, [330, O[1]]], TC.cizgi, 4); for (let j = 0; j < 5; j++) disk(ctx, O[0] + 140 * ((j / 5 + 2 * p) % 1), O[1], 5, TC.konum); m(ctx, 1, "3 A", 92, 108, TC.konum, "center"); m(ctx, 1, "2 A", 92, 288, TC.konum, "center"); m(ctx, 1, "5 A", 280, 170, TC.konum, "center", 22); } else { disk(ctx, ...O, 10, TC.cizgi); const F = [3, 2].map((k, i) => [-n[i][0] * 34 * k, n[i][1] * 34 * k]); ok(ctx, ...O, O[0] + F[0][0], O[1] + F[0][1], TC.hiz, 5); ok(ctx, ...O, O[0] + F[1][0], O[1] + F[1][1], TC.ivme, 5); const q = e(0.35, 0.6); ok(ctx, ...O, O[0] + (F[0][0] + F[1][0]) * q, O[1] + (F[0][1] + F[1][1]) * q, TC.konum, 6); m(ctx, 1, "3 N", 236, 128, TC.hiz, "center"); m(ctx, 1, "2 N", 224, 254, TC.ivme, "center"); m(ctx, e(0.6, 0.7), "4,4 N", 316, 206, TC.konum, "center"); } satir(ctx, e, Q ? [["Kuvvetler vektördür:", TC.konum, 0], ["araları açıksa", 0, 2], ["3 N ile 2 N'un", 0, 2], ["bileşkesi 5 N olmaz.", TC.hiz, 4]] : [["Akımın bir yönü var", 0, 0], ["ama kollar açılı da", 0, 0], ["olsa sayı gibi", 0, 0], ["toplanır:", 0, 0], ["3 A + 2 A = 5 A", TC.konum, 4], ["Akım skalerdir.", TC.hiz, 5.6]], 372, 100);
}
