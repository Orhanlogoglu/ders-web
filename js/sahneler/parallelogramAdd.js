// `parallelogramAdd` (9. sınıf Vektörler: paralelkenar yöntemi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "kenar", duration: 8 }, { name: "kosegen", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = { x: 96, y: 312, b: 36 }, Kv = [5, 1], Lv = [-1, 2], Rv = [4, 3]; kafes(ctx, K, -2, 6, -1, 6); const D = f === "kosegen"; vek(ctx, K, [0, 0], Kv, TC.hiz, "K", { yan: -1 }); vek(ctx, K, [0, 0], Lv, TC.ivme, "L"); const g = (s, d, a) => { const q = D ? 1 : a, A1 = [K.x + 36 * s[0], K.y - 36 * s[1]]; if (q > 0.02) kalem(ctx, [A1, [A1[0] + 36 * d[0] * q, A1[1] - 36 * d[1] * q]], TC.cizgi, 2.4, { kesik: [8, 6] }); }; g(Kv, Lv, e(0.3, 0.55)); g(Lv, Kv, e(0.6, 0.85)); if (D) vek(ctx, K, [0, 0], Rv, TC.konum, "R", { q: e(0, 0.4), kal: 6 }); satir(ctx, e, D ? [["Ortak başlangıçtan", TC.konum, 0], ["karşı köşeye çiz:", TC.konum, 0], ["köşegen, bileşkedir.", TC.konum, 0], ["Yine 4 sağa, 3 yukarı:", 0, 4], ["uç uca eklemeyle aynı", TC.hiz, 4]] : [["K ve L aynı noktadan", 0, 0], ["başlar.", 0, 0], ["Uçlardan karşı", TC.konum, 2.4], ["kenarlara paralel çiz.", TC.konum, 2.4]], 366, 110);
}
