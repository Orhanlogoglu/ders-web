// `lightQuantities` (11. sınıf Optik; web'e özel, 2026-12-24): ışık akısı, ışık şiddeti, aydınlanma. 400 lm: 2 m² → 200 lx, 1 m² → 400 lx.
import { TC, saydam, evre, alfaRenk, karistir, kalem, olcuYatay } from "../anim/teknikCizim.js";
import { arka, yazi, etik, cokgen } from "./_manyetikKuvvet.js";
import { isin, lamba, nokta, DER } from "./_optik.js";
export const fazlar = [{ name: "aki", duration: 5 }, { name: "siddet", duration: 5 }, { name: "yansitici", duration: 6 }, { name: "aydinlanma", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 340, y, { renk, ag: 700 })), X = 165, Y = 205;
  if (f !== "aydinlanma") {
    const T = f === "yansitici" ? e(0.1, 0.55) : 0;
    for (let i = 0; i < 16; i++) { const a0 = i * 22.5 - 168.75, a = karistir(a0, a0 * 0.17, T) * DER, iceri = Math.abs(a0) < 24; saydam(ctx, f === "siddet" && !iceri ? 1 - 0.8 * e(0.1, 0.4) : 1, () => isin(ctx, [nokta(X, Y, 20, a), nokta(X, Y, 135, a)], f === "aki" ? e(0, 0.5) : 1, { kal: f === "siddet" && iceri ? 3.4 : 2.2 })); }
    if (f === "siddet") saydam(ctx, e(0.2, 0.45), () => cokgen(ctx, [[X + 14, Y], nokta(X, Y, 140, 27 * DER), nokta(X, Y, 140, -27 * DER)], { zeminli: false, dolgu: alfaRenk(TC.konum, 0.16), renk: alfaRenk(TC.konum, 0.5), kal: 1.2 }));
    if (T > 0) saydam(ctx, T, () => kalem(ctx, Array.from({ length: 21 }, (_, i) => { const t = -1 + i / 10; return [X - 34 + 40 * t * t, Y + 46 * t]; }), TC.cizgi, 4));
    lamba(ctx, X, Y, 13);
  } else {
    const k = karistir(110, 55, e(0.5, 0.75)), yy = 300; cokgen(ctx, [[X, 100], [X + k, yy], [X - k, yy]], { zeminli: false, dolgu: alfaRenk(TC.konum, 0.1 + 11 / k), renk: alfaRenk(TC.konum, 0.6), kal: 1.4 }); for (let i = -2; i <= 2; i++) isin(ctx, [[X, 100], [X + i * k / 2, yy]], e(0, 0.25), { kal: 2.2 }); lamba(ctx, X, 90, 13); kalem(ctx, [[30, yy], [300, yy]], TC.cizgi, 3); olcuYatay(ctx, yy + 20, X - k, X + k, TC.hiz); yazi(ctx, p < 0.5 ? "2 m²" : p > 0.74 ? "1 m²" : "", X, yy + 48, { hiza: "center", renk: TC.hiz, ag: 700 });
  }
  if (f === "aki") { sag(1, "Işık akısı *Φ*", 90, TC.konum); sag(e(0.3, 0.5), "Kaynaktan her yöne", 150); sag(e(0.3, 0.5), "çıkan toplam ışık", 180); sag(e(0.6, 0.75), "Birimi: lümen (lm)", 230); }
  if (f === "siddet") { sag(1, "Işık şiddeti *I*", 90, TC.konum); sag(e(0.3, 0.5), "Belli bir yöne giden", 150); sag(e(0.3, 0.5), "ışığın yoğunluğu", 180); sag(e(0.6, 0.75), "Birimi: kandela (cd)", 230); }
  if (f === "yansitici") { sag(1, "Yansıtıcı takılınca", 90, TC.konum); sag(e(0.55, 0.7), "Akı neredeyse aynı", 150); sag(e(0.7, 0.85), "Öne giden ışık sıklaştı:", 200); sag(e(0.7, 0.85), "o yönde *I* büyüdü", 230, TC.konum); }
  if (f === "aydinlanma") { sag(1, "Aydınlanma *E*", 90, TC.konum); sag(e(0.1, 0.25), "Birim alana düşen akı", 140); sag(e(0.1, 0.25), "Birimi: lüks (lx)", 170); sag(e(0.25, 0.4), "400 lm / 2 m² = 200 lx", 230, TC.hiz); sag(e(0.78, 0.9), "400 lm / 1 m² = 400 lx", 266, TC.hiz); }
}
