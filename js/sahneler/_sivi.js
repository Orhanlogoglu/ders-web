// Akışkanlar ortak çizimleri: kap, dinamometre, tanecik, akış çizgisi (9. sınıf; web'e özel, 2026-12-24).
import { TC, kalem, ok, disk, alfaRenk } from "../anim/teknikCizim.js";
import { dolu, kutucuk } from "./_enerjiMavi.js";
export const SU = TC.hiz, YAG = TC.konum, TUZ = "#7BE495";
/** Üstü açık kap: x sol, y taban, sev sıvı yüksekliği. */
export function kap(ctx, x, y, w, h, sev, { renk = SU, a = 0.32, kal = 3 } = {}) {
  if (sev > 0) { dolu(ctx, [[x, y], [x + w, y], [x + w, y - sev], [x, y - sev]], renk, a); kalem(ctx, [[x, y - sev], [x + w, y - sev]], renk, 2.4); }
  kalem(ctx, [[x, y - h], [x, y], [x + w, y], [x + w, y - h]], TC.cizgi, kal);
}
/** Asılı dinamometre: (x, y) üst uç; F okunan değer. Kancanın y değerini döndürür. */
export function dinamo(ctx, x, y, F, { max = 5, boy = 84, renk = TC.konum } = {}) {
  const u = 12 + (boy - 24) * Math.min(F / max, 1), k = y + boy + 10 + 22 * Math.min(F / max, 1);
  kutucuk(ctx, x - 13, y, 26, boy, TC.cizgi, 0.1, 2.4);
  for (let i = 0; i <= 5; i++) kalem(ctx, [[x + 3, y + 12 + (boy - 24) * i / 5], [x + 11, y + 12 + (boy - 24) * i / 5]], TC.soluk, 1.6);
  kalem(ctx, [[x - 11, y + u], [x + 11, y + u]], renk, 4); kalem(ctx, [[x, y + boy], [x, k]], TC.cizgi, 2.4); return k;
}
/** Kutu içinde dağınık tanecikler; yog(y) 0–1 arası olasılık. */
export function tanecik(ctx, x, y, w, h, n, t = 0, renk = TC.soluk, yog = null, r = 3) {
  for (let i = 0; i < n; i++) { const a = (i * 0.618034) % 1, b = (i * 0.754877 + 0.13) % 1; if (yog && (i * 0.35417) % 1 > yog(b)) continue; disk(ctx, x + w * a + 4 * Math.sin(3 * t + i), y + h * b + 4 * Math.cos(2.6 * t + 2 * i), r, renk); }
}
/** y = F(x) çizgisi boyunca akan kesik parçalar; hiz(x) yerel sürat. */
export function akis(ctx, F, x0, x1, t, { renk = SU, ara = 46, boy = 20, hiz = 60, kal = 2.6 } = {}) {
  const nk = []; for (let x = x0; x <= x1; x += 6) nk.push([x, F(x)]); kalem(ctx, nk, alfaRenk(renk, 0.28), 1.6);
  for (let x = x0 + ((t * hiz) % ara) - ara; x < x1; x += ara) { const a = Math.max(x, x0), b = Math.min(x + boy, x1); if (b - a > 4) kalem(ctx, [[a, F(a)], [(a + b) / 2, F((a + b) / 2)], [b, F(b)]], renk, kal); }
}
/** Yüzeye dik basınç oku: (x, y) uç nokta, (a, b) birim yön. */
export const bas = (ctx, x, y, a, b, L, renk = TC.kuvvet, kal = 3.4) => { if (L > 5) ok(ctx, x - a * L, y - b * L, x, y, renk, kal); };
