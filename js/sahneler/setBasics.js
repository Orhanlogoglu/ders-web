// `setBasics` (Matematik, 9. sınıf Sayılar: küme, eleman, alt küme; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
const daire2 = (ctx, x, y, a, b, renk) => kalem(ctx, Array.from({ length: 61 }, (_, i) => [x + a * Math.cos((PI2 * i) / 60), y + b * Math.sin((PI2 * i) / 60)]), renk, 3);
export const fazlar = [{ name: "liste", duration: 6 }, { name: "ozellik", duration: 6 }, { name: "alt", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const N = [[120, 170, 2], [225, 165, 4], [125, 265, 6], [230, 262, 8]]; bolge(ctx, TC.hiz, 0.16, () => ctx.ellipse(175, 215, 130, 105, 0, 0, 7)); daire2(ctx, 175, 215, 130, 105, TC.hiz); yz(ctx, 1, "*A*", 52, 118, TC.hiz, 26);
  if (f === "alt") { const k = e(0.05, 0.3); bolge(ctx, TC.konum, 0.3 * k, () => ctx.ellipse(172, 167, 92, 34, 0, 0, 7)); if (k > 0.1) daire2(ctx, 172, 167, 92, 34, TC.konum); yz(ctx, k, "*B*", 172, 167, TC.konum, 22); }
  N.forEach(([x, y, n], i) => yz(ctx, f === "liste" ? e(0.05 + 0.08 * i, 0.15 + 0.08 * i) : 1, String(n), x, y, TC.cizgi, 28)); yz(ctx, 1, "5", 60, 330, TC.kuvvet, 26);
  satir(ctx, e, { liste: [["Liste yöntemi:", TC.soluk, 0], ["*A* = {2, 4, 6, 8}", TC.hiz, 1], ["4 ∈ *A*  (elemanı)", 0, 3], ["5 ∉ *A*  (elemanı değil)", TC.kuvvet, 4], ["*s*(*A*) = 4  (eleman sayısı)", TC.konum, 5]], ozellik: [["Ortak özellik yöntemi:", TC.soluk, 0], ["*A* = {*x* | *x*, 10'dan küçük", TC.hiz, 1], ["pozitif çift tam sayı}", TC.hiz, 1], ["“|” işareti “öyle ki”", 0, 4], ["diye okunur.", 0, 4]], alt: [["*B* = {2, 4}", TC.konum, 0], ["*B*'nin her elemanı", 0, 1], ["*A*'da da var:", 0, 1], ["*B* ⊆ *A*  (alt küme)", TC.konum, 3], ["Elemanı olmayan küme", 0, 5], ["boş kümedir: ∅", 0, 5]] }[f], 326, 125);
}
