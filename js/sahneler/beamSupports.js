// `beamSupports` (12. sınıf Kuvvet ve Hareket, Maarif: iki desteğin tepki kuvvetleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "yuru", duration: 10 }, { name: "grafik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const u = 4 * e(0.05, 0.92), X = (q) => 56 + 62 * q, R = 100 + 150 * u, S = 800 - R, Y = 170; if (f === "yuru") { cubuk(ctx, X(2), Y, 124, 0, TC.cizgi, 6); for (const q of [0, 4]) destek(ctx, X(q), Y + 6); toprak(ctx, 20, 345, Y + 40); kosucu(ctx, X(u), Y - 6, { renk: TC.konum, adim: p < 0.92 ? (2 * t) % 1 : null, s: 1.1 }); ok(ctx, X(2), Y, X(2), Y + 34, TC.kuvvet, 4); m(ctx, 1, "200 N", X(2) + 10, Y + 24, TC.kuvvet, "left", 15); m(ctx, 1, "600 N", X(u), Y - 70, TC.konum, "center", 16);
    for (const [q, N] of [[0, S], [4, R]]) { ok(ctx, X(q), Y + 46 + N * 0.12, X(q), Y + 46, TC.hiz, 5); m(ctx, 1, `${ond(N)} N`, X(q), Y + 66 + N * 0.12, TC.hiz, "center", 18); } satir(ctx, e, [["Kalas 4 m, ağırlığı", 0, 0], ["ortasında.", 0, 0], ["Sol desteğe göre:", 0, 2], ["4·*N* = 400 + 600·*x*", TC.hiz, 2.6], ["Yaklaştığı destek", TC.konum, 5], ["daha çok yük taşır.", TC.konum, 5]], 372, 90); return; }
  const G = grafik(ctx, { x: 74, y: 84, w: 250, h: 220 }, { x: [0, 4.4], y: [0, 800], xs: [1, 2, 3, 4], ys: [100, 400, 700], xAd: "*x* (m)", yAd: "*N* (N)", renk: TC.hiz, boyut: 15 }); G.cizgi([[0, 700], [u, S]], TC.konum, 4.5); G.cizgi([[0, 100], [u, R]], TC.hiz, 4.5); G.nokta(u, S, TC.konum, 6); G.nokta(u, R, TC.hiz, 6); satir(ctx, e, [["Sol destek azalır.", TC.konum, 0], ["Sağ destek artar.", TC.hiz, 1], ["Ortada eşitler: 400 N", 0, 3], ["Toplam hep 800 N", YESIL, 5]], 366, 130);
}
