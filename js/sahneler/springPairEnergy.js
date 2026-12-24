// `springPairEnergy` (12. sınıf Enerji, Maarif: iki yayın toplam enerjisi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "seri", duration: 7 }, { name: "paralel", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.4), Yr = 190; duvar(ctx, 30, Yr - 90, Yr + 50);
  if (f === "seri") { const a = 100 + 30 * z, c = a + 70 + 30 * z; yay(ctx, 30, a, Yr, TC.surtunme, 5); disk(ctx, a, Yr, 6, TC.cizgi); yay(ctx, a, c, Yr, TC.surtunme, 5); ok(ctx, c + 4, Yr, c + 20 + 60 * z, Yr, TC.kuvvet, 5); m(ctx, z, "10 N", c + 46, Yr - 26, TC.kuvvet, "center"); m(ctx, z, "0,1 m · ½ J", 74, Yr + 34, TC.konum, "center", 16); m(ctx, z, "0,1 m · ½ J", a + 58, Yr + 34, TC.konum, "center", 16); }
  else { const c = 130 + 30 * z; for (const y of [Yr - 40, Yr + 10]) yay(ctx, 30, c, y, TC.surtunme, 7); kalem(ctx, [[c, Yr - 54], [c, Yr + 24]], TC.cizgi, 6); ok(ctx, c + 4, Yr - 15, c + 24 + 90 * z, Yr - 15, TC.kuvvet, 5); m(ctx, z, "20 N", c + 60, Yr - 42, TC.kuvvet, "center"); m(ctx, z, "0,1 m · ½ J", 90, Yr - 66, TC.konum, "center", 16); m(ctx, z, "0,1 m · ½ J", 90, Yr + 40, TC.konum, "center", 16); }
  satir(ctx, e, f === "seri" ? [["İki yay da 100 N/m.", 0, 0], ["Enerjiler toplanır:", 0, 2], ["½ + ½ = 1 J", TC.konum, 3], ["Eşdeğer yay 50 N/m:", YESIL, 4], ["½ · 50 · 0,2² = 1 J", YESIL, 5]] : [["Paralelde kuvvet", 0, 0], ["ikiye bölünür: 10 N", 0, 0], ["½ + ½ = 1 J", TC.konum, 3], ["Eşdeğer yay 200 N/m:", YESIL, 4], ["½ · 200 · 0,1² = 1 J", YESIL, 5]], 346, 110);
}
