// `cellParallel` (10. sınıf Üreteçlerin Bağlanması: paralel iki özdeş pil (1,5 V, 3 Ω lamba); web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "gerilim", duration: 7 }, { name: "akim", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = [60, 165, 325], Y0 = 80, Y1 = 280; X.slice(0, 2).forEach((x) => { hat(ctx, [x, Y0], [x, Y1], [[100, 7]]); pil(ctx, x, 180, { dik: true }); yazi(ctx, "1,5 V", x + 24, 180, { renk: DR.volt, ag: 700 }); }); hat(ctx, [60, Y0], [325, Y0], [[185, 16]]); hat(ctx, [60, Y1], [325, Y1]); hat(ctx, [325, Y0], [325, Y1], [[100, 15]]); lamba(ctx, 325, 180, 0.5); disk(ctx, 165, Y0, 4.5, TC.cizgi); disk(ctx, 165, Y1, 4.5, TC.cizgi); olcer(ctx, 245, Y0, "A", { deger: "0,5 A", yer: [0, -30] }); yukler(ctx, cevre(60, Y0, 325, Y1), -0.28 * p, 12); yukler(ctx, cevre(165, Y0, 325, Y1), -0.4 * p, 9); yazi(ctx, "3 Ω", 298, 180, { hiza: "right", renk: DR.direnc, ag: 700 });
  if (f === "akim") X.slice(0, 2).forEach((x, i) => saydam(ctx, e(0.1 + 0.12 * i, 0.25 + 0.12 * i), () => { ok(ctx, x + 14, 148, x + 14, 112, DR.akim, 3.4); yazi(ctx, "0,25 A", x + 24, 130, { renk: DR.akim, ag: 700, boyut: 17 }); }));
  satir(ctx, e, f === "gerilim" ? [["Bütün + uçlar bir", 0, 0], ["noktada, bütün − uçlar", 0, 0], ["öteki noktada.", 0, 0], ["Gerilim artmaz:", DR.volt, 3], ["*V* = 1,5 V", DR.volt, 3], ["Yalnızca özdeş piller", TC.kuvvet, 5], ["paralel bağlanır!", TC.kuvvet, 5]] : [["Lambanın akımı aynı:", 0, 0], ["1,5 / 3 = 0,5 A", DR.akim, 0], ["Piller akımı paylaşır:", 0, 2], ["0,5 / 2 = 0,25 A", DR.akim, 3], ["Pil daha geç tükenir.", TC.konum, 5]], 360);
}
