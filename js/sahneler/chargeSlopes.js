// `chargeSlopes` (10. sınıf Elektrik Akımı; web'e özel, 2026-12-24): q–t eğimi 3 A; I–t alanı 2 A · 6 s = 12 C.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "egim", duration: 8 }, { name: "alan", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), k = sinirla(p / 0.65); arka(ctx, w, h, kare, ortam);
  if (f === "egim") { const t = 10 * k, A = grafik(ctx, { x: 74, y: 70, w: 270, h: 250 }, { x: [0, 10], y: [0, 33], xs: [5, 10], ys: [15, 30], yAd: "*q* (C)", renk: DR.volt }); A.cizgi([[0, 0], [t || 0.01, 3 * t]], DR.volt, 3.4); A.nokta(t, 3 * t, DR.volt); saydam(ctx, e(0.66, 0.78), () => { A.cizgi([[5, 15], [10, 15], [10, 30]], TC.cizgi, 2, { kesik: [6, 5] }); yazi(ctx, "5 s", A.X(7.5), A.Y(15) + 16, { hiza: "center", ag: 700 }); yazi(ctx, "15 C", A.X(10) - 8, A.Y(21), { hiza: "right", ag: 700 }); }); m(ctx, 1, `*t* = ${ond(t)} s`, 378, 90); m(ctx, 1, `*q* = ${ond(3 * t)} C`, 378, 120, DR.volt); m(ctx, e(0.7, 0.82), "eğim = 15 C / 5 s", 378, 184, DR.akim); m(ctx, e(0.7, 0.82), "*I* = 3 A", 378, 214, DR.akim); m(ctx, e(0.84, 0.95), "Eğim akımdır:", 378, 270); m(ctx, e(0.84, 0.95), "dik doğru: büyük *I*", 378, 298); return; }
  const t = 6 * k, A = grafik(ctx, { x: 74, y: 70, w: 270, h: 250 }, { x: [0, 8], y: [0, 3], xs: [2, 4, 6], ys: [1, 2], yAd: "*I* (A)", renk: DR.akim }); A.alan([[0, 0], [t, 0], [t, 2], [0, 2]], DR.volt, 0.4); A.cizgi([[0, 2], [t || 0.01, 2]], DR.akim, 3.4); A.nokta(t, 2, DR.akim); saydam(ctx, e(0.7, 0.82), () => yazi(ctx, "12 C", A.X(3), A.Y(1), { hiza: "center", ag: 700, renk: DR.volt })); m(ctx, 1, `*t* = ${ond(t)} s`, 378, 90); m(ctx, 1, `geçen yük ${ond(2 * t)} C`, 378, 120, DR.volt); m(ctx, e(0.7, 0.82), "alan = 2 A · 6 s", 378, 184, DR.volt); m(ctx, e(0.7, 0.82), "*q* = 12 C", 378, 214, DR.volt); m(ctx, e(0.84, 0.95), "Alan, geçen yüktür", 378, 270);
}
