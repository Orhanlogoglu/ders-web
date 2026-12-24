// `stability` (12. sınıf Kuvvet ve Hareket, Maarif: devrilme koşulu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "don", duration: 7 }, { name: "devril", duration: 8 }, { name: "genis", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { don: 0, devril: 1, genis: 2 }[f], W = i === 2 ? 140 : 70, H = i === 2 ? 74 : 132, kr = Math.atan(W / H), O = [i === 2 ? 230 : 190, 296], a = i === 0 ? 0.36 * Math.sin(Math.PI * e(0.1, 0.95)) : i === 1 ? 0.62 * e(0.05, 0.5) + (Math.PI / 2 - 0.62) * e(0.6, 0.85) ** 2 : 0.62 * e(0.1, 0.7), R = (x, y) => [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)], K = [R(0, 0), R(-W, 0), R(-W, -H), R(0, -H)], G = R(-W / 2, -H / 2); toprak(ctx, 20, 345, 298); dolu(ctx, K, TC.hiz, 0.25); kalem(ctx, [...K, K[0]], TC.cizgi, 3); disk(ctx, ...O, 7, TC.ivme); merkez(ctx, ...G); const ic = G[0] < O[0]; kalem(ctx, [G, [G[0], 340]], ic ? YESIL : TC.kuvvet, 2.4, { kesik: [6, 5] }); ok(ctx, ...G, G[0], G[1] + 48, TC.kuvvet, 4.5);
  m(ctx, 1, ic ? "tabanın içinde" : "tabanın dışında", 180, 362, ic ? YESIL : TC.kuvvet, "center"); satir(ctx, e, [[["Ağırlığın doğrultusu", 0, 0], ["tabandan geçiyorsa", YESIL, 0], ["ağırlığın torku cismi", 0, 3], ["geri çevirir.", 0, 3]], [["Doğrultu tabanın", 0, 0], ["dışına çıkınca", TC.kuvvet, 2], ["tork cismi devirir.", TC.kuvvet, 4.5]], [["Tabanı geniş, ağırlık", TC.konum, 0], ["merkezi alçak cisim", TC.konum, 0], ["aynı açıda devrilmez.", YESIL, 4], ["Yarış arabaları gibi.", TC.soluk, 5]]][i], 356, 120);
}
