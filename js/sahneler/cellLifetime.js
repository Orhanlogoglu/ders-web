// `cellLifetime` (10. sınıf Üreteçlerin Bağlanması: özdeş pillerin kalan enerjisi ve tükenme süresi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "iki", duration: 6 }, { name: "dort", duration: 6 }, { name: "sekiz", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const [t0, t1] = { iki: [0, 2], dort: [2, 4], sekiz: [4, 8] }[f], t = t0 + (t1 - t0) * e(0.08, 0.72), T = [["seri", 2, TC.kuvvet, 1], ["tek", 4, TC.konum, 0.5], ["paralel", 8, TC.hiz, 0.5]];
  T.forEach(([ad, s, c, par], i) => { const y = 82 + 100 * i, k = Math.max(1 - t / s, 0), pl = ad === "tek" ? 1 : 2; for (let j = 0; j < pl; j++) { const yy = y - (pl === 2 ? 17 : 8) + 20 * j; kutucuk(ctx, 26, yy, 80, 15, TC.cizgi, 0.05, 1.8); if (k > 0) kutucuk(ctx, 26, yy, 80 * k, 15, c, 0.55, 1); kutucuk(ctx, 106, yy + 4, 5, 7, TC.cizgi, 0.4, 1.4); } lamba(ctx, 160, y, k > 0 ? par : 0); yazi(ctx, ad === "tek" ? "tek pil" : `iki pil ${ad}`, 26, y - 38, { renk: c, ag: 700 }); yazi(ctx, `%${Math.round(100 * k)}`, 196, y, { renk: c, ag: 700 }); });
  const A = grafik(ctx, { x: 300, y: 76, w: 250, h: 210 }, { x: [0, 8], y: [0, 100], xs: [2, 4, 6, 8], ys: [50, 100], yAd: "kalan (%)", xAd: "*t* (sa)" }); T.forEach(([, s, c]) => { const u = Math.min(t, s); A.cizgi([[0, 100], [u, 100 * (1 - u / s)]], c, 3.4); A.nokta(u, 100 * (1 - u / s), c); });
  m(ctx, e(0.74, 0.88), { iki: "Seri piller 2 kat akım verdi, 2 saatte bitti", dort: "Tek pil 4 saatte bitti; paralel piller yarı dolu", sekiz: "Akımı paylaşan paralel piller 8 saat dayandı" }[f], 292, 358, { iki: TC.kuvvet, dort: TC.konum, sekiz: TC.hiz }[f], "center");
}
