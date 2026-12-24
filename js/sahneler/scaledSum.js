// `scaledSum` (9. sınıf Vektörler: katlarıyla toplama ve çıkarma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "topla", duration: 8 }, { name: "cikar", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = { x: 130, y: 300, b: 40 }; kafes(ctx, K, -2, 5, -1, 5); if (f === "topla") { vek(ctx, K, [0, 0], [2, 1], TC.hiz, "A", { yan: -1 }); vek(ctx, K, [2, 1], [2, 1], TC.hiz, "A", { q: e(0.05, 0.2), yan: -1 }); vek(ctx, K, [4, 2], [-1, 2], TC.ivme, "B", { q: e(0.3, 0.45), yan: -1 }); vek(ctx, K, [0, 0], [3, 4], TC.konum, "R", { q: e(0.55, 0.75), kal: 6 }); } else { vek(ctx, K, [0, 0], [2, 1], TC.hiz, "A"); vek(ctx, K, [0, 0], [-1, 2], alfaRenk(TC.ivme, 0.5), "B"); vek(ctx, K, [2, 1], [1, -2], TC.ivme, "−B", { q: e(0.2, 0.4), yan: -1 }); vek(ctx, K, [0, 0], [3, -1], TC.konum, "R", { q: e(0.55, 0.75), kal: 6, yan: -1 }); } satir(ctx, e, f === "topla" ? [["2A + B", TC.konum, 0], ["Yatay: 4 − 1 = 3", 0, 4], ["Düşey: 2 + 2 = 4", 0, 4], ["*R* = 5 birim", TC.konum, 5.4]] : [["A − B = A + (−B)", TC.konum, 0], ["B'yi ters çevir,", 0, 2], ["uç uca ekle.", 0, 2], ["3 kare sağa,", TC.konum, 5], ["1 kare aşağı", TC.konum, 5]], 372, 110);
}
