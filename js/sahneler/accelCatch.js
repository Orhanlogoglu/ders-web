// `accelCatch` (10. sınıf Sabit İvmeli Hareket, ek bilgi; web'e özel, 2026-12-24): sabit 12 m/s bisikletli–araç, durgundan 3 m/s² ile kalkan tramvay; 4 s'de fark en büyük, 8 s'de yetişir.
import { TC, saydam, evre, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { grafik, araba, tren, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "fark", duration: 7 }, { name: "yetis", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), i = f === "yetis", t = i ? 4 + 4 * sinirla(p / 0.75) : 4 * sinirla(p / 0.75), X = (m) => 96 + 4.2 * m, xa = 12 * t, xt = 1.5 * t * t; arka(ctx, w, h, kare, ortam);
  kalem(ctx, [[14, 58], [571, 58]], TC.cizgi, 2.2); araba(ctx, X(xa) - 26, 58, { renk: TC.hiz, s: 0.85 }); yol(ctx, 108, X, [0, 24, 48, 72, 96]); tren(ctx, X(xt), 108, 66, { renk: TC.konum, h: 24 });
  const V = grafik(ctx, { x: 54, y: 184, w: 140, h: 158 }, { x: [0, 8], y: [0, 26], xs: [2, 4, 6, 8], ys: [12, 24], yAd: "*v* (m/s)" }), K = grafik(ctx, { x: 252, y: 184, w: 140, h: 158 }, { x: [0, 8], y: [0, 104], xs: [2, 4, 6, 8], ys: [24, 48, 96], yAd: "*x* (m)" }), q = Math.max(t, 0.03);
  V.cizgi([[0, 12], [q, 12]], TC.hiz); V.cizgi([[0, 0], [q, 3 * t]], TC.konum); K.cizgi([[0, 0], [q, xa]], TC.hiz); K.egri((z) => 1.5 * z * z, 0, t, TC.konum); if (t >= 4) K.cizgi([[4, 24], [4, 48]], TC.ivme, 3); K.nokta(t, xa, TC.hiz); K.nokta(t, xt, TC.konum);
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 414, y, { renk, ag: 700, boyut: 18 })); s(1, "Otomobil: 12 m/s", 180, TC.hiz); s(1, "Tramvay: 3 m/s²", 206, TC.konum); s(1, `Fark: ${ond(xa - xt)} m`, 242, TC.ivme);
  if (!i) { s(e(0.76, 0.9), "4 s: hızlar eşit,", 282); s(e(0.76, 0.9), "fark en büyük", 306); } else { s(e(0.76, 0.9), "12·*t* = 1,5·*t*²", 282); s(e(0.82, 0.95), "8 s'de, 96 m'de", 306); }
}
