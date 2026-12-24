// `windUpChain` (10. sınıf Enerji Biçimleri; web'e özel, 2026-12-24): kurmalı araba; kimyasal → esneklik → kinetik → ısı; toplam çubuk sabit.
import { TC, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { yigin, EN, cember } from "./_enerjiMavi.js";
import { araba } from "./_yol.js";
export const fazlar = [{ name: "kur", duration: 6 }, { name: "git", duration: 6 }, { name: "dur", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, q = sinirla(p / 0.85), Y = 190; arka(ctx, w, h, kare, ortam); kalem(ctx, [[20, Y], [565, Y]], TC.cizgi, 2.6);
  const x = f === "kur" ? 110 : f === "git" ? 110 + 200 * q * q : 310 + 180 * (1 - (1 - q) ** 2), E = f === "kur" ? [100 - 100 * q, 100 * q, 0, 0] : f === "git" ? [0, 100 - 100 * q, 88 * q, 12 * q] : [0, 0, 88 * (1 - q) ** 2, 100 - 88 * (1 - q) ** 2];
  araba(ctx, x, Y, { s: 1.9, renk: TC.cizgi }); const tur = f === "kur" ? 2 + 4 * q : f === "git" ? 6 - 4 * q : 2, C = [x - 6, Y - 30]; kalem(ctx, Array.from({ length: 90 }, (_, i) => { const u = i / 89, a = u * tur * 2 * Math.PI, r = 3 + 11 * u; return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]; }), EN.esneklik, 2); if (f === "kur") { const a = q * 8 * Math.PI; kalem(ctx, [[C[0], C[1] - 30], [C[0], C[1] - 48]], TC.konum, 3); kalem(ctx, [[C[0] - 18 * Math.cos(a), C[1] - 54], [C[0] + 18 * Math.cos(a), C[1] - 54]], TC.konum, 5); yazi(ctx, "anahtar", C[0] + 30, C[1] - 58, { renk: TC.konum }); }
  if (f === "git" && q < 1) for (const k of [0, 12, 24]) kalem(ctx, [[x - 72, Y - 14 - k], [x - 96, Y - 14 - k]], TC.soluk, 1.8);
  yazi(ctx, { kur: "Yay kuruluyor", git: "Yay açılıyor, araba hızlanıyor", dur: "Sürtünme arabayı durduruyor" }[f], 292, 40, { hiza: "center", ag: 700 });
  yazi(ctx, "Toplam enerji her an aynı:", 60, 240, { ag: 700 }); yigin(ctx, 60, 258, 465, 36, 100, [[E[0], EN.kimyasal], [E[1], EN.esneklik], [E[2], EN.kinetik], [E[3], EN.isi]]); [["kimyasal", EN.kimyasal, 60], ["esneklik", EN.esneklik, 190], ["kinetik", EN.kinetik, 312], ["ısı ve ses", EN.isi, 424]].forEach(([m, r, X]) => yazi(ctx, m, X, 324, { renk: r, ag: 700 }));
}
