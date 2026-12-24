// `torqueFactors` (12. sınıf Kuvvet ve Hareket, Maarif: torkun bağlı olduğu değişkenler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "kuvvet", duration: 7 }, { name: "uzaklik", duration: 7 }, { name: "aci", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { kuvvet: 0, uzaklik: 1, aci: 2 }[f], k = e(0.2, 0.75), F = i ? 40 : 20 + 20 * k, d = i === 1 ? 0.1 + 0.2 * k : 0.3, A = (i === 2 ? 90 - 60 * k : 90) * Math.PI / 180, T = F * d * Math.sin(A), O = [62, 160], P = anahtar(ctx, ...O, 600 * d), L = 2.2 * F;
  kivrik(ctx, ...O, 40, -2.2, -0.5, TC.ivme); ok(ctx, P[0], P[1], P[0] + L * Math.cos(A), P[1] + L * Math.sin(A), TC.kuvvet, 5); m(ctx, 1, `${ond(F)} N`, P[0] + L * Math.cos(A) + 8, P[1] + L * Math.sin(A) + 14, TC.kuvvet, "left"); olcuYatay(ctx, 112, O[0], P[0], TC.konum); m(ctx, 1, `${ond(d, 2)} m`, (O[0] + P[0]) / 2, 94, TC.konum, "center"); if (i === 2) { kalem(ctx, [P, [P[0] + 60, P[1]]], TC.soluk, 1.8, { kesik: [5, 5] }); kalem(ctx, elips(...P, 26, 26, -A, 0, 16), TC.konum, 2.2); m(ctx, 1, `${ond(A * 180 / Math.PI)}°`, P[0] + 48, P[1] - 16, TC.konum, "center", 17); }
  kutucuk(ctx, 40, 316, 24 * 12, 24, TC.cizgi, 0.04, 1.6); if (T > 0.1) kutucuk(ctx, 40, 316, 24 * T, 24, TC.ivme, 0.5, 1.6); m(ctx, 1, `tork: ${ond(T, 1)} N·m`, 40, 296, TC.ivme);
  satir(ctx, e, [[["Kuvvet 2 katına", TC.kuvvet, 0], ["çıkınca", TC.kuvvet, 0], ["tork da 2 kat olur.", 0, 4]], [["Uzaklık 3 katına", TC.konum, 0], ["çıkınca", TC.konum, 0], ["tork da 3 kat olur.", 0, 4]], [["Açı 90°'den 30°'ye", TC.konum, 0], ["inince tork yarıya", 0, 4], ["düşer: sin 30° = 0,5", 0, 4]]][i], 366, 120);
}
