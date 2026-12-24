// `lineAddition` (9. sınıf Vektörler: aynı doğrultuda toplama; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "ayni", duration: 8 }, { name: "zit", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Z = f === "zit", K = { x: 56, y: 280, b: 42 }; kafes(ctx, K, 0, 11, 0, 5); if (!Z) { vek(ctx, K, [1, 4], [4, 0], TC.hiz, "K = 4", { q: e(0, 0.15) }); const s = e(0.3, 0.55); vek(ctx, K, [1 + 4 * s, 2.6 + 1.4 * s], [3, 0], TC.ivme, "L = 3", { q: e(0.15, 0.28) }); vek(ctx, K, [1, 1], [7, 0], TC.konum, "R = 7", { q: e(0.62, 0.8), kal: 7 }); } else { vek(ctx, K, [1, 4], [6, 0], TC.hiz, "K = 6", { q: e(0, 0.15) }); vek(ctx, K, [7, 2.8], [-4, 0], TC.ivme, "L = 4, sola", { q: e(0.25, 0.42), yan: -1 }); vek(ctx, K, [1, 1], [2, 0], TC.konum, "R = 2", { q: e(0.6, 0.75), kal: 7 }); kalem(ctx, [[K.x + 7 * 42, 112], [K.x + 7 * 42, 162]], TC.soluk, 1.4, { kesik: [5, 5] }); kalem(ctx, [[K.x + 3 * 42, 162], [K.x + 3 * 42, 238]], alfaRenk(TC.soluk, e(0.45, 0.55)), 1.4, { kesik: [5, 5] }); } m(ctx, e(0.8, 0.92), Z ? "Zıt yönlü: büyüklükler çıkarılır, yön büyük olanın yönüdür" : "Aynı yönlü: büyüklükler toplanır", 292, 330, TC.cizgi, "center");
}
