// `numberNest` (Matematik, 9. sınıf Sayılar: iç içe sayı kümeleri; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "dogal", duration: 5 }, { name: "tam", duration: 5 }, { name: "rasyonel", duration: 6 }, { name: "gercek", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = ["dogal", "tam", "rasyonel", "gercek"].indexOf(f), K = [[210, 190, 130, 80, TC.konum, "ℕ", [["0", 238, 232], ["7", 275, 246], ["25", 312, 224]]], [130, 160, 240, 130, TC.hiz, "ℤ", [["−3", 170, 210], ["−12", 172, 252]]], [40, 128, 350, 190, TC.ivme, "ℚ", [["1/2", 82, 190], ["−0,4", 86, 234], ["0,333…", 88, 280]]], [18, 84, 548, 254, TC.cizgi, "ℝ", []]];
  for (let j = i; j >= 0; j--) { const [x, y, a, b, c, ad, S] = K[j], k = j < i ? 1 : e(0.02, 0.3); saydam(ctx, k, () => kutucuk(ctx, x, y, a, b, c, 0.1, 3)); yz(ctx, k, ad, x + 20, y + 20, c, 24); S.forEach(([t, X, Y], q) => m(ctx, j < i ? 1 : e(0.3 + 0.12 * q, 0.42 + 0.12 * q), t, X, Y, TC.cizgi, "center", 20)); }
  if (i === 3) { const k = e(0.3, 0.5); saydam(ctx, k, () => kutucuk(ctx, 410, 128, 140, 190, TC.kuvvet, 0.12, 3)); yz(ctx, k, "ℚ′", 434, 149, TC.kuvvet, 24); [["√2", 455, 198], ["π", 510, 220], ["−√5", 465, 252], ["0,1010010001…", 480, 292]].forEach(([t, X, Y], q) => m(ctx, e(0.45 + 0.08 * q, 0.55 + 0.08 * q), t, X, Y, TC.cizgi, "center", q === 3 ? 16 : 20)); }
  m(ctx, e(0.5, 0.65), ["Her doğal sayı aynı zamanda tam sayıdır.", "ℕ ⊂ ℤ", "ℕ ⊂ ℤ ⊂ ℚ   (devirli ondalıklar da rasyoneldir)", "ℚ ∪ ℚ′ = ℝ   ve   ℚ ∩ ℚ′ = ∅"][i], 292, 364, TC.konum, "center", 20);
}
