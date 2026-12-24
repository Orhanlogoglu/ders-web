// `ballisticBag` (12. sınıf Kuvvet ve Hareket, Maarif: balistik sarkaç; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "carp", duration: 7 }, { name: "yuksel", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = [200, 76], L = 190, q = f === "yuksel" ? 0.5 * e(0.05, 0.6) : 0, k = f === "carp" ? sinirla(p / 0.6) : 1, P = [T[0] + L * Math.sin(q), T[1] + L * Math.cos(q)]; kalem(ctx, [[150, 76], [250, 76]], TC.cizgi, 5); if (q) kalem(ctx, [T, [T[0], T[1] + L]], TC.soluk, 1.6, { kesik: [5, 6] }); kalem(ctx, [T, P], TC.soluk, 2.4); kutucuk(ctx, P[0] - 26, P[1] - 4, 52, 56, TC.ivme, 0.35, 3); m(ctx, 1, "4,5 kg", P[0], P[1] + 34, TC.ivme, "center", 15); const bx = k < 1 ? 30 + 150 * k : P[0] - 14; top(ctx, bx, k < 1 ? 280 : P[1] + 14, 11, TC.konum); if (k < 1) vOk(ctx, bx - 4, 252, 56, TC.hiz, "10 m/s"); if (f === "yuksel" && p > 0.55) { const y0 = T[1] + L + 52, y1 = P[1] + 52; kalem(ctx, [[180, y0], [330, y0]], TC.soluk, 1.4, { kesik: [4, 5] }); kalem(ctx, [[P[0] - 30, y1], [330, y1]], TC.soluk, 1.4, { kesik: [4, 5] }); m(ctx, 1, "*h*", 340, (y0 + y1) / 2, YESIL, "center", 19); }
  satir(ctx, e, f === "carp" ? [["0,5 kg top, asılı kum", 0, 0], ["torbasına saplanıyor.", 0, 0], ["Momentum korunur:", TC.konum, 3.4], ["0,5 · 10 = 5 · *v*", TC.konum, 4.4], ["*v* = 1 m/s", TC.konum, 5.4]] : [["Sonra enerji korunur:", YESIL, 0], ["½·*v*² = *g*·*h*", YESIL, 1], ["0,5 = 10 · *h*", YESIL, 2.4], ["*h* = 0,05 m = 5 cm", YESIL, 3.6], ["Tersine: *h* ölçülürse", 0, 5], ["topun hızı bulunur.", 0, 5]], 360, 104);
}
