// `seriesCircuit` (10. sınıf Dirençlerin Bağlanması: seri bağlama, 12 V, 2 Ω ve 4 Ω; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "akim", duration: 7 }, { name: "gerilim", duration: 8 }, { name: "esdeger", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const tek = f === "esdeger" ? e(0.1, 0.3) : 0;
  hat(ctx, [55, 100], [55, 290], [[95, 7]]); pil(ctx, 55, 195, { dik: true }); yazi(ctx, "12 V", 68, 236, { renk: DR.volt, ag: 700 }); hat(ctx, [320, 100], [320, 290]); hat(ctx, [55, 290], [320, 290], [[132, 16]]); olcer(ctx, 187, 290, "A", { deger: "2 A" });
  if (tek < 1) saydam(ctx, 1 - tek, () => { hat(ctx, [55, 100], [320, 100], [[70, 26], [195, 26]]); direnc(ctx, 125, 100); direnc(ctx, 250, 100); yazi(ctx, "2 Ω", 125, 68, { hiza: "center", renk: DR.direnc, ag: 700 }); yazi(ctx, "4 Ω", 250, 68, { hiza: "center", renk: DR.direnc, ag: 700 }); });
  if (tek > 0) saydam(ctx, tek, () => { hat(ctx, [55, 100], [320, 100], [[132, 40]]); direnc(ctx, 187, 100, { b: 40 }); yazi(ctx, "6 Ω", 187, 68, { hiza: "center", renk: DR.direnc, ag: 700 }); });
  yukler(ctx, cevre(55, 100, 320, 290), -0.5 * p, 18);
  if (f === "gerilim") [[125, "4 V"], [250, "8 V"]].forEach(([x, t], i) => saydam(ctx, e(0.08 + 0.2 * i, 0.25 + 0.2 * i), () => { kalem(ctx, [[x - 42, 100], [x - 42, 160], [x - 16, 160]], DR.volt, 2); kalem(ctx, [[x + 42, 100], [x + 42, 160], [x + 16, 160]], DR.volt, 2); olcer(ctx, x, 160, "V", { deger: t }); }));
  satir(ctx, e, f === "akim" ? [["Tek yol var:", DR.akim, 0], ["her elemandan aynı", 0, 0], ["akım geçer.", 0, 0], ["*I* = *I*₁ = *I*₂ = 2 A", DR.akim, 2]] : f === "gerilim" ? [["2 · 2 = 4 V", DR.volt, 0], ["2 · 4 = 8 V", DR.volt, 2], ["4 + 8 = 12 V", DR.volt, 4], ["Büyük dirence büyük", 0, 5], ["gerilim düşer.", 0, 5]] : [["Eşdeğer direnç:", DR.direnc, 0], ["2 + 4 = 6 Ω", DR.direnc, 1], ["12 / 6 = 2 A", DR.akim, 3], ["Akım değişmedi:", 0, 4], ["6 Ω, ikisinin yerini", 0, 4], ["tutar.", 0, 4]]);
}
