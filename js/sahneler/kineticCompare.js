// `kineticCompare` (10. sınıf Mekanik Enerji; web'e özel, 2026-12-24): kütle 2 katı → Eₖ 2 katı; hız 2 katı → Eₖ 4 katı; Eₖ–v grafiği (1000 kg).
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember, insan, canak, canakCiz, kizak, yigin, EN } from "./_enerjiMavi.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "kutle", duration: 6 }, { name: "hiz", duration: 6 }, { name: "grafik", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "grafik") { const v = 30 * sinirla(p / 0.8), A = grafik(ctx, { x: 74, y: 60, w: 270, h: 270 }, { x: [0, 30], y: [0, 480], xs: [10, 20, 30], ys: [50, 200, 450], yAd: "*E*ₖ (kJ)", xAd: "*v* (m/s)", renk: EN.kinetik }); A.egri((z) => z * z / 2, 0, v, EN.kinetik); A.nokta(v, v * v / 2, EN.kinetik); for (const k of [10, 20, 30]) if (v >= k) A.cizgi([[k, 0], [k, k * k / 2]], TC.soluk, 1.6, { kesik: [5, 5] }); const s = (g, m, y, r = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 372, y, { renk: r, ag: 700 })); s(1, "1000 kg'lık araba", 90); s(1, `*v* = ${ond(v)} m/s`, 134, EN.kinetik); s(1, `*E*ₖ = ${ond(v * v / 2)} kJ`, 164, EN.kinetik); s(e(0.82, 0.92), "10 → 30 m/s:", 220); s(e(0.82, 0.92), "hız 3 katı,", 248); s(e(0.88, 0.98), "enerji 9 katı", 276, TC.konum); return; }
  const L = f === "kutle" ? [[1, 10, "1000 kg, 10 m/s", 50], [2, 10, "2000 kg, 10 m/s", 100]] : [[1, 10, "1000 kg, 10 m/s", 50], [1, 20, "1000 kg, 20 m/s", 200]], q = 5 * p;
  L.forEach(([m, v, ad, E], i) => { const Y = 130 + 130 * i, x = 60 + ((v * q * 3.4) % 330); kalem(ctx, [[16, Y], [400, Y]], TC.cizgi, 2.4); ctx.save(); ctx.beginPath(); ctx.rect(16, Y - 90, 384, 92); ctx.clip(); araba(ctx, x, Y, { s: m === 2 ? 1.5 : 1.1, renk: i ? TC.konum : TC.cizgi }); ok(ctx, x + 50, Y - 20, x + 50 + 2.6 * v, Y - 20, TC.hiz, 3); ctx.restore(); yazi(ctx, ad, 24, Y - 74, { ag: 700, renk: i ? TC.konum : TC.cizgi }); });
  const g = e(0.1, 0.5); cubuklar(ctx, { x: 440, y: 290, w: 42, ara: 26, h: 200, cok: 200, birim: " kJ" }, L.map(([, , , E], i) => [`${i + 1}. araba`, E * g, i ? TC.konum : TC.cizgi])); saydam(ctx, e(0.6, 0.75), () => yazi(ctx, f === "kutle" ? "Kütle 2 katı: kinetik enerji 2 katı" : "Hız 2 katı: kinetik enerji 4 katı", 292, 350, { hiza: "center", ag: 700, renk: EN.kinetik }));
}
