// `density` (Matematik, 9. sınıf Sayılar: arada olma özelliği; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "tam", duration: 5 }, { name: "orta", duration: 7 }, { name: "yakin", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "tam") { const X = dogru(ctx, 70, 515, 200, 0, 5); disk(ctx, X(2), 200, 9, TC.hiz); disk(ctx, X(3), 200, 9, TC.hiz); yz(ctx, e(0.2, 0.4), "?", (X(2) + X(3)) / 2, 160, TC.kuvvet, 32); m(ctx, 1, "2 ile 3 arasında başka tam sayı yok.", 292, 290, TC.cizgi, "center", 21); m(ctx, e(0.5, 0.7), "ℕ ve ℤ'de arada olma özelliği yoktur.", 292, 326, TC.kuvvet, "center", 21); }
  else { const O = f === "orta", a = O ? 0.5 : 0.5, b = O ? 0.75 : 0.625, X = dogru(ctx, 70, 515, 200, O ? 0.25 : 0.4375, O ? 1 : 0.6875, { adim: O ? 0.125 : 0.0625, yazili: false }), k = e(0.15, 0.45), o = (a + b) / 2;
    disk(ctx, X(a), 200, 9, TC.hiz); disk(ctx, X(b), 200, 9, TC.hiz); kes(ctx, 1, "1", "2", X(a), 256, TC.hiz, 22); kes(ctx, 1, O ? "3" : "5", O ? "4" : "8", X(b), 256, TC.hiz, 22); olcuYatay(ctx, 160, X(a), X(o), TC.ivme, k); olcuYatay(ctx, 160, X(o), X(b), TC.ivme, k); if (k > 0.8) { disk(ctx, X(o), 200, 9, TC.konum); kes(ctx, 1, O ? "5" : "9", O ? "8" : "16", X(o), 256, TC.konum, 22); }
    m(ctx, 1, O ? "İki rasyonel sayının ortasını al" : "Yeni aralığın da ortasını al", 292, 96, TC.cizgi, "center", 21); m(ctx, e(0.5, 0.65), O ? "(1/2 + 3/4) / 2 = 5/8: ikisinin arasında" : "Bu iş hiç bitmez: arada sonsuz rasyonel sayı var.", 292, 330, TC.konum, "center", 21); if (!O) m(ctx, e(0.7, 0.82), "ℚ ve ℝ'de arada olma özelliği vardır.", 292, 362, YESIL, "center", 20); }
}
