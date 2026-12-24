// İtme, momentum ve çarpışma sahnelerinin ortak çizimleri (12. sınıf Maarif; web'e özel, 2026-12-24).
import { TC, kalem, ok, alfaRenk, disk } from "../anim/teknikCizim.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { yazi } from "./_manyetikKuvvet.js";
import { kure, daire } from "./_gok.js";
/** Hava rayı arabası: taban ortası (x, y). */
export function arabacik(ctx, x, y, renk, ad = "", w = 56) { kutucuk(ctx, x - w / 2, y - 38, w, 28, renk, 0.4, 2.6); for (const q of [-1, 1]) kure(ctx, x + q * w * 0.28, y - 6, 6, TC.cizgi, 0.3, 2); if (ad) yazi(ctx, ad, x, y - 24, { hiza: "center", boyut: 16, ag: 700 }); }
export const top = (ctx, x, y, r, renk = TC.konum, ad = "") => { kure(ctx, x, y, r, renk, 0.55); if (ad) yazi(ctx, ad, x, y, { hiza: "center", boyut: 15, ag: 700 }); };
/** Yatay hız/momentum oku; değer yazısı üstünde. */
export function vOk(ctx, x, y, L, renk, metin) { if (Math.abs(L) > 3) ok(ctx, x, y, x + L, y, renk, 4.5); if (metin) yazi(ctx, metin, x + L / 2, y - 17, { hiza: "center", boyut: 17, renk, ag: 700 }); }
export function roket(ctx, x, y, s = 1, alev = 0) { const P = (a, b) => [x + a * s, y + b * s], G = [P(0, -56), P(13, -30), P(13, 14), P(-13, 14), P(-13, -30)]; for (const q of [-1, 1]) { const K = [P(q * 13, -4), P(q * 27, 20), P(q * 13, 14)]; dolu(ctx, K, TC.kuvvet, 0.5); kalem(ctx, [...K, K[0]], TC.kuvvet, 2.2); } dolu(ctx, G, TC.cizgi, 0.3); kalem(ctx, [...G, G[0]], TC.cizgi, 2.8); daire(ctx, ...P(0, -22), 5 * s, TC.hiz, 2.4); if (alev > 0) { const A = [P(-9, 16), P(0, 16 + 46 * alev), P(9, 16)]; dolu(ctx, A, TC.ivme, 0.7); kalem(ctx, A, TC.konum, 2.4); } }
export function yay(ctx, x0, x1, y, renk = TC.konum, n = 6) { kalem(ctx, [[x0, y], ...Array.from({ length: n * 2 }, (_, i) => [x0 + (x1 - x0) * (i + 0.5) / (n * 2), y + (i % 2 ? 9 : -9)]), [x1, y]], renk, 2.6); }
