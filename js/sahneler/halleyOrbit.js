// `halleyOrbit` (12. sınıf Çembersel Hareket: Halley kuyruklu yıldızı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "yorunge", duration: 12 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = 230, d = 0.967, F = [508, 200], M = PI2 * (0.5 + e(0, 1) * 0 + p), Q = yorungede(...F, A, d, M); yorungeCiz(ctx, ...F, A, d); daire(ctx, ...F, 13, alfaRenk(YER, 0.8), 1.8); gunes(ctx, ...F, 4); const L = Math.hypot(Q[0] - F[0], Q[1] - F[1]), u = [(Q[0] - F[0]) / L, (Q[1] - F[1]) / L], k = Math.min(50, 3200 / L); for (const s of [-0.2, 0, 0.2]) kalem(ctx, [Q, [Q[0] + k * (u[0] - s * u[1]), Q[1] + k * (u[1] + s * u[0])]], alfaRenk(TC.konum, 0.8), 2.4); kure(ctx, ...Q, 7, TC.cizgi, 0.9); m(ctx, 1, `${Math.round(76 * p)}. yıl`, 40, 60, TC.konum, "left", 24); m(ctx, 1, "Dünya'nın yörüngesi", 562, 236, YER, "right", 15); m(ctx, e(0.05, 0.2), "Uzakta yavaş: yılların çoğu burada geçer.", 40, 306, TC.hiz, "left", 18); m(ctx, e(0.5, 0.65), "Yakında hızlı; kuyruğu Güneş'in ters yönüne uzanır.", 40, 338, TC.ivme, "left", 17);
}
