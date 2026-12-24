// `springUses` (12. sınıf Enerji, Maarif: günlük hayatta yaylar; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "kalem", duration: 7 }, { name: "araba", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.1, 0.45);
  if (f === "kalem") { const Yk = 190, d = 24 * z; kutucuk(ctx, 60, Yk - 20, 200, 40, TC.cizgi, 0.1, 2.6); yay(ctx, 66 + d, 170, Yk, TC.surtunme, 8); kutucuk(ctx, 40 + d, Yk - 8, 26, 16, TC.kuvvet, 0.5, 2.4); kalem(ctx, [[170, Yk], [282, Yk]], TC.hiz, 5); ok(ctx, -8 + d, Yk, 36 + d, Yk, TC.konum, 5); m(ctx, 1, "3 N", 26, Yk - 26, TC.konum, "center"); satir(ctx, e, [["Tükenmez kalem yayı", 0, 0], ["3 N ile 1 cm sıkışır.", TC.konum, 2.5], ["*k* = 3 / 0,01", YESIL, 4], ["= 300 N/m", YESIL, 4.5]], 352, 120); return; }
  const Yt = 300, d = 26 * z; toprak(ctx, 14, 345, Yt); teker(ctx, 170, Yt - 38, 38, 0); yayD(ctx, 170, 110 + d, Yt - 38, { g: 22, n: 6 }); kutucuk(ctx, 70, 84 + d, 200, 28, TC.hiz, 0.35, 2.8); ok(ctx, 170, 26 + d, 170, 80 + d, TC.konum, 5); m(ctx, 1, "3000 N", 184, 46 + d, TC.konum); satir(ctx, e, [["Otomobil yayı", 0, 0], ["3000 N ile", TC.konum, 2.5], ["10 cm sıkışır.", TC.konum, 2.5], ["*k* = 3000 / 0,1", YESIL, 4], ["= 30 000 N/m", YESIL, 4.5], ["Her işe ayrı yay.", 0, 5.5]], 362, 110);
}
