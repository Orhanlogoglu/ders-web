// `absInterval` (Matematik, 9. sınıf Sayılar: mutlak değerle aralık; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "uzaklik", duration: 7 }, { name: "genel", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "uzaklik") { const X = dogru(ctx, 60, 525, 250, 0, 6), k = e(0.1, 0.35); disk(ctx, X(3), 250, 8, TC.konum); m(ctx, 1, "3'e uzaklığı 1'den küçük olan sayılar", 292, 96, TC.cizgi, "center", 21); olcuYatay(ctx, 190, X(2), X(3), TC.ivme, k); olcuYatay(ctx, 190, X(3), X(4), TC.ivme, k); m(ctx, k, "1", X(2.5), 170, TC.ivme, "center", 20); m(ctx, k, "1", X(3.5), 170, TC.ivme, "center", 20); aralik(ctx, X, 222, 2, 4, false, false, TC.konum, e(0.4, 0.6)); yz(ctx, e(0.6, 0.72), "|*x* − 3| < 1  ⇔  2 < *x* < 4", 292, 325, TC.konum, 27); m(ctx, e(0.75, 0.85), "|*x* − 3|, *x* ile 3 arasındaki uzaklıktır.", 292, 365, TC.soluk, "center", 18); }
  else { const k = 1.2 + 0.5 * Math.sin(PI2 * e(0.05, 0.75)), X = (v) => 292 + 100 * v; kalem(ctx, [[46, 230], [540, 230]], TC.cizgi, 2.6); disk(ctx, 292, 230, 8, TC.konum); m(ctx, 1, "*a*", 292, 256, TC.konum, "center", 22); aralik(ctx, X, 230, -k, k, false, false, TC.ivme, 1); disk(ctx, 292, 230, 8, TC.konum); m(ctx, 1, "*a* − *r*", X(-k), 256, TC.ivme, "center", 20); m(ctx, 1, "*a* + *r*", X(k), 256, TC.ivme, "center", 20); olcuYatay(ctx, 180, 292, X(k), TC.konum); olcuYatay(ctx, 180, X(-k), 292, TC.konum); m(ctx, 1, "*r*", (292 + X(k)) / 2, 160, TC.konum, "center", 21); m(ctx, 1, "*r*", (292 + X(-k)) / 2, 160, TC.konum, "center", 21); m(ctx, 1, "Orta nokta *a*, yarı genişlik *r*", 292, 96, TC.cizgi, "center", 21); yz(ctx, 1, "|*x* − *a*| < *r*  ⇔  *a* − *r* < *x* < *a* + *r*", 292, 325, TC.konum, 25); }
}
