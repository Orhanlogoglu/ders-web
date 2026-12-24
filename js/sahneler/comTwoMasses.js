// `comTwoMasses` (12. sınıf Kuvvet ve Hareket, Maarif: iki kütlenin ortak kütle merkezi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "ara", duration: 9 }, { name: "hesap", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = (q) => 64 + 60 * q, Y = 210, x = f === "ara" ? 2 + e(0.3, 0.8) : 3, eg = f === "ara" ? 0.12 * sinirla((3 - x)) * e(0.05, 0.25) : 0, C = [X(x), Y], P = (q) => [C[0] + (q - x) * 60 * Math.cos(eg), C[1] + (q - x) * 60 * Math.sin(eg)]; kalem(ctx, [P(0), P(4)], TC.cizgi, 6); kure(ctx, ...P(0), 15, TC.hiz, 0.6); kure(ctx, ...P(4), 24, TC.kuvvet, 0.6); destek(ctx, C[0], C[1] + 4, 1.3); toprak(ctx, 20, 345, 258); m(ctx, 1, "1 kg", P(0)[0], P(0)[1] - 34, TC.hiz, "center"); m(ctx, 1, "3 kg", P(4)[0], P(4)[1] - 42, TC.kuvvet, "center");
  if (f === "hesap") { merkez(ctx, ...C); olcuYatay(ctx, 290, X(0), X(3), TC.konum); olcuYatay(ctx, 290, X(3), X(4), TC.konum); m(ctx, 1, "3 m", X(1.5), 312, TC.konum, "center"); m(ctx, 1, "1 m", X(3.5), 312, TC.konum, "center"); }
  satir(ctx, e, f === "ara" ? [["Ortadan destekle:", 0, 0], ["ağır taraf iner.", 0, 0], ["Destek ağır kütleye", TC.konum, 3], ["yaklaşınca denge", TC.konum, 5.5], ["kurulur.", TC.konum, 5.5]] : [["Bu nokta kütle", TC.konum, 0], ["merkezidir.", TC.konum, 0], ["1 · 3 = 3 · 1", 0, 2], ["*x* = (1 · 0 + 3 · 4) / 4", TC.hiz, 3.5], ["= 3 m", TC.hiz, 4.5]], 366, 100);
}
