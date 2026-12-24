// `squareUnits` (9. sınıf Temel ve Türetilmiş Nicelikler: alan ve hacim birimi çevirme; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "alan", duration: 9 }, { name: "hacim", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A1 = f === "alan", X = 90, Y = 100, B1 = 190; if (A1) { for (let i = 0; i <= 20; i++) { kalem(ctx, [[X + 9.5 * i, Y], [X + 9.5 * i, Y + B1]], alfaRenk(TC.soluk, 0.5), 1); kalem(ctx, [[X, Y + 9.5 * i], [X + B1, Y + 9.5 * i]], alfaRenk(TC.soluk, 0.5), 1); } kalem(ctx, [[X, Y], [X + B1, Y], [X + B1, Y + B1], [X, Y + B1], [X, Y]], TC.cizgi, 3.4); kutucuk(ctx, X, Y + B1 - 9.5, 9.5, 9.5, TC.kuvvet, 0.9, 1.4); m(ctx, 1, "(kareler temsilî)", X + B1 / 2, 352, TC.soluk, "center", 14); } else resim(ctx, "kup", 185, 196, 0, 2.6); m(ctx, 1, "1 m = 100 cm", 185, A1 ? 318 : 322, TC.konum, "center"); satir(ctx, e, A1 ? [["1 m², 100 cm² değil!", TC.kuvvet, 0], ["Kenar 100 cm:", 0, 1.8], ["100 cm · 100 cm", 0, 1.8], ["1 m² = 10 000 cm²", TC.hiz, 4.4]] : [["Hacimde üç kenar:", TC.kuvvet, 0], ["100 · 100 · 100", 0, 1.8], ["1 m³ =", TC.hiz, 3.6], ["1 000 000 cm³", TC.hiz, 3.6], ["1 m³ = 1000 L", TC.ivme, 5.6]], 364, 120);
}
