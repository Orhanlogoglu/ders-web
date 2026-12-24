// `parallelCircuit` (10. sınıf Dirençlerin Bağlanması: paralel bağlama, 12 V, 6 Ω ve 12 Ω; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "gerilim", duration: 7 }, { name: "akim", duration: 8 }, { name: "esdeger", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = [60, 190, 310], Y0 = 90, Y1 = 290;
  const tek = f === "esdeger" ? e(0.1, 0.3) : 0;
  hat(ctx, [60, Y0], [60, Y1], [[100, 7]]); pil(ctx, 60, 190, { dik: true }); yazi(ctx, "12 V", 86, 190, { renk: DR.volt, ag: 700 });
  if (tek < 1) saydam(ctx, 1 - tek, () => { hat(ctx, [60, Y0], [310, Y0], f === "akim" ? [[65, 16]] : []); hat(ctx, [60, Y1], [310, Y1]); [[190, "6 Ω"], [310, "12 Ω"]].forEach(([x, t]) => { hat(ctx, [x, Y0], [x, Y1], [[100, 26]]); direnc(ctx, x, 190, { dik: true }); yazi(ctx, t, x - 16, 190, { hiza: "right", renk: DR.direnc, ag: 700 }); }); disk(ctx, 190, Y0, 4.5, TC.cizgi); disk(ctx, 190, Y1, 4.5, TC.cizgi);
    yukler(ctx, cevre(60, Y0, 190, Y1), -0.7 * p, 14); yukler(ctx, cevre(60, Y0, 310, Y1), -0.35 * p, 10); });
  if (tek > 0) saydam(ctx, tek, () => { hat(ctx, [60, Y0], [250, Y0], [[65, 16]]); hat(ctx, [60, Y1], [250, Y1]); hat(ctx, [250, Y0], [250, Y1], [[100, 26]]); direnc(ctx, 250, 190, { dik: true }); yazi(ctx, "4 Ω", 234, 190, { hiza: "right", renk: DR.direnc, ag: 700 }); yukler(ctx, cevre(60, Y0, 250, Y1), -0.7 * p, 18); });
  if (f === "gerilim") [190, 310].forEach((x, i) => saydam(ctx, e(0.1 + 0.2 * i, 0.25 + 0.2 * i), () => { kalem(ctx, [[x, 142], [x + 26, 142], [x + 26, 238], [x, 238]], DR.volt, 2.4); }));
  if (f !== "gerilim") olcer(ctx, 125, Y0, "A", { deger: "3 A", yer: [0, 32] }); if (f === "akim") { saydam(ctx, e(0.15, 0.3), () => akimOku(ctx, 206, 128, [0, 1], "2 A", [26, 0])); saydam(ctx, e(0.3, 0.45), () => akimOku(ctx, 326, 128, [0, 1], null)); m(ctx, e(0.3, 0.45), "1 A", 310, 66, DR.akim, "center"); }
  satir(ctx, e, f === "gerilim" ? [["Kolların uçları aynı", 0, 0], ["iki noktaya bağlı:", 0, 0], ["*V*₁ = *V*₂ = 12 V", DR.volt, 2]] : f === "akim" ? [["12 / 6 = 2 A", DR.akim, 1], ["12 / 12 = 1 A", DR.akim, 2], ["Ana kol:", 0, 4], ["2 + 1 = 3 A", DR.akim, 4], ["Küçük dirençten", 0, 5], ["büyük akım geçer.", 0, 5]] : [["12 V / 3 A = 4 Ω", DR.direnc, 1], ["En küçük dirençten", 0, 3], ["(6 Ω) bile küçük:", 0, 3], ["yeni kol, akıma", 0, 4], ["yeni bir yol açar.", 0, 4]], 362);
}
