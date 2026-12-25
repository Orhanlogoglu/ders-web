// `squareDiffArea` (Matematik, 9. sınıf Sayılar: iki terimin farkının karesi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
const KAR = (ctx, x, y, w, h, c, t, a = 1, b = 24) => saydam(ctx, a, () => { kutucuk(ctx, x, y, w, h, c, 0.34, 3); if (t) yazi(ctx, t, x + w / 2, y + h / 2 + 1, { hiza: "center", boyut: b, ag: 700 }); });
export const fazlar = [{ name: "kare", duration: 6 }, { name: "cikar", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 60, Y = 105, A = 214, B = 64, C = A - B, q = f === "cikar"; KAR(ctx, X, Y, A, A, TC.hiz, q ? "" : "*a*²", 1, 28); if (q) { KAR(ctx, X + C, Y, B, A, TC.kuvvet, "*a*·*b*", e(0.05, 0.15)); KAR(ctx, X, Y + C, A, B, TC.ivme, "*a*·*b*", e(0.2, 0.3)); KAR(ctx, X + C, Y + C, B, B, TC.konum, "*b*²", e(0.4, 0.5)); KAR(ctx, X, Y, C, C, YESIL, "(*a* − *b*)²", e(0.6, 0.7), 24); } else { kalem(ctx, [[X + C, Y], [X + C, Y + A]], TC.konum, 2.6, { oran: e(0.3, 0.6), kesik: [7, 5] }); kalem(ctx, [[X, Y + C], [X + A, Y + C]], TC.konum, 2.6, { oran: e(0.3, 0.6), kesik: [7, 5] }); }
  olcuYatay(ctx, 88, X, X + C, YESIL); olcuYatay(ctx, 88, X + C, X + A, TC.konum); m(ctx, 1, "*a* − *b*", X + C / 2, 70, YESIL, "center", 20); m(ctx, 1, "*b*", X + C + B / 2, 70, TC.konum, "center", 20); olcuYatay(ctx, 338, X, X + A, TC.hiz); m(ctx, 1, "*a*", X + A / 2, 360, TC.hiz, "center", 21);
  satir(ctx, e, q ? [["Bir şeridi çıkar: − *a*·*b*", TC.kuvvet, 0], ["Öteki şerit: − *a*·*b*", TC.ivme, 1], ["*b*² iki kez çıktı,", TC.konum, 3], ["birini geri ekle: + *b*²", TC.konum, 3], ["(*a* − *b*)² =", YESIL, 5], ["*a*² − 2*ab* + *b*²", YESIL, 5]] : [["Kenarı *a* olan kareden", 0, 0], ["kenarı *a* − *b* olan", YESIL, 1], ["kareyi arıyoruz.", YESIL, 1]], 322, 130);
}
