// `springEnergyCurve` (12. sınıf Enerji, Maarif: enerji uzanımın karesiyle artar; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "kare", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = 0.3 * e(0.05, 0.75), G = grafik(ctx, { x: 60, y: 60, w: 270, h: 240 }, { x: [0, 0.34], y: [0, 10.5], xs: [0.1, 0.2, 0.3], ys: [1, 4, 9], xAd: "*x* (m)", yAd: "*E* (J)", renk: TC.cizgi, boyut: 15 }); const L = Array.from({ length: 41 }, (_, i) => [z * i / 40, 100 * (z * i / 40) ** 2]); G.cizgi(L, TC.konum, 4.5); for (const x of [0.1, 0.2, 0.3]) if (z >= x - 0.001) { kalem(ctx, [[G.X(x), G.Y(0)], [G.X(x), G.Y(100 * x * x)], [G.X(0), G.Y(100 * x * x)]], TC.soluk, 1.8, { kesik: [5, 5] }); G.nokta(x, 100 * x * x, TC.konum, 6); }
  satir(ctx, e, [["*k* = 200 N/m", 0, 0], ["0,1 m → 1 J", TC.konum, 1.6], ["0,2 m → 4 J", TC.konum, 3], ["0,3 m → 9 J", TC.konum, 4.4], ["Uzanım 2 katıysa", YESIL, 5.2], ["enerji 4 katıdır.", YESIL, 5.2]], 362, 106);
}
