// `speedUpSlowDown` (10. sınıf Sabit İvmeli Hareket; web'e özel, 2026-12-24): hız ve ivme yönünün dört durumu, hız–zaman grafiğiyle.
import { TC, saydam, evre, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = ["sagHiz", "sagYavas", "solHiz", "solYavas"].map((name) => ({ name, duration: 7 }));
const D = { sagHiz: [2, 2], sagYavas: [10, -2], solHiz: [-2, -2], solYavas: [-10, 2] };
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), [v0, a] = D[f], t = 4 * sinirla(p / 0.75), v = v0 + a * t, x = v0 * t + a * t * t / 2, sag = v0 > 0, X = (m) => (sag ? 90 : 495) + 15 * m; arka(ctx, w, h, kare, ortam);
  yol(ctx, 118, X, sag ? [0, 8, 16, 24] : [-24, -16, -8, 0]); const cx = X(x); araba(ctx, cx, 118, { yon: Math.sign(v0) }); ok(ctx, cx, 72, cx + 7 * v, 72, TC.hiz, 3.4); yazi(ctx, "*v*", cx + 7 * v + (sag ? 8 : -20), 72, { renk: TC.hiz, ag: 700 }); ok(ctx, cx, 48, cx + 20 * a, 48, TC.ivme, 3.4); yazi(ctx, "*a*", cx + 20 * a + (a > 0 ? 8 : -20), 48, { renk: TC.ivme, ag: 700 });
  const V = grafik(ctx, { x: 70, y: 186, w: 240, h: 156 }, { x: [0, 4], y: sag ? [0, 11] : [-11, 0], xs: [1, 2, 3, 4], ys: sag ? [2, 10] : [-10, -2], yAd: "*v* (m/s)", renk: TC.hiz }); V.cizgi([[0, v0], [Math.max(t, 0.02), v]], TC.hiz); V.nokta(t, v, TC.hiz);
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 350, y, { renk, ag: 700 })), ay = v0 * a > 0; s(1, `*v* = ${v0 > 0 ? "+" : ""}${ond(v)} m/s`, 196, TC.hiz); s(1, `*a* = ${a > 0 ? "+" : ""}${ond(a)} m/s²`, 226, TC.ivme); s(e(0.3, 0.45), ay ? "Aynı yönlü:" : "Zıt yönlü:", 274); s(e(0.3, 0.45), ay ? "araç hızlanır" : "araç yavaşlar", 302, TC.konum);
}
