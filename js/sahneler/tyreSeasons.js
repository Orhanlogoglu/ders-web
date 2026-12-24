// `tyreSeasons` (12. sınıf Enerji, Maarif: yazlık ve kışlık lastik; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "kar", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Ar = (y, D, ad, q, c) => { const s = q * (2 - q), X = 40 + 262 * D * s / 40; toprak(ctx, 10, 350, y); for (let i = 0; i < 16; i++) disk(ctx, 18 + 22 * i, y - 3, 2.4, alfaRenk(TC.cizgi, 0.7)); araba(ctx, X, y - 2, { renk: c, s: 0.85 }); m(ctx, 1, ad, 14, y - 52, c, "left", 18); if (q >= 1) m(ctx, 1, `${D} m`, X, y + 26, c, "center"); };
  Ar(130, 20, "kışlık, *k* = 0,25", Math.min(p / 0.4, 1), YESIL); Ar(280, 40, "yazlık, *k* = 0,125", Math.min(p / 0.6, 1), TC.kuvvet); satir(ctx, e, [["Karlı yol, 10 m/s", 0, 0], ["Kışlık lastik soğukta", YESIL, 1.5], ["yumuşak kalır.", YESIL, 1.5], ["*k* yarıya inerse", TC.kuvvet, 4.4], ["durma yolu 2 katı.", TC.kuvvet, 4.4], ["(örnek değerler)", TC.soluk, 5.4]], 352, 100);
}
