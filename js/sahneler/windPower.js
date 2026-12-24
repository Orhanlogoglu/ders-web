// `windPower` (10. sınıf Enerji Kaynakları, ek bilgi; web'e özel, 2026-12-24): rüzgâr gücü hızın küpüyle artar; türbin eğrisi (6 m/s: 200 kW, 12 m/s: 1600 kW).
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember, insan, canak, canakCiz, kizak, yigin, EN } from "./_enerjiMavi.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "kup", duration: 8 }, { name: "egri", duration: 9 }];
const P = (v) => (v < 3 ? 0 : v < 12 ? 200 * (v / 6) ** 3 : v <= 25 ? 1600 : 0);
const turbin = (ctx, x, y, r, a, renk) => { kalem(ctx, [[x, y], [x, y + r * 2]], TC.cizgi, 3.6); for (let i = 0; i < 3; i++) { const c = a + i * 2 * Math.PI / 3; kalem(ctx, [[x, y], [x + r * Math.cos(c), y + r * Math.sin(c)]], renk, 4); } disk(ctx, x, y, 5, renk); };
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kup") { [[6, 110, TC.hiz, 200], [12, 300, TC.konum, 1600]].forEach(([v, x, r, Q], i) => { turbin(ctx, x, 150, 62, p * v * 1.6, r); for (let k = 0; k < 3; k++) { const q = ((p * v * 0.5 + 0.33 * k) % 1) * 30; ok(ctx, x - 98 + q, 112 + 34 * k, x - 98 + q + 3 * v, 112 + 34 * k, r, 2.4); } yazi(ctx, `${v} m/s`, x, 56, { hiza: "center", renk: r, ag: 700 }); yazi(ctx, `${Q} kW`, x, 300, { hiza: "center", renk: r, ag: 700 }); }); cubuklar(ctx, { x: 430, y: 290, w: 44, ara: 24, h: 200, cok: 1600, birim: "" }, [["6 m/s", 200 * e(0.1, 0.4), TC.hiz], ["12 m/s", 1600 * e(0.1, 0.5), TC.konum]]); saydam(ctx, e(0.6, 0.75), () => yazi(ctx, "Rüzgâr 2 katı hızlı: güç 2·2·2 = 8 katı", 292, 354, { hiza: "center", ag: 700, renk: TC.konum })); return; }
  const v = 28 * sinirla(p / 0.85), A = grafik(ctx, { x: 80, y: 60, w: 280, h: 260 }, { x: [0, 28], y: [0, 1800], xs: [3, 6, 12, 25], ys: [200, 800, 1600], yAd: "*P* (kW)", xAd: "*v* (m/s)", renk: TC.konum }); if (v > 25) { A.egri(P, 0, 25, TC.konum); A.cizgi([[25, 1600], [25, 0], [v, 0]], TC.konum); } else A.egri(P, 0, v, TC.konum); A.nokta(v, P(v), TC.konum); const s = (g, m, y, r = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 386, y, { renk: r, ag: 700 })); turbin(ctx, 470, 80, 40, v < 3 || v > 25 ? 0.5 : p * 40, TC.cizgi); s(1, `Rüzgâr: ${ond(v)} m/s`, 190, TC.hiz); s(v >= 3 ? 1 : 0, "3 m/s: başlar", 226); s(v >= 12 ? 1 : 0, "12 m/s: tam güç", 256, TC.konum); s(v > 25 ? 1 : 0, "25 m/s: korunmak", 286, TC.ivme); s(v > 25 ? 1 : 0, "için durdurulur", 312, TC.ivme);
}
