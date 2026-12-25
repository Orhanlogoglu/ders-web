// `propositions` (Matematik, 9. sınıf Sayılar: önerme ve değili; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "onerme", duration: 8 }, { name: "degil", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = f === "onerme" ? [["7 asal sayıdır.", "doğru", YESIL], ["2 + 3 = 6", "yanlış", TC.kuvvet], ["Her tam sayı rasyoneldir.", "doğru", YESIL], ["*x* + 1 kaçtır?", "önerme değil", TC.soluk]] : [["5 > 3", "5 ≤ 3", TC.konum], ["4 çift sayıdır.", "4 çift sayı değildir.", TC.konum], ["Her *x* ∈ ℝ için *x*² > 0", "Bazı *x* ∈ ℝ için *x*² ≤ 0", TC.konum]];
  m(ctx, 1, f === "onerme" ? "Önerme: doğru ya da yanlış, kesin hüküm" : "Değil: doğruyu yanlış, yanlışı doğru yapar", 292, 88, TC.cizgi, "center", 21);
  R.forEach(([a, b, c], i) => { const y = 122 + 56 * i, k = e(0.06 + 0.18 * i, 0.18 + 0.18 * i); saydam(ctx, k, () => { kutucuk(ctx, 26, y, f === "onerme" ? 330 : 256, 42, TC.hiz, 0.16, 2.4); yazi(ctx, a, 40, y + 22, { boyut: 19, ag: 700 }); }); const q = e(0.14 + 0.18 * i, 0.24 + 0.18 * i); if (f === "onerme") m(ctx, q, b, 382, y + 22, c, "left", 21); else { if (q > 0.1) ok(ctx, 288, y + 21, 312, y + 21, TC.soluk, 2.8); saydam(ctx, q, () => { kutucuk(ctx, 318, y, 246, 42, c, 0.16, 2.4); yazi(ctx, b, 330, y + 22, { boyut: 19, ag: 700 }); }); } });
  if (f === "degil") m(ctx, e(0.7, 0.85), "“Her”in değili “bazı”dır.  (*x* = 0 için 0² = 0)", 292, 330, TC.konum, "center", 20);
}
