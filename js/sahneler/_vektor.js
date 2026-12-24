// Kareli düzlem ve vektör okları (9. sınıf Vektörler; web'e özel, 2026-12-24). K = { x, y, b }: sıfır noktasının pikseli ve kare boyu.
import { TC, kalem, ok, alfaRenk, etiket } from "../anim/teknikCizim.js";
export const P = (K, [a, b]) => [K.x + K.b * a, K.y - K.b * b];
/** Kareler: a0…a1 yatay, b0…b1 düşey. */
export function kafes(ctx, K, a0, a1, b0, b1) { for (let a = a0; a <= a1; a++) kalem(ctx, [P(K, [a, b0]), P(K, [a, b1])], alfaRenk(TC.soluk, 0.4), 1.1); for (let b = b0; b <= b1; b++) kalem(ctx, [P(K, [a0, b]), P(K, [a1, b])], alfaRenk(TC.soluk, 0.4), 1.1); }
/** s'den başlayan d vektörü; q: çizilen oran; ad okun yanına yazılır (yan: 1 sol, −1 sağ). */
export function vek(ctx, K, s, d, renk, ad = "", { q = 1, kal = 4.4, yan = 1 } = {}) { const A = P(K, s), B = P(K, [s[0] + d[0] * q, s[1] + d[1] * q]), L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 3) return; ok(ctx, ...A, ...B, renk, kal); if (ad && q > 0.6) { const n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L]; etiket(ctx, ad, (A[0] + B[0]) / 2 + 20 * yan * n[0], (A[1] + B[1]) / 2 + 20 * yan * n[1], renk); } }
