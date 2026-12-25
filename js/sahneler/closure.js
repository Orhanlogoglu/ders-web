// `closure` (Matematik, 9. sınıf Sayılar: kapalılık özelliği; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "dogal", duration: 7 }, { name: "tam", duration: 7 }, { name: "rasyonel", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const V = { dogal: ["ℕ", TC.konum, "3", "5", "3 − 5", "−2"], tam: ["ℤ", TC.hiz, "2", "3", "2 ÷ 3", "2/3"], rasyonel: ["ℚ", TC.ivme, "2", "3", "2 ÷ 3", "2/3"] }[f], ic = f === "rasyonel", k = e(0.15, 0.4), z = e(0.45, 0.7);
  bolge(ctx, V[1], 0.14, () => ctx.ellipse(135, 215, 95, 95, 0, 0, 7)); kalem(ctx, Array.from({ length: 61 }, (_, i) => [135 + 95 * Math.cos((PI2 * i) / 60), 215 + 95 * Math.sin((PI2 * i) / 60)]), V[1], 3.2); yz(ctx, 1, V[0], 50, 122, V[1], 28);
  yz(ctx, 1 - k, V[2], 95, 195, TC.cizgi, 28); yz(ctx, 1 - k, V[3], 165, 195, TC.cizgi, 28); yz(ctx, k * (1 - z), V[4], 135, 215, TC.cizgi, 26); const X = 135 + (ic ? 0 : 138) * z; yz(ctx, z, V[5], X, 215, ic ? YESIL : TC.kuvvet, 28); if (z > 0.1 && !ic) kalem(ctx, [[160, 180], [210, 165], [256, 185]], TC.kuvvet, 2.6, { oran: z, kesik: [6, 5] });
  m(ctx, e(0.7, 0.8), ic ? "küme içinde kaldı" : "küme dışına çıktı", ic ? 135 : 170, 340, ic ? YESIL : TC.kuvvet, "center", 17);
  satir(ctx, e, { dogal: [["Toplama ve çarpma:", 0, 0], ["sonuç yine doğal sayı.", YESIL, 0], ["Çıkarma: 3 − 5 = −2", TC.kuvvet, 4], ["ℕ, çıkarmaya göre", TC.konum, 5], ["kapalı değildir.", TC.konum, 5]], tam: [["Toplama, çıkarma ve", 0, 0], ["çarpma:", 0, 0], ["sonuç yine tam sayı.", YESIL, 0], ["Bölme: 2 ÷ 3 = 2/3", TC.kuvvet, 4], ["ℤ, bölmeye göre", TC.konum, 5], ["kapalı değildir.", TC.konum, 5]], rasyonel: [["Dört işlemin sonucu da", 0, 0], ["rasyoneldir.", YESIL, 0], ["Yalnızca 0'a bölme", TC.kuvvet, 5], ["tanımsızdır.", TC.kuvvet, 5]] }[f], 345, 130);
}
