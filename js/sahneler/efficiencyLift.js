// `efficiencyLift` (12. sınıf Enerji, Maarif: verilen ve alınan enerji; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
import { yigin } from "./_enerjiMavi.js";
const blok = (ctx, x, y, b, renk, ad) => { kutucuk(ctx, x - b / 2, y - b, b, b, renk, 0.4, 2.6); if (ad) yazi(ctx, ad, x, y - b / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "kaldir", duration: 9 }, { name: "oran", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = f === "kaldir" ? e(0.05, 0.8) : 1, Yk = 280 - 160 * z; toprak(ctx, 30, 330, 310); kutucuk(ctx, 60, 60, 60, 40, TC.cizgi, 0.2, 2.8); yazi(ctx, "motor", 90, 80, { hiza: "center", boyut: 16, ag: 700 }); kalem(ctx, [[120, 72], [180, 72], [180, Yk]], TC.cizgi, 2.4); teker(ctx, 180, 72, 12, 8 * z, { n: 4 }); blok(ctx, 180, Yk + 30, 44, TC.konum, "10 kg"); olcuDusey(ctx, 236, 310, Yk + 30, TC.konum); m(ctx, 1, `${ond(4 * z, 1)} m`, 246, (340 + Yk) / 2, TC.konum); yigin(ctx, 40, 344, 280, 24, 500, [[400 * z, TC.konum], [100 * z, TC.ivme]]);
  satir(ctx, e, f === "kaldir" ? [["Motora verilen:", 0, 0], ["500 J elektrik enerjisi", TC.hiz, 0.5], ["Yükün kazandığı:", 0, 3], ["100 · 4 = 400 J", TC.konum, 3.6], ["Isıya dönüşen:", 0, 5], ["100 J", TC.ivme, 5.4]] : [["verim =", 0, 0], ["alınan / verilen", 0, 0.5], ["= 400 / 500 = 0,8", YESIL, 2], ["= %80", YESIL, 3], ["%100'den büyük", TC.kuvvet, 4.4], ["olamaz.", TC.kuvvet, 4.4]], 366, 96);
}
