// `kineticPath` (12. sınıf Enerji, Maarif: kinetik enerji–yol grafiği; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
const blok = (ctx, x, y, b, renk, ad) => { kutucuk(ctx, x - b / 2, y - b, b, b, renk, 0.4, 2.6); if (ad) yazi(ctx, ad, x, y - b / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "grafik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.6), G = grafik(ctx, { x: 66, y: 64, w: 262, h: 210 }, { x: [0, 10.5], y: [0, 42], xs: [3, 6, 9], ys: [12, 24, 36], xAd: "*d* (m)", yAd: "*E*ₖ (J)", renk: TC.cizgi, boyut: 15 }); G.cizgi([[0, 36], [9 * z, 36 - 36 * z]], TC.hiz, 4.5); G.nokta(9 * z, 36 - 36 * z, TC.konum, 6); toprak(ctx, 50, 345, 356); blok(ctx, G.X(9 * z), 356, 28, TC.hiz);
  satir(ctx, e, [["Her metrede 4 J", TC.hiz, 0], ["ısıya dönüşür.", TC.ivme, 0], ["Eğim = −36 / 9", TC.kuvvet, 4], ["= −4 N", TC.kuvvet, 4.4], ["Eğimin büyüklüğü", YESIL, 5.2], ["sürtünme kuvvetidir.", YESIL, 5.2]], 358, 100);
}
