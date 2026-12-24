// `hangingRod` (12. sınıf Kuvvet ve Hareket, Maarif: duvara menteşeli çubuk ve ip; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "kuvvet", duration: 8 }, { name: "tork", duration: 9 }, { name: "mentese", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { kuvvet: 0, tork: 1, mentese: 2 }[f], O = [56, 270], U = [256, 270]; duvar(ctx, 56, 70, 330); cubuk(ctx, 156, 270, 100, 0, TC.cizgi, 6); kalem(ctx, [U, [56, 120]], TC.konum, 3); disk(ctx, ...O, 8, TC.cizgi); disk(ctx, ...U, 5, TC.cizgi); m(ctx, 1, "37°", 200, 254, TC.konum, "center", 16);
  const g = i ? 1 : e(0.15, 0.35), g2 = i ? 1 : e(0.45, 0.65); if (g > 0.05) { ok(ctx, 156, 276, 156, 276 + 60 * g, TC.kuvvet, 5); m(ctx, g, "60 N", 166, 318, TC.kuvvet, "left"); } if (g2 > 0.05) { ok(ctx, ...U, U[0] - 72 * g2, U[1] - 54 * g2, TC.hiz, 5); m(ctx, g2, i === 2 ? "50 N" : "*T*", 226, 206, TC.hiz, "left", 20); }
  if (i === 1) { olcuYatay(ctx, 352, 56, 256, TC.cizgi); m(ctx, 1, "2 m", 230, 370, TC.cizgi, "center", 16); } if (i === 2) { const q = e(0.1, 0.4), z = e(0.45, 0.7); if (q > 0.05) { ok(ctx, ...O, O[0] + 64 * q, O[1], YESIL, 5); m(ctx, q, "40 N", 100, 290, YESIL, "center", 17); } if (z > 0.05) { ok(ctx, ...O, O[0], O[1] - 48 * z, YESIL, 5); m(ctx, z, "30 N", 66, 214, YESIL, "left", 17); } }
  satir(ctx, e, [[["Çubuğun ağırlığı", TC.kuvvet, 1], ["ortasından etki eder.", TC.kuvvet, 1], ["İp, kendi boyunca", TC.hiz, 3], ["çeker: *T*", TC.hiz, 3]], [["Menteşeye göre tork:", 0, 0], ["*T* · sin 37° · 2 = 60 · 1", TC.hiz, 1], ["*T* · 0,6 · 2 = 60", 0, 3], ["*T* = 50 N", TC.konum, 5]], [["Net kuvvet sıfır:", 0, 0], ["yatay: 50 · 0,8 = 40 N", YESIL, 1], ["düşey: 60 − 50 · 0,6", YESIL, 3.5], ["= 30 N", YESIL, 3.5], ["Menteşe bunları karşılar.", TC.soluk, 5]]][i], 340, 100);
}
