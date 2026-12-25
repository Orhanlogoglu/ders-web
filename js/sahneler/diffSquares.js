// `diffSquares` (Matematik, 9. sınıf Sayılar: iki kare farkı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
const KAR = (ctx, x, y, w, h, c, t, a = 1, b = 24) => saydam(ctx, a, () => { kutucuk(ctx, x, y, w, h, c, 0.34, 3); if (t) yazi(ctx, t, x + w / 2, y + h / 2 + 1, { hiza: "center", boyut: b, ag: 700 }); });
export const fazlar = [{ name: "kes", duration: 6 }, { name: "kaydir", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 44, Y = 105, A = 180, B = 66, C = A - B, q = f === "kaydir", z = q ? e(0.05, 0.4) : 0;
  KAR(ctx, X, Y, A, C, TC.hiz, "", 1); if (!q) KAR(ctx, X + C, Y + C, B, B, TC.kuvvet, "*b*²", 1 - 0.75 * e(0.35, 0.6));
  saydam(ctx, 1, () => { ctx.save(); const cx = X + C / 2 + (A + B / 2 - C / 2) * z, cy = Y + C + B / 2 + (C / 2 - C - B / 2) * z; ctx.translate(cx, cy); ctx.rotate((z * PI2) / 4); kutucuk(ctx, -C / 2, -B / 2, C, B, TC.ivme, 0.4, 3); ctx.restore(); });
  olcuDusey(ctx, 28, Y, Y + (q && z > 0.9 ? C : A), TC.konum); m(ctx, 1, q && z > 0.9 ? "" : "*a*", 14, Y + A / 2, TC.konum, "center", 21); if (q && z > 0.9) { olcuYatay(ctx, 246, X, X + A + B, TC.konum); m(ctx, 1, "*a* + *b*", X + (A + B) / 2, 268, TC.konum, "center", 21); m(ctx, 1, "*a* − *b*", X + A / 2, Y + C / 2, TC.cizgi, "center", 21); }
  satir(ctx, e, q ? [["Alttaki parçayı döndür,", TC.ivme, 0], ["yana ekle.", TC.ivme, 0], ["Dikdörtgen oldu:", 0, 3], ["(*a* − *b*) · (*a* + *b*)", TC.konum, 4]] : [["Kenarı *a* olan kareden", 0, 0], ["kenarı *b* olan kareyi", TC.kuvvet, 0], ["kes: *a*² − *b*² kalır.", TC.konum, 3]], 340, 130);
  if (q) { yz(ctx, e(0.62, 0.74), "*a*² − *b*² = (*a* − *b*)(*a* + *b*)", 292, 318, TC.konum, 27); m(ctx, e(0.8, 0.9), "103 · 97 = 100² − 3² = 9991", 292, 356, YESIL, "center", 21); }
}
