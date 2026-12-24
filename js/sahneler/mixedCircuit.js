// `mixedCircuit` (10. sınıf Dirençlerin Bağlanması: birleşik devre adım adım, 18 V, 4 Ω + (3 Ω ∥ 6 Ω); web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "devre", duration: 5 }, { name: "paralel", duration: 7 }, { name: "seri", duration: 7 }, { name: "geri", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y0 = 90, Y1 = 290, q1 = f === "paralel" ? e(0.15, 0.4) : f === "seri" ? 1 - e(0.1, 0.35) : 0, q2 = f === "seri" ? e(0.1, 0.35) : 0, q0 = f === "devre" || f === "geri" ? 1 : f === "paralel" ? 1 - q1 : 0;
  hat(ctx, [50, Y0], [50, Y1], [[100, 7]]); pil(ctx, 50, 190, { dik: true }); yazi(ctx, "18 V", 76, 190, { renk: DR.volt, ag: 700 });
  if (q0 > 0) saydam(ctx, q0, () => { hat(ctx, [50, Y0], [320, Y0], [[80, 26]]); direnc(ctx, 130, Y0); yazi(ctx, "4 Ω", 130, Y0 - 30, { hiza: "center", renk: DR.direnc, ag: 700 }); hat(ctx, [50, Y1], [320, Y1]); [[215, "3 Ω"], [320, "6 Ω"]].forEach(([x, t]) => { hat(ctx, [x, Y0], [x, Y1], [[100, 26]]); direnc(ctx, x, 190, { dik: true }); yazi(ctx, t, x - 16, 190, { hiza: "right", renk: DR.direnc, ag: 700 }); }); disk(ctx, 215, Y0, 4.5, TC.cizgi); disk(ctx, 215, Y1, 4.5, TC.cizgi); if (f === "geri") { yukler(ctx, cevre(50, Y0, 215, Y1), -0.7 * p, 14); yukler(ctx, cevre(50, Y0, 320, Y1), -0.35 * p, 10); } });
  if (q1 > 0) saydam(ctx, q1, () => { hat(ctx, [50, Y0], [265, Y0], [[80, 26]]); direnc(ctx, 130, Y0); yazi(ctx, "4 Ω", 130, Y0 - 30, { hiza: "center", renk: DR.direnc, ag: 700 }); hat(ctx, [50, Y1], [265, Y1]); hat(ctx, [265, Y0], [265, Y1], [[100, 26]]); direnc(ctx, 265, 190, { dik: true, renk: TC.konum }); yazi(ctx, "2 Ω", 249, 190, { hiza: "right", renk: TC.konum, ag: 700 }); });
  if (q2 > 0) saydam(ctx, q2, () => { hat(ctx, [50, Y0], [265, Y0], [[107, 40]]); direnc(ctx, 157, Y0, { b: 40, renk: TC.konum }); yazi(ctx, "6 Ω", 157, Y0 - 30, { hiza: "center", renk: TC.konum, ag: 700 }); hat(ctx, [265, Y0], [265, Y1]); hat(ctx, [50, Y1], [265, Y1], [[107, 16]]); olcer(ctx, 157, Y1, "A", { deger: "3 A" }); yukler(ctx, cevre(50, Y0, 265, Y1), -0.6 * p, 18); });
  if (f === "devre" || f === "paralel") saydam(ctx, f === "devre" ? e(0.4, 0.6) : 1 - e(0.05, 0.2), () => kalem(ctx, [[168, 118], [344, 118], [344, 262], [168, 262], [168, 118]], TC.konum, 2, { kesik: [7, 6] }));
  if (f === "geri") { m(ctx, e(0.1, 0.25), "12 V", 130, 126, DR.volt, "center"); m(ctx, e(0.3, 0.45), "2 A", 215, 316, DR.akim, "center"); m(ctx, e(0.45, 0.6), "1 A", 320, 316, DR.akim, "center"); }
  satir(ctx, e, f === "devre" ? [["En içteki gruptan", 0, 0], ["başlanır: 3 Ω ile 6 Ω", 0, 0], ["paraleldir.", TC.konum, 0]] : f === "paralel" ? [["3 · 6 / (3 + 6)", TC.konum, 1], ["= 2 Ω", TC.konum, 1], ["İki direncin yerine", 0, 3], ["tek direnç kondu.", 0, 3]] : f === "seri" ? [["4 + 2 = 6 Ω", TC.konum, 1], ["18 / 6 = 3 A", DR.akim, 3], ["Ana kol akımı 3 A.", 0, 4]] : [["4 Ω: 3 · 4 = 12 V", DR.volt, 0], ["Kollar: 18 − 12", DR.volt, 1], ["= 6 V", DR.volt, 1], ["6 / 3 = 2 A", DR.akim, 2], ["6 / 6 = 1 A", DR.akim, 3], ["2 + 1 = 3 A", DR.akim, 5]], 364);
}
