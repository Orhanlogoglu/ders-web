// `sizeLadder` (9. sınıf Fizik Bilimi: büyüklük basamakları; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "kucuk", duration: 9 }, { name: "buyuk", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const B1 = f === "buyuk", X = (k) => 52 + 13.4 * (k + 15), us = (k) => `10${String(k).split("").map((c) => ({ "-": "⁻" })[c] ?? "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("")} m`, L = [[0, "insan", 0], [-5, "hücre", 0], [-10, "atom", 0], [-15, "çekirdek", 0], [7, "Dünya", 1], [11, "Güneş'e uzaklık", 1], [21, "gök ada", 1]]; kalem(ctx, [[36, 220], [556, 220]], TC.cizgi, 3); for (let k = -15; k <= 21; k += 1) kalem(ctx, [[X(k), 220], [X(k), k % 5 ? 226 : 232]], TC.soluk, 1.4); L.forEach(([k, ad, b1], i) => { if (b1 && !B1) return; const n = b1 ? i - 4 : i, g = b1 === (B1 ? 1 : 0) ? e(0.2 * n, 0.2 * n + 0.14) : 1, ust = i % 2 === 0, y = ust ? 150 : 290; saydam(ctx, g, () => { kalem(ctx, [[X(k), 220], [X(k), ust ? 168 : 272]], b1 ? TC.ivme : TC.hiz, 2); disk(ctx, X(k), 220, 6, b1 ? TC.ivme : TC.hiz); }); m(ctx, g, ad, X(k), y - (ust ? 22 : 0), b1 ? TC.ivme : TC.hiz, "center", 17); m(ctx, g, us(k), X(k), y + (ust ? 2 : 24), TC.cizgi, "center", 16); }); m(ctx, 1, B1 ? "Sağa her basamak: 10 kat büyük" : "Sola her basamak: 10 kat küçük", 292, 72, TC.konum, "center"); m(ctx, e(0.8, 0.95), "Fizik, en küçükten en büyüğe hepsini inceler", 292, 356, TC.cizgi, "center");
}
