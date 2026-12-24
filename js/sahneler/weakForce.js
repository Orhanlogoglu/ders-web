// `weakForce` (9. sınıf Doğadaki Temel Kuvvetler: zayıf nükleer kuvvet; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "donusum", duration: 9 }, { name: "gunes", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const nuk = (x, y, r, t, a = 1) => saydam(ctx, a, () => { disk(ctx, x, y, 24, r); m(ctx, 1, t, x, y + 1, "#0B3566", "center", 18); }); if (f === "donusum") { const q = e(0.35, 0.5); nuk(150, 176, TC.kuvvet, "p"); nuk(196, 176, TC.soluk, "n"); nuk(173, 216, TC.soluk, "n", 1 - q); nuk(173, 216, TC.kuvvet, "p", q); if (p > 0.45) { const L = 230 * (p - 0.45); disk(ctx, 200 + L, 232 + 0.6 * L, 8, TC.hiz); m(ctx, 1, "elektron", Math.min(200 + L, 300), 262 + 0.6 * L, TC.hiz, "center", 16); } } else { const d = 90 * (1 - e(0, 0.4)), q = e(0.45, 0.6); nuk(161 - d, 195, TC.kuvvet, "p"); nuk(209 + d, 195, TC.kuvvet, "p", 1 - q); nuk(209 + d, 195, TC.soluk, "n", q); if (q > 0.5) for (let i = 0; i < 12; i++) { const a = i * PI2 / 12, r = 66 + 24 * sinirla((p - 0.55) / 0.4); kalem(ctx, [[185 + r * Math.cos(a), 195 + r * Math.sin(a)], [185 + (r + 16) * Math.cos(a), 195 + (r + 16) * Math.sin(a)]], TC.konum, 3); } } satir(ctx, e, f === "donusum" ? [["Zayıf nükleer kuvvet", TC.konum, 0], ["parçacığın türünü", TC.konum, 0], ["değiştirir.", TC.konum, 0], ["Nötron protona", TC.hiz, 3.4], ["dönüşür, elektron", TC.hiz, 3.4], ["çıkar.", TC.hiz, 3.4]] : [["Güneş'te ilk adım:", TC.konum, 0], ["iki proton yaklaşır,", 0, 1], ["biri nötrona dönüşür.", TC.hiz, 4], ["Bu adım çok yavaş:", TC.konum, 5.6], ["Güneş uzun ömürlü.", TC.konum, 5.6]], 366, 110);
}
