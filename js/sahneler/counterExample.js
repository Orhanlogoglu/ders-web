// `counterExample` (Matematik, 9. sınıf Sayılar: karşıt örnekle çürütme; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "iddia", duration: 5 }, { name: "ornek", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  kutucuk(ctx, 22, 90, 541, 64, f === "ornek" && p > 0.6 ? TC.kuvvet : TC.hiz, 0.15, 3); m(ctx, 1, "İddia: İki irrasyonel sayının çarpımı irrasyoneldir.", 292, 122, TC.cizgi, "center", 20);
  if (f === "iddia") { m(ctx, e(0.15, 0.3), "√2 · √3 = √6 → irrasyonel", 292, 205, YESIL, "center", 23); m(ctx, e(0.35, 0.5), "√2 · √5 = √10 → irrasyonel", 292, 248, YESIL, "center", 23); m(ctx, e(0.6, 0.75), "İki örnek tuttu. Kanıtlamış olduk mu? Hayır!", 292, 315, TC.konum, "center", 21); }
  else { yz(ctx, e(0.05, 0.2), "√2 · √8 = √16 = 4", 292, 212, TC.konum, 32); m(ctx, e(0.3, 0.42), "4 rasyoneldir.", 292, 256, TC.konum, "center", 22); kalem(ctx, [[60, 146], [525, 98]], TC.kuvvet, 4, { oran: e(0.45, 0.6) }); m(ctx, e(0.62, 0.74), "Tek bir karşıt örnek iddiayı çürütür.", 292, 312, TC.kuvvet, "center", 22); m(ctx, e(0.78, 0.9), "Doğru bir “her” iddiası ise ispat ister.", 292, 348, TC.soluk, "center", 20); }
}
