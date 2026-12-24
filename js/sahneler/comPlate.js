// `comPlate` (12. sınıf Kuvvet ve Hareket, Maarif: parçalı levhanın kütle merkezi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "parca", duration: 8 }, { name: "merkez", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = (q) => 72 + 52 * q, Y = (q) => 300 - 52 * q; kalem(ctx, [[X(0), Y(0)], [X(4.8), Y(0)]], TC.soluk, 2); kalem(ctx, [[X(0), Y(0)], [X(0), Y(4.3)]], TC.soluk, 2); for (const q of [1, 2, 3, 4]) { m(ctx, 1, `${q}`, X(q), Y(0) + 16, TC.soluk, "center", 15); m(ctx, 1, `${q}`, X(0) - 14, Y(q), TC.soluk, "center", 15); } m(ctx, 1, "cm", X(4.8), Y(0) + 16, TC.soluk, "center", 15);
  [[0, 0], [2, 0], [0, 2]].forEach(([a, c], i) => { const g = f === "parca" ? e(0.05 + 0.2 * i, 0.2 + 0.2 * i) : 1; saydam(ctx, g, () => { kutucuk(ctx, X(a), Y(c + 2), 104, 104, [TC.hiz, TC.ivme, YESIL][i], 0.25, 2.6); disk(ctx, X(a + 1), Y(c + 1), 6, [TC.hiz, TC.ivme, YESIL][i]); yazi(ctx, `(${a + 1}; ${c + 1})`, X(a + 1), Y(c + 1) + 20, { hiza: "center", boyut: 15, renk: TC.cizgi }); }); });
  if (f === "merkez") { const q = e(0.6, 0.8); if (q > 0.1) saydam(ctx, q, () => merkez(ctx, X(5 / 3), Y(5 / 3))); } satir(ctx, e, f === "parca" ? [["Levhayı üç eş", 0, 0], ["kareye böl.", 0, 0], ["Her karenin merkezi", TC.konum, 3], ["kendi ortasıdır.", TC.konum, 3]] : [["*x* = (1 + 3 + 1) / 3", TC.konum, 0], ["= 1,67 cm", TC.konum, 1], ["*y* = (1 + 1 + 3) / 3", TC.konum, 2.5], ["= 1,67 cm", TC.konum, 3.5], ["Eş kareler: kütleler eşit", TC.soluk, 5]], 356, 110);
}
