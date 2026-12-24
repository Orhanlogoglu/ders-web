// `galileoRamp` (9. sınıf Fizik Bilimine Yön Verenler: eğik düzlemde ölçüm; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "yuvarla", duration: 9 }, { name: "oran", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const O = f === "oran", t = O ? 4 : 4 * sinirla(p / 0.85), A0 = [40, 90], B0 = [540, 250], P = (s) => [A0[0] + (B0[0] - A0[0]) * s / 16.6, A0[1] + (B0[1] - A0[1]) * s / 16.6]; dolu(ctx, [A0, B0, [40, 250]], TC.hiz, 0.08); kalem(ctx, [A0, B0, [40, 250], A0], TC.cizgi, 3); for (let i = 0; i <= 4; i++) { const [x, y] = P(i * i); saydam(ctx, t >= i - 1e-6 ? 1 : 0.15, () => { kalem(ctx, [[x + 4, y - 12], [x - 4, y + 10]], TC.konum, 3); disk(ctx, x + 4, y - 13, 9, alfaRenk(TC.konum, 0.4)); }); m(ctx, t >= i - 1e-6 ? 1 : 0, `${i}`, x - 2, y + 26, TC.soluk, "center", 15); } const [x, y] = P(t * t); disk(ctx, x + 4, y - 13, 10, TC.konum); if (O) for (let i = 1; i <= 4; i++) { const [a, c] = P((i - 1) ** 2), [d, g] = P(i * i), z = e(0.12 * i, 0.12 * i + 0.1); saydam(ctx, z, () => kalem(ctx, [[a + 10, c - 38], [d + 10, g - 38]], RENKLER[i], 4)); m(ctx, z, `${2 * i - 1}`, (a + d) / 2 + 18, (c + g) / 2 - 58, RENKLER[i], "center", 22); } m(ctx, 1, O ? "Eşit sürelerde alınan yollar: 1 : 3 : 5 : 7" : "Top yuvarlandıkça hızlanır; eşit aralıklarla işaretlenir", 292, 300, TC.konum, "center"); m(ctx, e(0.6, 0.75), O ? "Galileo doğadaki bu düzeni ölçerek buldu" : "Sayılar: geçen eşit süreler", 292, 336, TC.cizgi, "center");
}
