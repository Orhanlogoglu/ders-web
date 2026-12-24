// `frameGraphs` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): alandan geçen kare çerçevenin Φ–t ve ε–t grafikleri; B = 0,5 T, kenar 0,2 m, v = 0,2 m/s, alan genişliği 0,6 m.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "giris", duration: 6 }, { name: "icinde", duration: 6 }, { name: "cikis", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = { giris: [0, 1], icinde: [1, 3], cikis: [3, 4] }[f], t = T[0] + (T[1] - T[0]) * e(0.06, 0.8), K = 60, F = (s) => 20 * Math.max(0, Math.min(s, 1, 4 - s)), W = 60, x = 62 + K * t - W, y = 160; bolge(ctx, 62, 72, 242, 316, -1, { adim: 40, a: 0.45 }); const P = [[x, y], [x + W, y], [x + W, y + W], [x, y + W]]; ctx.save(); ctx.fillStyle = alfaRenk(TC.hiz, 0.18); ctx.fillRect(x, y, W, W); ctx.restore(); kalem(ctx, kapali(P), TC.cizgi, 4.4); ok(ctx, x + W, y + W / 2, x + W + 34, y + W / 2, TC.hiz, 4); const I = f === "giris" ? -1 : f === "cikis" ? 1 : 0; akimlar(ctx, P.flatMap((a, i) => [0, 0.5].map((k) => [a[0] + (P[(i + 1) % 4][0] - a[0]) * k, a[1] + (P[(i + 1) % 4][1] - a[1]) * k])), I, 4, t > T[0] ? 1 : 0);
  m(ctx, 1, { giris: "akı artar: akım saat yönünün tersi", icinde: "akı değişmez: akım yok", cikis: "akı azalır: akım saat yönünde" }[f], 175, 350, AKIM, "center", 17);
  const A = grafik(ctx, { x: 372, y: 62, w: 170, h: 100 }, { x: [0, 4.6], y: [0, 24], xs: [1, 2, 3, 4], ys: [20], yAd: "*Φ* (mWb)", xAd: "*t* (s)", renk: ALAN }), G = grafik(ctx, { x: 372, y: 222, w: 170, h: 120 }, { x: [0, 4.6], y: [-28, 28], xs: [], ys: [-20, 20], yAd: "*ε* (mV)", xAd: "*t* (s)", renk: AKIM }); A.cizgi([0, 1, 3, 4].filter((s) => s < t).concat(t).map((s) => [s, F(s)]), ALAN, 3.6); A.nokta(t, F(t), ALAN); const E = [[0, -20], [Math.min(t, 1), -20], ...(t > 1 ? [[1, 0], [Math.min(t, 3), 0]] : []), ...(t > 3 ? [[3, 20], [t, 20]] : [])]; G.cizgi(E, AKIM, 3.6); G.nokta(...E[E.length - 1], AKIM);
}
