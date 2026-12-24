// `springRestoring` (12. sınıf Enerji, Maarif: geri çağırıcı kuvvet; web'e özel, 2026-12-25).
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
const karis = (a, b, t) => a + (b - a) * t;
export const fazlar = [{ name: "ger", duration: 7 }, { name: "sikis", duration: 7 }, { name: "denge", duration: 5 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yr = 210, d = f === "ger" ? 56 * e(0, 0.35) : f === "sikis" ? karis(56, -52, e(0, 0.4)) : karis(-52, 0, e(0, 0.5)), X = 210 + d; duvar(ctx, 34, Yr - 90, Yr); toprak(ctx, 34, 345, Yr); yay(ctx, 34, X - 26, Yr - 26, TC.surtunme, 7); blok(ctx, X, Yr, 52, TC.hiz, ""); kalem(ctx, [[210, Yr - 86], [210, Yr + 20]], TC.soluk, 2, { kesik: [6, 6] }); m(ctx, 1, "denge", 210, Yr + 38, TC.soluk, "center", 16);
  if (Math.abs(d) > 8) { const s = Math.sign(d); ok(ctx, X + s * 28, Yr - 26, X + s * (28 + Math.abs(d) * 0.9), Yr - 26, TC.konum, 5); ok(ctx, X, Yr - 66, X - s * Math.abs(d) * 1.05, Yr - 66, TC.kuvvet, 5); m(ctx, 1, "yayın kuvveti", X - s * 20, Yr - 92, TC.kuvvet, "center", 17); m(ctx, 1, "*x*", (210 + X) / 2, Yr + 18, TC.cizgi, "center", 18); }
  satir(ctx, e, { ger: [["Yay gerilince", 0, 0], ["cismi geri çeker.", TC.kuvvet, 0.5], ["Uzanım sağa, yayın", 0, 3], ["kuvveti sola.", 0, 3]], sikis: [["Yay sıkışınca", 0, 1], ["cismi geri iter.", TC.kuvvet, 1.5], ["Uzanım sola, yayın", 0, 3.5], ["kuvveti sağa.", 0, 3.5]], denge: [["Doğal boyunda", 0, 2], ["*x* = 0, *F* = 0.", YESIL, 2.5], ["Yay hep dengeye", 0, 3.5], ["çağırır.", 0, 3.5]] }[f], 366, 110);
}
