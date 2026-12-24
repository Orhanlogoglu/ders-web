// `carEfficiency` (12. sınıf Enerji, Maarif: elektrikli ve benzinli araç; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { yigin } from "./_enerjiMavi.js";
export const fazlar = [{ name: "kars", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.5), B = (y, v, ad, c) => { araba(ctx, 60 + 20 * z, y, { renk: c }); m(ctx, 1, ad, 124, y - 24, c, "left", 18); yigin(ctx, 34, y + 18, 290, 30, 100, [[v * z, YESIL], [(100 - v) * z, TC.ivme]]); m(ctx, z, `${v} J`, 34 + 1.45 * v, y + 66, YESIL, "center"); m(ctx, z, `${100 - v} J ısı`, 34 + 2.9 * v + 1.45 * (100 - v), y + 66, TC.ivme, "center"); }; B(110, 80, "elektrikli", TC.hiz); B(270, 25, "benzinli", TC.kuvvet);
  satir(ctx, e, [["Araca verilen her", 0, 0], ["100 J enerjiden", 0, 0], ["tekerleğe ulaşan:", 0, 0], ["yaklaşık 80 J", YESIL, 3], ["yaklaşık 25 J", YESIL, 3.6], ["Elektriğin üretimi de", TC.soluk, 5], ["ayrıca hesaba katılır.", TC.soluk, 5]], 366, 96);
}
