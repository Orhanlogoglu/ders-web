// `componentsGrid` (9. sınıf Vektörler: bileşenlere ayırma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "ayir", duration: 8 }, { name: "topla", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = { x: 96, y: 312, b: 36 }, Kv = [5, 1], Lv = [-1, 2], Rv = [4, 3]; kafes(ctx, K, -2, 6, -1, 6); if (f === "ayir") { vek(ctx, K, [0, 0], Rv, TC.konum, "R", { kal: 6 }); vek(ctx, K, [0, 0], [4, 0], TC.hiz, "4", { q: e(0.1, 0.3), yan: -1 }); vek(ctx, K, [4, 0], [0, 3], TC.ivme, "3", { q: e(0.35, 0.55), yan: -1 }); } else { vek(ctx, K, [0, 0], Kv, TC.hiz, "K", { yan: -1 }); vek(ctx, K, Kv, Lv, TC.ivme, "L", { yan: -1 }); vek(ctx, K, [0, 0], Rv, TC.konum, "R", { q: e(0.6, 0.75), kal: 6 }); } satir(ctx, e, f === "ayir" ? [["Yatay bileşen: 4", TC.hiz, 0.6], ["Düşey bileşen: 3", TC.ivme, 2.4], ["Dik üçgen:", 0, 4], ["*R*² = 4² + 3² = 25", TC.konum, 4.8], ["*R* = 5 birim", TC.konum, 5.6]] : [["Yatayları topla:", TC.hiz, 0], ["5 + (−1) = 4", TC.hiz, 0.6], ["Düşeyleri topla:", TC.ivme, 2], ["1 + 2 = 3", TC.ivme, 2.6], ["*R* = 5 birim", TC.konum, 5]], 372, 110);
}
