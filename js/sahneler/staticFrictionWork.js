// `staticFrictionWork` (12. sınıf Enerji, Maarif: statik sürtünme iş yapabilir; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "hizlan", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yr = 280, x = 90 + 150 * p * p; toprak(ctx, 10, 350, Yr); kutucuk(ctx, x - 70, Yr - 44, 150, 20, TC.cizgi, 0.2, 2.8); kutucuk(ctx, x + 80, Yr - 88, 46, 64, TC.cizgi, 0.2, 2.8); for (const q of [-40, 96]) teker(ctx, x + q, Yr - 14, 14, x / 14, { n: 4 }); blok(ctx, x, Yr - 44, 50, TC.konum, "koli"); ok(ctx, x - 24, Yr - 52, x + 44, Yr - 52, TC.kuvvet, 5); m(ctx, 1, "*f* (statik)", x, Yr - 116, TC.kuvvet, "center"); vOk(ctx, x + 60, Yr - 124, 20 + 40 * p, TC.hiz, "*v*");
  satir(ctx, e, [["Kamyonet hızlanıyor,", 0, 0], ["koli kaymıyor.", 0, 0], ["Koliyi hızlandıran", TC.kuvvet, 2.5], ["statik sürtünmedir.", TC.kuvvet, 2.5], ["Kuvvet ve yol aynı", YESIL, 4.6], ["yönde: iş pozitif.", YESIL, 4.6]], 382, 96);
}
