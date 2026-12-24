// `torqueArm` (12. sınıf Kuvvet ve Hareket, Maarif: açılı kuvvette kuvvet kolu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "bilesen", duration: 9 }, { name: "kol", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const O = [56, 200], P = anahtar(ctx, ...O, 200), s = 0.5, c = Math.cos(Math.PI / 6), L = 100; ok(ctx, ...P, P[0] + L * c, P[1] + L * s, TC.kuvvet, 5); m(ctx, 1, "40 N", P[0] + 60, P[1] + 62, TC.kuvvet, "center"); m(ctx, 1, "30°", P[0] + 46, P[1] + 11, TC.konum, "center", 16); olcuYatay(ctx, 292, O[0], P[0], TC.cizgi); m(ctx, 1, "0,3 m", 156, 314, TC.cizgi, "center");
  if (f === "bilesen") { const q = e(0.15, 0.4); if (q > 0.05) { ok(ctx, ...P, P[0] + L * c * q, P[1], TC.soluk, 3); ok(ctx, ...P, P[0], P[1] + L * s * q + 8, TC.ivme, 4.5); kalem(ctx, [[P[0] + L * c, P[1]], [P[0] + L * c, P[1] + L * s], [P[0], P[1] + L * s]], TC.soluk, 1.4, { kesik: [4, 5] }); m(ctx, q, "20 N", P[0] - 30, P[1] + 40, TC.ivme, "center"); } satir(ctx, e, [["Döndüren, kola dik", TC.ivme, 0], ["bileşendir:", TC.ivme, 0], ["40 · sin 30° = 20 N", 0, 2], ["*τ* = 20 · 0,3", 0, 4], ["= 6 N·m", TC.konum, 5]], 366, 84); return; }
  const k = e(0.1, 0.4), B = [P[0] - 200 * c * c, P[1] - 200 * c * s]; kalem(ctx, [[P[0] - 215 * c * k, P[1] - 215 * s * k], P], TC.kuvvet, 2, { kesik: [7, 6] }); const q = e(0.4, 0.65); if (q > 0.05) { kalem(ctx, [O, [O[0] + (B[0] - O[0]) * q, O[1] + (B[1] - O[1]) * q]], TC.konum, 5); m(ctx, q, "0,15 m", 46, 140, TC.konum, "center"); }
  satir(ctx, e, [["Kuvvet kolu: eksenin", TC.konum, 0], ["kuvvet doğrultusuna", TC.konum, 0], ["dik uzaklığı.", TC.konum, 0], ["0,3 · sin 30° = 0,15 m", 0, 3], ["*τ* = 40 · 0,15 = 6 N·m", TC.ivme, 5]], 356, 84);
}
