// `springCombos` (12. sınıf Enerji, Maarif: seri ve paralel yaylar; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "seri", duration: 8 }, { name: "paralel", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.4), y0 = 58, yuk = (x, Yb, w = 44) => { kutucuk(ctx, x - w / 2, Yb + 4, w, 34, TC.konum, 0.4, 2.4); yazi(ctx, "4 N", x, Yb + 21, { hiza: "center", boyut: 16, ag: 700 }); };
  if (f === "seri") { const u = 44 * z, a = y0 + 74 + u, c = a + 74 + u; tavan(ctx, 100, 220, y0); yayD(ctx, 160, y0, a, { n: 6 }); disk(ctx, 160, a, 5, TC.cizgi); yayD(ctx, 160, a, c, { n: 6 }); yuk(160, c); m(ctx, z, "+4 cm", 186, y0 + 60, TC.surtunme); m(ctx, z, "+4 cm", 186, a + 60, TC.surtunme); }
  else { const u = 22 * z, c = y0 + 110 + u; tavan(ctx, 80, 240, y0); for (const x of [120, 200]) yayD(ctx, x, y0, c, { n: 6 }); kalem(ctx, [[106, c], [214, c]], TC.cizgi, 5); yuk(160, c + 2); m(ctx, z, "2 N", 82, c - 50, TC.surtunme, "center"); m(ctx, z, "2 N", 240, c - 50, TC.surtunme, "center"); m(ctx, z, "+2 cm", 240, c + 16, TC.surtunme); }
  satir(ctx, e, f === "seri" ? [["Yaylar 100 N/m. Seri:", 0, 0], ["ikisi de 4 N taşır.", 0, 1], ["Toplam uzama 8 cm", TC.surtunme, 3], ["*k* = 4 / 0,08 = 50 N/m", YESIL, 4], ["1/*k* = 1/*k*₁ + 1/*k*₂", YESIL, 5]] : [["Paralel: yük bölünür.", 0, 0], ["Her yay 2 N taşır,", TC.surtunme, 2], ["2 cm uzar.", TC.surtunme, 2], ["*k* = 4 / 0,02 = 200 N/m", YESIL, 4], ["*k* = *k*₁ + *k*₂", YESIL, 5]], 342, 110);
}
