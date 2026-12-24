// `lostBoat` (9. sınıf Skaler ve Vektörel Nicelikler: kayıp tekne; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "uzaklik", duration: 9 }, { name: "yon", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const O = [185, 200], R = 118, Yn = f === "yon", tekne = (x, y, renk) => { dolu(ctx, [[x - 18, y], [x + 18, y], [x + 11, y + 10], [x - 11, y + 10]], renk, 0.9); kalem(ctx, [[x, y], [x, y - 22], [x + 13, y - 5], [x, y - 5]], renk, 2.4); }; disk(ctx, ...O, 8, TC.konum); m(ctx, 1, "liman", O[0], O[1] + 24, TC.konum, "center", 16); cember(ctx, ...O, R, alfaRenk(TC.soluk, Yn ? 0.35 : 0.9), 2); for (const [t, x, y] of [["K", 185, 62], ["G", 185, 338], ["D", 324, 201], ["B", 46, 201]]) m(ctx, 1, t, x, y, TC.soluk, "center", 16); if (!Yn) { for (let i = 0; i < 8; i++) { const a = i * PI2 / 8 + 0.2; m(ctx, e(0.06 * i, 0.06 * i + 0.08), "?", O[0] + R * Math.cos(a), O[1] + R * Math.sin(a), TC.kuvvet, "center", 24); } const a = PI2 * p; tekne(O[0] + (R - 34) * Math.cos(a), O[1] + (R - 34) * Math.sin(a), TC.hiz); } else { const q = e(0, 0.35), d = R * Math.SQRT1_2; ok(ctx, ...O, O[0] + d * q, O[1] - d * q, TC.konum, 5); tekne(O[0] + d + 6, O[1] - d - 4, TC.kuvvet); } satir(ctx, e, Yn ? [["“Limanın 6 km", 0, 0], ["kuzeydoğusundayız.”", 0, 0], ["Tek bir nokta:", TC.konum, 3], ["tekne bulundu!", TC.konum, 3], ["Büyüklük ve yön", TC.hiz, 5], ["birlikte gerekti.", TC.hiz, 5]] : [["“Limandan 6 km", 0, 0], ["uzaktayız.”", 0, 0], ["Çemberin her noktası", TC.kuvvet, 2.6], ["6 km uzakta.", TC.kuvvet, 2.6], ["Tekne nerede?", TC.konum, 5]], 366, 100);
}
