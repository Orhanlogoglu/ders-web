// `negPower` (Matematik, 9. sınıf Sayılar: sıfır ve negatif üs; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "art", duration: 6 }, { name: "sifir", duration: 5 }, { name: "eksi", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const V = [8, 4, 2, 1, 0.5, 0.25, 0.125], U = ["3", "2", "1", "0", "−1", "−2", "−3"], D = ["8", "4", "2", "1", "1/2", "1/4", "1/8"], n0 = { art: 0, sifir: 3, eksi: 4 }[f], n1 = { art: 3, sifir: 4, eksi: 7 }[f];
  kalem(ctx, [[20, 320], [345, 320]], TC.cizgi, 2.6);
  for (let i = 0; i < n1; i++) { const a = i < n0 ? 1 : e(0.05 + 0.18 * (i - n0), 0.2 + 0.18 * (i - n0)), c = i < 3 ? TC.hiz : i === 3 ? TC.konum : TC.kuvvet, x = 28 + 45 * i, H = 25 * V[i] * a; if (a > 0.02) { kutucuk(ctx, x, 320 - H, 32, H, c, 0.4, 2.2); m(ctx, a, D[i], x + 16, 306 - H, c, "center", 17); us(ctx, a, "2", U[i], x + 5, 344, c, 21); } if (i && a > 0.5) m(ctx, a, "÷2", x - 6, 368, TC.soluk, "center", 14); }
  satir(ctx, e, { art: [["Üs 1 azalınca", 0, 0], ["sayı yarıya iner.", 0, 0], ["8 → 4 → 2", TC.hiz, 3]], sifir: [["Sıra bozulmasın:", 0, 0], ["2'nin yarısı 1", TC.konum, 2], ["2⁰ = 1", TC.konum, 3], ["*a* ≠ 0 için *a*⁰ = 1", TC.konum, 4]], eksi: [["Yarılamaya devam:", 0, 0], ["2⁻¹ = 1/2", TC.kuvvet, 1], ["2⁻³ = 1/2³ = 1/8", TC.kuvvet, 3], ["Negatif üs, sayıyı", TC.konum, 5], ["negatif yapmaz.", TC.konum, 5]] }[f], 372, 110);
}
