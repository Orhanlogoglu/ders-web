// `tugboats` (9. sınıf Vektörler: iki römorkör; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "ayni", duration: 7 }, { name: "zit", duration: 7 }, { name: "acili", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const q = e(0.35, 0.95), d = { ayni: [70, 0], zit: [16, 0], acili: [58, 0] }[f], X = 120 + d[0] * q, Y = 190, gemi = (x, y) => { dolu(ctx, [[x - 62, y - 22], [x + 34, y - 22], [x + 62, y], [x + 34, y + 22], [x - 62, y + 22]], TC.soluk, 0.45); kalem(ctx, [[x - 62, y - 22], [x + 34, y - 22], [x + 62, y], [x + 34, y + 22], [x - 62, y + 22], [x - 62, y - 22]], TC.cizgi, 3); }; gemi(X, Y); const u = X + 62; if (f === "ayni") { ok(ctx, X + 40, Y - 14, X + 130, Y - 14, TC.hiz, 5); ok(ctx, X + 40, Y + 14, X + 130, Y + 14, TC.ivme, 5); } else if (f === "zit") { ok(ctx, u, Y, u + 90, Y, TC.hiz, 5); ok(ctx, X - 62, Y, X - 122, Y, TC.ivme, 5); } else { ok(ctx, u, Y, u + 72, Y - 60, TC.hiz, 5); ok(ctx, u, Y, u + 72, Y + 60, TC.ivme, 5); } ok(ctx, 130, 320, 130 + { ayni: 180, zit: 30, acili: 144 }[f] * e(0.4, 0.6), 320, TC.konum, 7); m(ctx, e(0.4, 0.5), "bileşke", 116, 321, TC.konum, "right", 16); satir(ctx, e, { ayni: [["Aynı yönde çekerler:", 0, 0], ["etkileri toplanır.", TC.konum, 2.4]], zit: [["Zıt yönde çekerler:", 0, 0], ["etkileri birbirini", TC.konum, 2.4], ["azaltır.", TC.konum, 2.4]], acili: [["Farklı yönlerde", 0, 0], ["çekerler: gemi ikisinin", 0, 0], ["arasında ilerler.", TC.konum, 2.4], ["Tek okla göster:", TC.hiz, 4.4], ["bileşke vektör", TC.hiz, 4.4]] }[f], 366, 110);
}
