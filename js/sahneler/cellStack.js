// `cellStack` (10. sınıf Üreteçlerin Bağlanması: tek pil, seri iki pil, biri ters üç pil (1,5 V, 3 Ω lamba); web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "tek", duration: 5 }, { name: "seri", duration: 7 }, { name: "ters", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const n = { tek: 1, seri: 2, ters: 3 }[f], yon = f === "ters" ? [1, 1, -1] : null, V = f === "seri" ? 3 : 1.5, I = V / 3, X0 = 80, X1 = 320, Y0 = 80, Y1 = 280; hat(ctx, [X0, Y0], [X0, Y1], [[100, pilBoy(n)]]); pil(ctx, X0, 180, { dik: true, n, yon }); hat(ctx, [X0, Y0], [X1, Y0], [[120, 16]]); olcer(ctx, 200, Y0, "A", { deger: I === 1 ? "1 A" : "0,5 A" }); hat(ctx, [X1, Y0], [X1, Y1], [[100, 15]]); lamba(ctx, X1, 180, I); hat(ctx, [X0, Y1], [X1, Y1]); yukler(ctx, cevre(X0, Y0, X1, Y1), -0.55 * I * p, 18);
  for (let i = 0; i < n; i++) m(ctx, e(0.05 + 0.1 * i, 0.15 + 0.1 * i), yon && yon[i] < 0 ? "−1,5" : "+1,5", 106, 180 + 22 * (i - (n - 1) / 2), yon && yon[i] < 0 ? TC.kuvvet : DR.volt); if (yon) saydam(ctx, e(0.3, 0.45), () => { m(ctx, 1, "ters", 154, 202, TC.kuvvet); });
  yazi(ctx, "3 Ω", 294, 180, { hiza: "right", renk: DR.direnc, ag: 700 });
  satir(ctx, e, f === "tek" ? [["Tek pil: 1,5 V", DR.volt, 0], ["1,5 / 3 = 0,5 A", DR.akim, 2]] : f === "seri" ? [["Bir pilin + ucu öteki", 0, 0], ["pilin − ucuna bağlı.", 0, 0], ["1,5 + 1,5 = 3 V", DR.volt, 2], ["3 / 3 = 1 A", DR.akim, 3], ["Lamba daha parlak.", 0, 4]] : [["Ters pilin gerilimi", TC.kuvvet, 1], ["çıkarılır:", TC.kuvvet, 1], ["1,5 + 1,5 − 1,5", DR.volt, 3], ["= 1,5 V", DR.volt, 3], ["Üç pil, tek pil gibi", 0, 5], ["çalışır.", 0, 5]], 356);
}
