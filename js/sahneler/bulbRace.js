// `bulbRace` (10. sınıf Enerji Kaynakları; web'e özel, 2026-12-24): aynı ışık: akkor 60 W, CFL 15 W, LED 10 W; 60 dk'da 216, 54, 36 kJ.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember, insan, canak, canakCiz, kizak, yigin, EN } from "./_enerjiMavi.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "sure", duration: 9 }, { name: "fark", duration: 6 }];
const L = [["akkor", 60, TC.ivme], ["tasarruflu", 15, TC.hiz], ["LED", 10, TC.konum]];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = f === "sure" ? 60 * sinirla(p / 0.85) : 60; arka(ctx, w, h, kare, ortam);
  L.forEach(([ad, P, r], i) => { const x = 70 + 112 * i, Y = 84; cember(ctx, x, Y, 24, r, 2.8); kalem(ctx, [[x - 9, Y + 24], [x - 9, Y + 38], [x + 9, Y + 38], [x + 9, Y + 24]], r, 2.4); for (let k = 0; k < 7; k++) { const c = Math.PI + k * Math.PI / 6; kalem(ctx, [[x + 31 * Math.cos(c), Y + 31 * Math.sin(c)], [x + 41 * Math.cos(c), Y + 41 * Math.sin(c)]], TC.konum, 2); } yazi(ctx, ad, x, 144, { hiza: "center", renk: r, ag: 700 }); yazi(ctx, `${P} W`, x, 168, { hiza: "center", renk: r, ag: 700 }); });
  const A = grafik(ctx, { x: 66, y: 218, w: 280, h: 126 }, { x: [0, 60], y: [0, 240], xs: [20, 40, 60], ys: [36, 216], yAd: "*W* (kJ)", xAd: "" }); yazi(ctx, "*t* (dk)", 206, 378, { hiza: "center", boyut: 16, renk: TC.soluk }); for (const [, P, r] of L) { A.cizgi([[0, 0], [t || 0.1, 0.06 * P * t]], r); A.nokta(t, 0.06 * P * t, r); }
  const s = (g, m, yy, r = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 386, yy, { renk: r, ag: 700 })); s(1, "Aynı parlaklık,", 66); s(1, `${ond(t)} dk sonunda:`, 94); L.forEach(([ad, P, r], i) => s(1, `${ad}: ${ond(0.06 * P * t)} kJ`, 136 + 28 * i, r)); if (f === "fark") { s(e(0.05, 0.2), "Güç farkı: 50 W", 246); s(e(0.3, 0.45), "50 · 3600 s", 282, TC.konum); s(e(0.3, 0.45), "= 180 kJ tasarruf", 310, TC.konum); s(e(0.6, 0.75), "ampul başına", 340); }
}
