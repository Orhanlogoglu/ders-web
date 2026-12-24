// `stoppingDistance` (10. sınıf Sabit İvmeli Hareket, ek bilgi; web'e özel, 2026-12-24): tepki yolu + fren yolu; hız 2 katı → fren yolu 4 katı; ıslak yol.
import { TC, saydam, evre, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "tepki", duration: 8 }, { name: "ikikat", duration: 9 }, { name: "islak", duration: 10 }];
const DR = [[10, 5, "10 m/s, kuru yol"], [20, 5, "20 m/s, kuru yol"], [20, 2.5, "20 m/s, ıslak yol"]];
export const durma = (v, a, tr = 1) => ({ tepki: v * tr, fren: v * v / 2 / a, sure: tr + v / a });
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, i0 = fazlar.findIndex((q) => q.name === f), X = (m) => 60 + 4.75 * m, e = (q, r) => evre(p, q, r); arka(ctx, w, h, kare, ortam); yazi(ctx, "sarı: tepki yolu (1 s)", 24, 26, { renk: TC.konum, ag: 700 }); yazi(ctx, "turuncu: fren yolu", 300, 26, { renk: TC.ivme, ag: 700 });
  DR.forEach(([v, a, ad], i) => { if (i > i0) return; const Y = 116 + 104 * i, D = durma(v, a), t = i < i0 ? D.sure : D.sure * sinirla(p / 0.7), x = t < 1 ? v * t : D.tepki + v * (t - 1) - a * (t - 1) ** 2 / 2, yy = Math.min(x, D.tepki); yazi(ctx, ad, 24, Y - 52, { ag: 700 }); if (i === i0) yol(ctx, Y, X, [0, 20, 40, 60, 80, 100]); else kalem(ctx, [[14, Y], [571, Y]], TC.cizgi, 2.2); kalem(ctx, [[X(0), Y - 1], [X(yy), Y - 1]], TC.konum, 6); if (x > D.tepki) kalem(ctx, [[X(D.tepki), Y - 1], [X(x), Y - 1]], TC.ivme, 6); araba(ctx, X(x), Y - 3, { s: 0.75 });
    saydam(ctx, i < i0 ? 1 : e(0.72, 0.84), () => yazi(ctx, `${ond(D.tepki)} + ${ond(D.fren)} = ${ond(D.tepki + D.fren)} m`, 561, Y - 52, { hiza: "right", ag: 700, renk: TC.hiz })); });
  saydam(ctx, e(0.84, 0.96), () => yazi(ctx, i0 === 0 ? "Fren yolu = *v*² / (2·*a*) = 100 / 10 = 10 m" : i0 === 1 ? "Hız 2 katına çıktı, fren yolu 4 katına" : "İvme yarıya indi, fren yolu 2 katına çıktı", 292, 374, { hiza: "center", ag: 700, renk: TC.ivme }));
}
