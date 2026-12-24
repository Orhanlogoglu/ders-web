// `rollSpeed` (12. sınıf Çembersel Hareket: yuvarlanan diskin sürati; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "iner", duration: 8 }, { name: "hesap", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = [50, 120], B = [310, 280], L = Math.hypot(260, 160), d = [260 / L, 160 / L], r = 22, q = f === "iner" ? sinirla(p * 1.15) ** 2 : 1, z = 14 + (L - 14) * q, X = A[0] + z * d[0] + r * d[1], Y = A[1] + z * d[1] - r * d[0]; dolu(ctx, [A, B, [A[0], 280]], TC.soluk, 0.12); kalem(ctx, [A, [A[0], 280]], TC.cizgi, 3); kalem(ctx, [A, B], TC.cizgi, 3); toprak(ctx, 20, 350, 280); teker(ctx, X, Y, r, z / r, { n: 0, renk: TC.konum, dolgu: 0.6, im: TC.cizgi }); olcuDusey(ctx, 30, 120, 280, TC.konum); m(ctx, 1, "1,2 m", 66, 236, TC.konum, "left"); if (q === 1) { ok(ctx, X, Y, X + 58 * d[0], Y + 58 * d[1], TC.hiz, 4); }
  satir(ctx, e, f === "iner" ? [["Dolu disk, tepeden", 0, 0], ["durgun bırakılıyor;", 0, 0], ["kaymadan yuvarlanıyor.", 0, 0], ["*m*·*g*·*h*, öteleme ve", TC.konum, 4], ["dönmeye paylaşılır.", TC.konum, 4]] : [["*m*·*g*·*h* = ½·*m*·*v*²", 0, 0], ["+ ½·(½·*m*·*R*²)·(*v*/*R*)²", TC.ivme, 0], ["= ¾·*m*·*v*²", TC.konum, 2], ["*v*² = 4 · 10 · 1,2 / 3", 0, 3.5], ["*v* = 4 m/s", TC.hiz, 4.5], ["Kaysaydı: ≈ 4,9 m/s", TC.soluk, 6]], 352, 105);
}
