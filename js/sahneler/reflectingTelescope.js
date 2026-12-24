// `reflectingTelescope` (11. sınıf Optik, zenginleştirme; web'e özel, 2026-12-24): Newton tipi aynalı teleskopta ışığın yolu.
import { TC, saydam, evre, kalem } from "../anim/teknikCizim.js";
import { arka, etik } from "./_manyetikKuvvet.js";
import { isin, ayna, goz } from "./_optik.js";
import { altYazi } from "./_ozelIsinSahnesi.js";
export const fazlar = [{ name: "cukur", duration: 6 }, { name: "duzlem", duration: 5 }, { name: "mercek", duration: 6 }];
const X = 490, Y = 215, F = 300, K = 260;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, no = fazlar.findIndex((q) => q.name === f), p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const odakY = Y - (F - (X - K)), goY = odakY - 42;
  kalem(ctx, [[60, Y - 88], [K - 26, Y - 88]], TC.soluk, 2.4); kalem(ctx, [[K + 26, Y - 88], [X + 26, Y - 88], [X + 26, Y + 88], [60, Y + 88]], TC.soluk, 2.4);
  kalem(ctx, Array.from({ length: 25 }, (_, i) => { const v = -1 + i / 12; return [X - 13 * v * v, Y + 80 * v]; }), TC.cizgi, 4.2); etik(ctx, "çukur ayna", X - 40, Y + 108);
  if (no) { ayna(ctx, K - 25, Y - 25, K + 25, Y + 25, 1); etik(ctx, "düzlem ayna", K - 92, Y); }
  for (const o of [-62, -40, 40, 62]) {
    const u = (X - K - o) / (1 - o / F), hx = X - u, hy = Y + o - o * u / F, ust = K + (K - hx) / (odakY - hy) * (goY - odakY); // görüntü (K, odakY)
    const P = no === 0 ? [[20, Y + o], [X, Y + o], [X - F, Y]] : [[20, Y + o], [X, Y + o], [hx, hy], [K, odakY], [ust, goY], ...(no === 2 ? [[ust, 60]] : [])];
    isin(ctx, no === 1 ? P.slice(0, 4) : P, no === 0 ? e(0, 0.6) : no === 1 ? 0.62 + 0.38 * e(0, 0.5) : 0.75 + 0.25 * e(0, 0.5));
  }
  if (no === 2) { kalem(ctx, Array.from({ length: 33 }, (_, i) => { const a = i * Math.PI / 16; return [K + 24 * Math.cos(a), goY + 6 * Math.sin(a)]; }), TC.hiz, 2.4); etik(ctx, "göz merceği", K + 88, goY, { renk: TC.hiz }); goz(ctx, K, 42, 1, 1.2); }
  altYazi(ctx, e(0.5, 0.7), ["Çukur ayna uzaktan gelen ışığı odağında toplar.", "Küçük düzlem ayna ışığı yana, borunun dışına çevirir.", "Göz merceği görüntüyü büyütür."][no]);
}
