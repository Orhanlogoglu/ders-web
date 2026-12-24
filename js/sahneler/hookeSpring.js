// `hookeSpring` (12. sınıf Enerji, Maarif: yayın uzaması; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "as", duration: 11 }, { name: "oran", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const n = f === "as" ? 3 * p * 1.12 : 3, i = Math.min(Math.floor(n), 3), X = f === "as" ? Math.min(i ? i - 1 + evre(n - i, 0, 0.4) : 0, 3) : 3, u = i ? (n >= 3 && f === "as" ? 2 + evre(n - 3, 0, 0.3) : X) : 0, y0 = 60, L0 = 92, Y = y0 + L0 + 38 * u;
  tavan(ctx, 40, 230, y0); yayD(ctx, 120, y0, Y, { g: 15 }); for (let q = 0; q < Math.max(i, u > 0 ? 1 : 0); q++) kutucuk(ctx, 98, Y + 4 + 25 * q, 44, 22, TC.konum, 0.4, 2.2); if (i) yazi(ctx, `${i} N`, 60, Y + 20, { renk: TC.konum, boyut: 19, ag: 700, hiza: "center" });
  kalem(ctx, [[190, y0 + L0], [190, y0 + L0 + 132]], TC.soluk, 2.4); for (let q = 0; q <= 3; q++) { kalem(ctx, [[184, y0 + L0 + 38 * q], [198, y0 + L0 + 38 * q]], TC.soluk, 2); yazi(ctx, `${2 * q}`, 206, y0 + L0 + 38 * q, { boyut: 16, renk: TC.soluk }); } yazi(ctx, "cm", 226, y0 + L0, { boyut: 16, renk: TC.soluk }); kalem(ctx, [[136, Y], [186, Y]], TC.hiz, 2, { kesik: [5, 5] });
  if (f === "as") { m(ctx, i >= 1 ? 1 : 0, "1 N → 2 cm", 340, 130, TC.konum, "left", 22); m(ctx, i >= 2 ? 1 : 0, "2 N → 4 cm", 340, 170, TC.konum, "left", 22); m(ctx, i >= 3 ? 1 : 0, "3 N → 6 cm", 340, 210, TC.konum, "left", 22); }
  else satir(ctx, e, [["1 N / 0,02 m = 50", TC.konum, 0], ["2 N / 0,04 m = 50", TC.konum, 1], ["3 N / 0,06 m = 50", TC.konum, 2], ["Oran hep aynı:", 0, 3.5], ["yay sabiti", YESIL, 4.2], ["*k* = 50 N/m", YESIL, 4.2]], 340, 110);
}
