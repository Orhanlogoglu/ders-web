// `oddNumbers` (10. sınıf Sabit İvmeli Hareket, ek bilgi; web'e özel, 2026-12-24): durgundan başlayan harekette 1 : 3 : 5 : 7 ve 1 : 4 : 9 : 16.
import { TC, saydam, evre, disk, sinirla, kalem } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { grafik, araba, yol } from "./_yol.js";
export const fazlar = [{ name: "aralik", duration: 8 }, { name: "ucgen", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), u = f === "ucgen", t = u ? 4 : 4 * sinirla(p / 0.7), X = (m) => 60 + 30 * m; arka(ctx, w, h, kare, ortam); yol(ctx, 96, X, [0, 1, 4, 9, 16]); for (let k = 0; k <= t + 1e-6; k++) { disk(ctx, X(k * k), 96, 4.5, TC.konum); if (k) yazi(ctx, `${2 * k - 1} m`, X((k * k + (k - 1) ** 2) / 2), k === 1 ? 74 : 68, { hiza: "center", renk: TC.konum, ag: 700, boyut: k === 1 ? 15 : 20 }); } araba(ctx, X(t * t), 96, { s: 0.85 });
  const V = grafik(ctx, { x: 66, y: 172, w: 250, h: 170 }, { x: [0, 4], y: [0, 8.5], xs: [1, 2, 3, 4], ys: [2, 4, 6, 8], yAd: "*v* (m/s)", renk: TC.hiz });
  if (u) for (let k = 0; k < 4; k++) { const g = e(0.05 + 0.18 * k, 0.2 + 0.18 * k), r = [TC.konum, TC.hiz, TC.ivme, TC.kuvvet][k]; V.alan([[k, 0], [k, 2 * k], [k + 1, 2 * k + 2], [k + 1, 0]], r, 0.35 * g); saydam(ctx, g, () => { for (let j = 0; j <= k; j++) { kalem(ctx, [[V.X(k), V.Y(2 * j)], [V.X(k + 1), V.Y(2 * j)]], r, 1.4); kalem(ctx, [[V.X(k), V.Y(2 * j)], [V.X(k + 1), V.Y(2 * j + 2)]], r, 1.4); } kalem(ctx, [[V.X(k + 1), V.Y(0)], [V.X(k + 1), V.Y(2 * k + 2)]], r, 1.4); }); }
  V.cizgi([[0, 0], [Math.max(t, 0.02), 2 * t]], TC.hiz); const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 350, y, { renk, ag: 700 }));
  if (!u) { s(1, "Durgundan, *a* = 2 m/s²", 180); s(e(0.72, 0.84), "Her saniyede:", 224); s(e(0.72, 0.84), "1 : 3 : 5 : 7", 252, TC.konum); s(e(0.85, 0.97), "Baştan toplam:", 296); s(e(0.85, 0.97), "1 : 4 : 9 : 16", 324, TC.hiz); }
  else { s(1, "Alanı üçgenlere böl:", 180); s(e(0.05, 0.2), "1. saniye: 1 üçgen", 220, TC.konum); s(e(0.23, 0.38), "2. saniye: 3 üçgen", 248, TC.hiz); s(e(0.41, 0.56), "3. saniye: 5 üçgen", 276, TC.ivme); s(e(0.59, 0.74), "4. saniye: 7 üçgen", 304, TC.kuvvet); }
}
