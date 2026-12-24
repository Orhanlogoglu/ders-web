// `twoConditions` (12. sınıf Kuvvet ve Hareket, Maarif: dengenin iki koşulu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "doner", duration: 7 }, { name: "kayar", duration: 7 }, { name: "denge", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { doner: 0, kayar: 1, denge: 2 }[f], k = e(0.25, 1), a = i === 0 ? 1.3 * k * k : 0, C = [180, 215 - (i === 1 ? 90 * k * k : 0)], P = cubuk(ctx, ...C, 110, a, TC.cizgi, 8), F = (q, y, s, c, s2) => { const A = P(q); ok(ctx, ...A, A[0] - y * s * Math.sin(a), A[1] + y * s * Math.cos(a), c, 5); m(ctx, 1, s2, A[0] - y * (s + 16) * Math.sin(a), A[1] + y * (s + 16) * Math.cos(a), c, "center"); };
  if (i === 0) { F(-104, -1, 60, TC.hiz, "10 N"); F(104, 1, 60, TC.kuvvet, "10 N"); } else if (i === 1) { F(-104, -1, 60, TC.hiz, "10 N"); F(104, -1, 60, TC.hiz, "10 N"); } else { F(-104, -1, 45, TC.hiz, "10 N"); F(104, -1, 45, TC.hiz, "10 N"); F(0, 1, 84, TC.kuvvet, "20 N"); } disk(ctx, ...C, 5, TC.konum);
  satir(ctx, e, [[["Net kuvvet sıfır", YESIL, 0], ["ama tork sıfır değil:", TC.kuvvet, 1], ["çubuk döner.", 0, 3]], [["Net tork sıfır", YESIL, 0], ["ama kuvvet sıfır değil:", TC.kuvvet, 1], ["çubuk yukarı hızlanır.", 0, 3]], [["Net kuvvet sıfır", YESIL, 0], ["Net tork sıfır", YESIL, 1.5], ["Çubuk dengede.", TC.konum, 3.5]]][i], 356, 130);
}
