// Matematik sahnelerinin ortak çizimleri (teknik çizim stili; web'e özel, 2026-12-25): kesir, kök, üs, sayı doğrusu, aralık.
import { TC, kalem, disk, olc, saydam, alfaRenk } from "../anim/teknikCizim.js";
import { yazi } from "./_manyetikKuvvet.js";
export const gen = (ctx, t, b = 20) => (olc(ctx, t, 700) * b) / 20;
export const yz = (ctx, a, t, x, y, renk = TC.cizgi, boyut = 24, hiza = "center") => saydam(ctx, a, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
/** Kesir; (x, y) kesir çizgisinin ortası. */
export function kes(ctx, a, ust, alt, x, y, renk = TC.cizgi, b = 24) {
  const g = Math.max(gen(ctx, ust, b), gen(ctx, alt, b)) / 2 + 6;
  saydam(ctx, a, () => { yazi(ctx, ust, x, y - b * 0.72, { renk, hiza: "center", boyut: b, ag: 700 }); yazi(ctx, alt, x, y + b * 0.78, { renk, hiza: "center", boyut: b, ag: 700 }); kalem(ctx, [[x - g, y], [x + g, y]], renk, 2.4); });
}
/** Taban ve üs; sol kenar x. */
export function us(ctx, a, taban, ust, x, y, renk = TC.cizgi, b = 28) { saydam(ctx, a, () => { yazi(ctx, taban, x, y, { renk, boyut: b, ag: 700 }); yazi(ctx, ust, x + gen(ctx, taban, b) + 2, y - b * 0.42, { renk, boyut: b * 0.66, ag: 700 }); }); }
/** Sayı doğrusu; X(v) konum işlevi döner. */
export function dogru(ctx, x0, x1, y, v0, v1, { adim = 1, yazili = true, a = 1, bicim = String } = {}) {
  const X = (v) => x0 + ((v - v0) / (v1 - v0)) * (x1 - x0);
  saydam(ctx, a, () => {
    kalem(ctx, [[x0 - 14, y], [x1 + 14, y]], TC.cizgi, 2.6);
    kalem(ctx, [[x1 + 5, y - 6], [x1 + 15, y], [x1 + 5, y + 6]], TC.cizgi, 2.4); kalem(ctx, [[x0 - 5, y - 6], [x0 - 15, y], [x0 - 5, y + 6]], TC.cizgi, 2.4);
    for (let v = v0; v <= v1 + 1e-9; v += adim) { kalem(ctx, [[X(v), y - 6], [X(v), y + 6]], TC.cizgi, 1.8); if (yazili) yazi(ctx, bicim(+v.toFixed(6)).replace("-", "−").replace(".", ","), X(v), y + 21, { hiza: "center", boyut: 16, renk: TC.soluk }); }
  });
  return X;
}
export function uc(ctx, x, y, kapali, renk, r = 7) { if (kapali) return disk(ctx, x, y, r, renk); disk(ctx, x, y, r, TC.kart); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.strokeStyle = renk; ctx.lineWidth = 2.8; ctx.stroke(); }
/** Aralık çubuğu; k: 0…1 çizilme. a ya da b null ise o yönde sınırsız (sınır pikseli L ya da R). */
export function aralik(ctx, X, y, a, b, ka, kb, renk, k = 1, { L = 26, R = 559 } = {}) {
  if (!(k > 0.01)) return; const p = a == null ? L : X(a), q = b == null ? R : X(b), s = p + (q - p) * k;
  kalem(ctx, [[p, y], [s, y]], renk, 6); if (a != null) uc(ctx, p, y, ka, renk); if (b != null && k > 0.97) uc(ctx, q, y, kb, renk);
  if (a == null) kalem(ctx, [[p + 9, y - 7], [p, y], [p + 9, y + 7]], renk, 4); if (b == null && k > 0.97) kalem(ctx, [[q - 9, y - 7], [q, y], [q - 9, y + 7]], renk, 4);
}
export const bolge = (ctx, renk, a, yol, kural = "nonzero") => { if (!(a > 0.01)) return; ctx.save(); ctx.beginPath(); yol(); ctx.fillStyle = alfaRenk(renk, a); ctx.fill(kural); ctx.restore(); };
