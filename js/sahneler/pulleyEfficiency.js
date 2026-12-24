// `pulleyEfficiency` (12. sınıf Enerji, Maarif: hareketli makaranın verimi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, yay } from "./_itme.js";
import { duvar } from "./_tork.js";
import { tavan, kutle, yay as yayD } from "./_dalga.js";
export const fazlar = [{ name: "makara", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.7), Yb = 270 - 70 * z; tavan(ctx, 40, 300, 50); kalem(ctx, [[110, 50], [110, Yb]], TC.cizgi, 2.4); kalem(ctx, [[166, Yb], [166, 70]], TC.cizgi, 2.4); teker(ctx, 138, Yb, 28, -5 * z, { n: 4 }); teker(ctx, 194, 78, 28, 10 * z, { n: 4 }); kalem(ctx, [[194, 78], [194, 50]], TC.cizgi, 3); const el = 130 + 140 * z; kalem(ctx, [[222, 78], [222, el]], TC.cizgi, 2.4); ok(ctx, 222, el, 222, el + 46, TC.kuvvet, 5); m(ctx, 1, "50 N", 236, el + 26, TC.kuvvet); kalem(ctx, [[138, Yb + 28], [138, Yb + 42]], TC.cizgi, 3); kutucuk(ctx, 112, Yb + 42, 52, 36, TC.konum, 0.4, 2.6); yazi(ctx, "80 N", 138, Yb + 60, { hiza: "center", boyut: 16, ag: 700 });
  satir(ctx, e, [["Yük 2 m yükselir:", TC.konum, 0], ["80 · 2 = 160 J", TC.konum, 1], ["İp 4 m çekilir:", TC.kuvvet, 2.4], ["50 · 4 = 200 J", TC.kuvvet, 3.4], ["verim = 160 / 200", YESIL, 4.8], ["= %80", YESIL, 5.4]], 352, 100);
}
