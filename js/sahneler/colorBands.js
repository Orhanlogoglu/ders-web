// `colorBands` (10. sınıf Dirençlerin Bağlanması: direnç renk kodları (zenginleştirme); web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "tablo", duration: 6 }, { name: "oku", duration: 8 }, { name: "ikinci", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = [["siyah", "#111820", 0], ["kahverengi", "#8a4b24", 1], ["kırmızı", "#e0453a", 2], ["turuncu", "#f08a2c", 3], ["sarı", "#f3d33b", 4], ["yeşil", "#3fae5a", 5], ["mavi", "#3d7bf0", 6], ["mor", "#9a5fd0", 7], ["gri", "#9aa3ad", 8], ["beyaz", "#f4f4f0", 9]];
  R.forEach(([ad, c, n], i) => { const y = 42 + 33 * i; ctx.fillStyle = c; ctx.fillRect(28, y - 11, 34, 22); kalem(ctx, [[28, y - 11], [62, y - 11], [62, y + 11], [28, y + 11], [28, y - 11]], TC.cizgi, 1.4); saydam(ctx, f === "tablo" ? e(0.05 + 0.05 * i, 0.15 + 0.05 * i) : 1, () => { yazi(ctx, `${n}`, 78, y, { ag: 700, renk: TC.konum }); yazi(ctx, ad, 98, y, { ag: 600 }); }); });
  const B = f === "ikinci" ? [4, 7, 1] : [1, 0, 2], x = [300, 340, 380, 460]; hat(ctx, [215, 110], [262, 110]); hat(ctx, [508, 110], [562, 110]); kutucuk(ctx, 262, 78, 246, 64, "#e9d3a4", 0.55); [...B.map((n) => R[n][1]), "#d8a83a"].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x[i] - 9, 79, 18, 62); });
  if (f === "tablo") { m(ctx, e(0.6, 0.75), "Her renk bir rakamdır.", 262, 200); m(ctx, e(0.72, 0.87), "İlk iki bant: rakamlar", 262, 240, TC.konum); m(ctx, e(0.78, 0.92), "Üçüncü bant: kaç sıfır", 262, 272, TC.konum); m(ctx, e(0.84, 0.98), "Dördüncü bant: hata payı", 262, 304, TC.konum); return; }
  const T = f === "oku" ? ["1", "0", "00", "±%5"] : ["4", "7", "0", "±%5"]; x.forEach((a, i) => m(ctx, e(0.1 + 0.14 * i, 0.22 + 0.14 * i), T[i], a, 164, i === 3 ? TC.ivme : TC.konum, "center", i === 3 ? 18 : 22));
  (f === "oku" ? ["kahverengi, siyah, kırmızı", "10 ve iki sıfır:", "1000 Ω = 1 kΩ"] : ["sarı, mor, kahverengi", "47 ve bir sıfır:", "470 Ω"]).forEach((t, i) => m(ctx, e(0.5 + 0.1 * i, 0.62 + 0.1 * i), t, 385, 214 + 34 * i, i === 2 ? DR.direnc : TC.cizgi, "center", i === 2 ? 22 : 18)); m(ctx, e(0.82, 0.95), "Altın bant: ±%5 hata payı", 385, 330, TC.ivme, "center");
}
