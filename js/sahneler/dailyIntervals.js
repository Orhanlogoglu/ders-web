// `dailyIntervals` (Matematik, 9. sınıf Sayılar: günlük hayatta aralıklar; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "dolap", duration: 7 }, { name: "hiz", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dolap", X = dogru(ctx, 70, 515, 300, D ? -4 : 0, D ? 14 : 140, { adim: D ? 2 : 20 });
  if (D) { const T = 5 + 6 * Math.sin(PI2 * p * 1.2), iyi = T >= 2 && T <= 8; kutucuk(ctx, 70, 90, 110, 160, TC.hiz, 0.14, 3); kalem(ctx, [[70, 140], [180, 140]], TC.hiz, 2.4); kalem(ctx, [[166, 100], [166, 128]], TC.cizgi, 3); for (let i = 0; i < 3; i++) kutucuk(ctx, 86 + 26 * i, 190, 14, 34, YESIL, 0.4, 2); m(ctx, 1, "aşı dolabı", 125, 76, TC.soluk, "center"); disk(ctx, X(T), 300, 9, iyi ? YESIL : TC.kuvvet); m(ctx, 1, Math.round(T) + " °C" .replace("-", "−"), 125, 160, iyi ? YESIL : TC.kuvvet, "center", 22); aralik(ctx, X, 274, 2, 8, true, true, YESIL, 1); }
  else { const V = 75 + 55 * Math.sin(PI2 * p * 1.1), iyi = V >= 40 && V <= 110; daire(ctx, 90, 165, 34, TC.kuvvet, 5); yz(ctx, 1, "110", 90, 166, TC.cizgi, 24); daire(ctx, 180, 165, 34, TC.hiz, 5); yz(ctx, 1, "40", 180, 166, TC.cizgi, 24); m(ctx, 1, "en çok", 90, 116, TC.soluk, "center", 16); m(ctx, 1, "en az", 180, 116, TC.soluk, "center", 16); disk(ctx, X(V), 300, 9, iyi ? YESIL : TC.kuvvet); m(ctx, 1, Math.round(V) + " km/h", 135, 232, iyi ? YESIL : TC.kuvvet, "center", 22); aralik(ctx, X, 274, 40, 110, true, true, YESIL, 1); }
  satir(ctx, e, D ? [["Aşı 2 °C ile 8 °C arasında", 0, 0], ["saklanır; uçlar da uygundur.", 0, 0], ["2 ≤ *T* ≤ 8", TC.konum, 2], ["*T* ∈ [2, 8]", TC.konum, 3]] : [["Yoldaki iki levha birlikte", 0, 0], ["bir aralık tanımlar.", 0, 0], ["40 ≤ *v* ≤ 110", TC.konum, 2], ["*v* ∈ [40, 110]", TC.konum, 3]], 262, 110);
  m(ctx, e(0.6, 0.7), D ? "Ortası 5, yarı genişliği 3: |*T* − 5| ≤ 3" : "Ortası 75, yarı genişliği 35: |*v* − 75| ≤ 35", 292, 362, TC.konum, "center", 20);
}
