// `opProps` (Matematik, 9. sınıf Sayılar: değişme ve dağılma özellikleri; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "degisme", duration: 7 }, { name: "dagilma", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "degisme") { const k = e(0.3, 0.65), a = (k * PI2) / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = (i - 1.5) * 44, y = (j - 1) * 44; disk(ctx, 160 + x * Math.cos(a) - y * Math.sin(a), 205 + x * Math.sin(a) + y * Math.cos(a), 13, TC.konum); } m(ctx, 1, k < 0.5 ? "3 sıra, 4 sütun" : "4 sıra, 3 sütun", 160, 330, TC.cizgi, "center", 21); satir(ctx, e, [["3 · 4 = 12", TC.hiz, 0], ["Döndür: nokta sayısı aynı", 0, 3], ["4 · 3 = 12", TC.hiz, 4], ["*a* · *b* = *b* · *a*", TC.konum, 5]], 322, 150); }
  else { const g = 26 * e(0.35, 0.6); kutucuk(ctx, 40, 130, 4 * 40, 120, TC.hiz, 0.35, 3); kutucuk(ctx, 200 + g, 130, 80, 120, TC.ivme, 0.35, 3); m(ctx, 1, "3", 24, 190, TC.cizgi, "center", 22); m(ctx, 1, "4", 120, 112, TC.hiz, "center", 22); m(ctx, 1, "2", 240 + g, 112, TC.ivme, "center", 22); m(ctx, e(0.6, 0.72), "3 · 4", 120, 190, TC.cizgi, "center", 23); m(ctx, e(0.6, 0.72), "3 · 2", 240 + g, 190, TC.cizgi, "center", 23); if (g < 2) olcuYatay(ctx, 276, 40, 280, TC.konum); m(ctx, 1 - e(0.3, 0.4), "4 + 2", 160, 300, TC.konum, "center", 21); satir(ctx, e, [["Bütün alan:", 0, 0], ["3 · (4 + 2) = 18", TC.konum, 0], ["Parçaların alanı:", 0, 4], ["3 · 4 + 3 · 2 = 18", TC.konum, 4]], 345, 130); yz(ctx, e(0.78, 0.9), "*a*·(*b* + *c*) = *a*·*b* + *a*·*c*", 292, 340, TC.konum, 26); }
}
