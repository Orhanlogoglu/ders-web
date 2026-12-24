// `atomSpin` (12. sınıf Çembersel Hareket: atomda açısal momentum; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "yorunge", duration: 8 }, { name: "spin", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [180, 200]; if (f === "yorunge") { kure(ctx, ...C, 17, TC.kuvvet, 0.6); m(ctx, 1, "+", C[0], C[1], TC.cizgi, "center", 20); [[46, 5], [82, 2.4], [122, 1.4]].forEach(([R, w1], i) => saydam(ctx, e(0.05 + 0.2 * i, 0.2 + 0.2 * i), () => { daire(ctx, ...C, R, TC.soluk, 2, { kesik: [7, 5] }); const a = w1 * t + i; kure(ctx, C[0] + R * Math.cos(a), C[1] - R * Math.sin(a), 8, TC.hiz, 0.9); })); satir(ctx, e, [["Basit bir model:", TC.soluk, 0], ["Elektronun da açısal", 0, 1], ["momentumu vardır.", 0, 1], ["Ama her değeri", TC.konum, 4], ["alamaz, yalnızca", TC.konum, 4], ["belirli değerleri alır.", TC.konum, 4]], 356, 115); return; }
  for (const [x, s, c] of [[100, 1, YESIL], [260, -1, TC.kuvvet]]) { kure(ctx, x, 205, 38, TC.hiz, 0.4); ok(ctx, x, 205 + 84 * s, x, 205 - 92 * s, c, 5); kivrik(ctx, x, 205, 50, s > 0 ? 2.7 : 0.45, s > 0 ? 0.45 : 2.7, c, 3, 0.36); m(ctx, 1, s > 0 ? "yukarı" : "aşağı", x, 322, c, "center", 18); } satir(ctx, e, [["Spin: elektron, proton", 0, 0], ["ve nötronun kendine", 0, 0], ["özgü açısal momentumu.", 0, 0], ["İki yönelimi vardır.", TC.konum, 3], ["Parçacık gerçekten", TC.soluk, 5], ["dönen bir top değildir.", TC.soluk, 5]], 352, 115);
}
