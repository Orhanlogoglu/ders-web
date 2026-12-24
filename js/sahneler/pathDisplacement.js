// `pathDisplacement` (9. sınıf Hareket ve Hareket Türleri: yol ve yer değiştirme; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "yol", duration: 10 }, { name: "fark", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "fark", X = (a) => 200 + 0.62 * a, y = 190, q = D ? 700 : 700 * sinirla(p / 0.75), x = q < 500 ? -200 + q : 300 - (q - 500); kalem(ctx, [[30, y], [556, y]], TC.cizgi, 3); for (const [a, t] of [[-200, "ev"], [0, "saat kulesi"], [100, "fırın"], [300, "market"]]) { kalem(ctx, [[X(a), y - 6], [X(a), y + 6]], TC.konum, 3); m(ctx, 1, t, X(a), y + 24, TC.soluk, "center", 15); m(ctx, 1, `${ond(a)} m`, X(a), y + 44, TC.cizgi, "center", 14); } kosucu(ctx, X(x), y - 2, { renk: TC.konum, adim: D ? null : 6 * p, yon: q < 500 ? 1 : -1 }); const a1 = alfaRenk(TC.ivme, D ? 0.45 : 1); kalem(ctx, q < 500 ? [[X(-200), 118], [X(x), 118]] : [[X(-200), 118], [X(300), 118], [X(300), 102], [X(x), 102]], a1, 4); m(ctx, 1, `alınan yol: ${ond(q, 0)} m`, 60, 74, a1); if (D) { ok(ctx, X(-200), 272, X(-200) + 300 * 0.62 * e(0, 0.35), 272, TC.hiz, 7); m(ctx, e(0.35, 0.5), "yer değiştirme: +300 m (doğuya)", X(-200), 300, TC.hiz); } m(ctx, e(0.8, 0.92), D ? "Yer değiştirme = son konum − ilk konum = 100 − (−200)" : "Yol: gidilen her metre sayılır, 500 + 200", 292, 346, TC.cizgi, "center");
}
