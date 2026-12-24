// `mirageRay` (11. sınıf Optik; web'e özel, 2026-12-24): sıcak yerin üstünde ışığın kıvrılması ve serap (ölçeksiz çizim).
import { TC, saydam, evre, kalem, yerCizgisi } from "../anim/teknikCizim.js";
import { arka, etik } from "./_manyetikKuvvet.js";
import { goz, isin } from "./_optik.js";
import { ortamAlani } from "./_kirilma.js";
import { altYazi } from "./_ozelIsinSahnesi.js";
export const fazlar = [{ name: "katman", duration: 5 }, { name: "isin", duration: 7 }, { name: "goruntu", duration: 6 }];
const A = [92, 176], C = [290, 336], G = [500, 220], Y = 285, B = (t) => [0, 1].map((k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * C[k] + t * t * G[k]);
function agac(ctx, x, y, s, renk) { kalem(ctx, [[x, y], [x, y - s * 62]], renk, 4); kalem(ctx, Array.from({ length: 25 }, (_, i) => [x + 24 * Math.cos(i * Math.PI / 12), y - s * 84 + 26 * Math.sin(i * Math.PI / 12)]), renk, 2.4); }
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  [0, 1, 2, 3].forEach((i) => ortamAlani(ctx, 14, Y - 76 + 19 * i, 557, 19, TC.ivme, (f === "katman" ? e(0.1 + 0.12 * i, 0.25 + 0.12 * i) : 1) * (0.07 + 0.09 * i))); yerCizgisi(ctx, 14, 571, Y); agac(ctx, 92, Y, 1, TC.cizgi); goz(ctx, 520, 212, -1, 1.2);
  if (f === "katman") { saydam(ctx, e(0.5, 0.65), () => { etik(ctx, "sıcak hava: *n* daha küçük", 300, Y - 14, { renk: TC.ivme }); etik(ctx, "serin hava: *n* daha büyük", 300, 130); }); altYazi(ctx, e(0.6, 0.75), "Yere yakın hava çok sıcaktır, ışığı daha az kırar."); }
  else { const nk = Array.from({ length: 41 }, (_, i) => B(i / 40)), g = f === "isin" ? e(0, 0.6) : 1; kalem(ctx, nk, TC.konum, 2.8, { oran: g }); if (g > 0.95) { isin(ctx, [B(0.12), B(0.28)]); isin(ctx, [B(0.75), B(0.9)]); } }
  if (f === "isin") altYazi(ctx, e(0.6, 0.75), "Işın katmanlarda döner, yere değmeden yükselir.");
  if (f === "goruntu") { const u = (326 - G[1]) / (C[1] - G[1]), K = [G[0] + u * (C[0] - G[0]), 326]; kalem(ctx, [G, K], TC.hiz, 1.9, { kesik: [7, 6], oran: e(0, 0.35) }); saydam(ctx, 0.8 * e(0.35, 0.5), () => { kalem(ctx, [[K[0], Y + 4], [K[0], Y + 26]], TC.hiz, 3); kalem(ctx, Array.from({ length: 25 }, (_, i) => [K[0] + 22 * Math.cos(i * Math.PI / 12), Y + 40 + 13 * Math.sin(i * Math.PI / 12)]), TC.hiz, 2.2); }); etik(ctx, "ters görüntü", K[0] + 92, Y + 34, { renk: TC.hiz, a: e(0.4, 0.55) }); altYazi(ctx, e(0.55, 0.7), "Göz ışını düz uzatır: yerde su varmış gibi görünür.", TC.hiz); }
}
