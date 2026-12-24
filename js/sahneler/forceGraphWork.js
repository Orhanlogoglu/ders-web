// `forceGraphWork` (10. sınıf İş, Enerji ve Güç; web'e özel, 2026-12-24): kargo robotu; kuvvet–konum grafiğinin alanı: 200 + 60 − 20 = 240 J.
import { TC, saydam, evre, kalem, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "sabit", duration: 6 }, { name: "azalan", duration: 6 }, { name: "ters", duration: 6 }, { name: "toplam", duration: 5 }];
const F = (x) => (x < 5 ? 40 : x < 8 ? 40 - 40 * (x - 5) / 3 : -10 * (x - 8)), S = [[0, 5], [5, 8], [8, 10], [10, 10]];
const is = (x) => (x < 5 ? 40 * x : x < 8 ? 200 + (40 + F(x)) / 2 * (x - 5) : 260 - 5 * (x - 8) ** 2);
export function ciz(ctx, w, h, kare, b, ortam) {
  const i = fazlar.findIndex((q) => q.name === kare.faz), p = kare.oynayanIlerleme, e = (q, r) => evre(p, q, r), x = S[i][0] + (S[i][1] - S[i][0]) * sinirla(p / 0.75), X = (m) => 70 + 46 * m, Y = 92; arka(ctx, w, h, kare, ortam); yol(ctx, Y, X, [0, 5, 8, 10]);
  const c = X(x); kutucuk(ctx, c - 22, Y - 34, 44, 26, TC.konum); for (const k of [-12, 12]) cember(ctx, c + k, Y - 5, 5, TC.konum); if (Math.abs(F(x)) > 1) ok(ctx, c, Y - 48, c + 1.5 * F(x), Y - 48, TC.kuvvet, 3.4); yazi(ctx, `*F* = ${ond(F(x))} N`, c - 10, Y - 68, { hiza: "center", renk: TC.kuvvet, ag: 700 });
  const A = grafik(ctx, { x: 64, y: 166, w: 280, h: 176 }, { x: [0, 10], y: [-24, 48], xs: [2, 5, 8, 10], ys: [-20, 20, 40], yAd: "*F* (N)", xAd: "*x* (m)", renk: TC.kuvvet });
  const al = (a, c2, renk) => { if (x > a) { const u = Math.min(x, c2); A.alan([[a, 0], [a, a === 8 ? 0 : F(a)], [u, a === 0 ? 40 : F(u)], [u, 0]], renk, 0.4); } }; al(0, 5, TC.hiz); al(5, 8, TC.konum); al(8, 10, TC.ivme); A.cizgi([[0, 40], ...[5, 8].filter((q) => q < x).map((q) => [q, F(q)]), [Math.max(x, 0.03), F(x)]], TC.kuvvet); A.nokta(x, F(x), TC.kuvvet);
  if (x > 4) yazi(ctx, "+200", A.X(2.5), A.Y(20), { hiza: "center", ag: 700 }); if (x > 7.5) yazi(ctx, "+60", A.X(5.95), A.Y(11), { hiza: "center", ag: 700 }); if (x > 9.8) yazi(ctx, "−20", A.X(8.9), A.Y(-19), { hiza: "center", ag: 700 });
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 372, y, { renk, ag: 700 })); s(1, `İş: ${ond(is(x))} J`, 156, TC.hiz); if (i < 3) { s(1, ["0–5 m: dikdörtgen", "5–8 m: üçgen", "8–10 m: eksenin altı"][i], 200); s(e(0.76, 0.9), ["40 · 5 = +200 J", "40 · 3 / 2 = +60 J", "−20 · 2 / 2 = −20 J"][i], 230, [TC.hiz, TC.konum, TC.ivme][i]); if (i === 2) { s(1, "Kuvvet geriye:", 270); s(1, "negatif iş", 298); } } else { s(e(0, 0.2), "200 + 60 − 20", 204); s(e(0.2, 0.4), "= 240 J", 234, TC.hiz); s(e(0.5, 0.7), "Alan = iş", 282, TC.konum); }
}
