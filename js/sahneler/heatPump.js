// `heatPump` (9. sınıf Isı İletim Hızı: ısı pompası; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "dongu", duration: 10 }, { name: "enerji", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "dongu") { dolu(ctx, [[14, 70], [180, 70], [180, 320], [14, 320]], TC.hiz, 0.14); dolu(ctx, [[180, 70], [354, 70], [354, 320], [180, 320]], TC.ivme, 0.14); const Q = [[80, 120], [284, 120], [284, 274], [80, 274]], B1 = [204, 154, 204, 154], T0 = 716; kalem(ctx, [...Q, Q[0]], TC.cizgi, 6); for (let i = 0; i < 18; i++) { let s = ((i / 18 + p * 1.1) % 1) * T0, j = 0; while (s > B1[j]) { s -= B1[j]; j++; } const a = Q[j], c = Q[(j + 1) % 4], r = s / B1[j]; disk(ctx, a[0] + (c[0] - a[0]) * r, a[1] + (c[1] - a[1]) * r, 7, j === 0 ? TC.ivme : j === 1 ? TC.kuvvet : TC.hiz); } for (const y of [170, 200, 230]) { isiOk(ctx, 22, y, 70, y, TC.konum, p * 6, 3.4); isiOk(ctx, 294, y, 346, y, TC.kuvvet, p * 6, 4.4); } kutucuk(ctx, 160, 100, 44, 40, TC.konum, 0.7); m(ctx, 1, "pompa", 182, 84, TC.konum, "center", 15); m(ctx, 1, "dışarı 5 °C", 90, 304, TC.hiz, "center", 16); m(ctx, 1, "ev 21 °C", 280, 304, TC.ivme, "center", 16); } else { const k = e(0.05, 0.6); kutucuk(ctx, 60, 250 - 50 * k, 60, 50 * k + 1, TC.konum, 0.6); kutucuk(ctx, 60, 200 - 150 * k * 0.66 + 0, 60, 100 * k, TC.hiz, 0.5); kutucuk(ctx, 230, 250 - 150 * k, 60, 150 * k + 1, TC.kuvvet, 0.6); m(ctx, 1, "elektrik: 1", 90, 272, TC.konum, "center", 15); m(ctx, 1, "dışarıdan: 2", 90, 78, TC.hiz, "center", 15); m(ctx, 1, "eve verilen: 3", 260, 272, TC.kuvvet, "center", 15); ok(ctx, 136, 180, 214, 180, TC.cizgi, 5); } satir(ctx, e, f === "dongu" ? [["Akışkan dışarıda", TC.hiz, 0], ["buharlaşır, ısı alır.", TC.hiz, 0], ["Pompa sıkıştırır,", TC.konum, 2], ["ısınır.", TC.konum, 2], ["Evde yoğuşur, ısı", TC.kuvvet, 4], ["verir.", TC.kuvvet, 4]] : [["1 birim elektrikle", TC.konum, 0], ["eve 3 birim ısı girer", TC.kuvvet, 2], ["(örnek değer).", TC.soluk, 2], ["Buzdolabı da aynı", 0, 5], ["yolla çalışır.", 0, 5]], 370, 120);
}
