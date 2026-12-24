// `vectorMultiples` (9. sınıf Vektörler: eşit, zıt ve kat vektörler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "esit", duration: 7 }, { name: "zit", duration: 7 }, { name: "kat", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = { x: 60, y: 326, b: 34 }; kafes(ctx, K, 0, 9, 0, 8); vek(ctx, K, [1, 7], [2, 0], TC.konum, "A", { yan: 1 }); if (f === "esit") vek(ctx, K, [5 - 4 * (1 - e(0, 0.4)), 4 + 3 * (1 - e(0, 0.4))], [2, 0], TC.hiz, "B"); if (f === "zit") vek(ctx, K, [5, 5], [-2, 0], TC.kuvvet, "C", { q: e(0, 0.3), yan: -1 }); if (f === "kat") { vek(ctx, K, [1, 5], [4, 0], TC.hiz, "D", { q: e(0, 0.15) }); vek(ctx, K, [8, 3], [-6, 0], TC.kuvvet, "E", { q: e(0.25, 0.4), yan: -1 }); vek(ctx, K, [1, 1], [1, 0], TC.ivme, "F", { q: e(0.55, 0.65) }); } satir(ctx, e, { esit: [["Boyu ve yönü aynı:", 0, 0], ["eşit vektör", TC.hiz, 2], ["B = A", TC.hiz, 2], ["Yeri farklı olabilir.", TC.soluk, 4]], zit: [["Boyu aynı, yönü ters:", 0, 0], ["zıt vektör", TC.kuvvet, 2], ["C = −A", TC.kuvvet, 2]], kat: [["D = 2A", TC.hiz, 0], ["aynı yön, 2 kat", 0, 0], ["E = −3A", TC.kuvvet, 2.2], ["ters yön, 3 kat", 0, 2.2], ["F = ½A", TC.ivme, 4.4], ["aynı yön, yarısı", 0, 4.4]] }[f], 386, 100);
}
