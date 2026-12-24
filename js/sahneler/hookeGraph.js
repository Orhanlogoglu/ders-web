// `hookeGraph` (12. sınıf Enerji, Maarif: kuvvet–uzanım grafiği; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "ciz", duration: 7 }, { name: "sert", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const G = grafik(ctx, { x: 66, y: 74, w: 266, h: 236 }, { x: [0, 9], y: [0, 6], xs: [2, 4, 6, 8], ys: [1, 2, 3, 4, 5], xAd: "*x* (cm)", yAd: "*F* (N)", renk: TC.cizgi, boyut: 15 }), q = f === "ciz" ? e(0.05, 0.6) : 1;
  G.cizgi([[0, 0], [8 * q, 4 * q]], TC.hiz, 4.5); if (q >= 1) { kalem(ctx, [[G.X(2), G.Y(1)], [G.X(6), G.Y(1)], [G.X(6), G.Y(3)]], TC.soluk, 2, { kesik: [5, 5] }); m(ctx, 1, "X yayı", G.X(8) + 8, G.Y(4) - 18, TC.hiz, "center", 17); }
  if (f === "sert") { const z = e(0.05, 0.45); G.cizgi([[0, 0], [5 * z, 5 * z]], TC.kuvvet, 4.5); m(ctx, z, "Y yayı", G.X(5) - 14, G.Y(5) - 14, TC.kuvvet, "center", 17); }
  satir(ctx, e, f === "ciz" ? [["Grafik doğrudur:", 0, 0], ["*F* ile *x* doğru orantılı.", 0, 0], ["Eğim = 2 N / 0,04 m", TC.hiz, 4], ["= 50 N/m = *k*", TC.hiz, 4.6]] : [["Y'nin eğimi:", TC.kuvvet, 2.5], ["5 N / 0,05 m = 100 N/m", TC.kuvvet, 2.8], ["Eğim büyükse yay", 0, 4], ["daha serttir.", 0, 4], ["X: 50 N/m", TC.hiz, 5]], 352, 110);
}
