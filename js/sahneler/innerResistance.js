// `innerResistance` (10. sınıf Üreteçlerin Bağlanması: elektromotor kuvvet ve iç direnç, 12 V, 1 Ω (zenginleştirme); web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "acik", duration: 6 }, { name: "yuk", duration: 7 }, { name: "kisa", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f !== "kisa") { const y = f === "yuk", k = y ? e(0.08, 0.2) : 0, X0 = 90, X1 = 320, Y0 = 80, Y1 = 290; kalem(ctx, [[50, 110], [130, 110], [130, 262], [50, 262], [50, 110]], TC.konum, 2, { kesik: [7, 6] }); hat(ctx, [X0, Y0], [X0, Y1], [[62, 7], [145, 26]]); pil(ctx, X0, 142, { dik: true, isaret: false }); direnc(ctx, X0, 225, { dik: true, renk: TC.kuvvet }); yazi(ctx, "*ε* = 12 V", 140, 142, { renk: DR.volt, ag: 700 }); yazi(ctx, "*r* = 1 Ω", 140, 225, { renk: TC.kuvvet, ag: 700 }); hat(ctx, [X0, Y0], [X1, Y0], [[125, 17]]); anahtar(ctx, 215, Y0, k); hat(ctx, [X1, Y0], [X1, Y1], [[105, 26]]); direnc(ctx, X1, 185, { dik: true }); yazi(ctx, "5 Ω", X1 - 18, 185, { hiza: "right", renk: DR.direnc, ag: 700 }); hat(ctx, [X0, Y1], [X1, Y1]); if (k > 0.9) yukler(ctx, cevre(X0, Y0, X1, Y1), -0.5 * p, 18);
    satir(ctx, e, y ? [["Toplam: 5 + 1 = 6 Ω", DR.direnc, 1], ["12 / 6 = 2 A", DR.akim, 2], ["Pilin içinde:", 0, 3], ["2 · 1 = 2 V kaybolur", TC.kuvvet, 3], ["Uçlarında 12 − 2", DR.volt, 5], ["= 10 V kalır.", DR.volt, 5]] : [["Gerçek pilin içinde", 0, 0], ["küçük bir direnç var.", TC.kuvvet, 0], ["Akım yokken uçlarında", 0, 3], ["*ε* okunur: 12 V", DR.volt, 3]], 358); return; }
  const A = grafik(ctx, { x: 70, y: 76, w: 270, h: 230 }, { x: [0, 12], y: [0, 12], xs: [2, 4, 6, 8, 10, 12], ys: [4, 8, 10, 12], yAd: "*V* (V)", xAd: "*I* (A)", renk: DR.volt }), I = 12 * e(0.1, 0.6); A.cizgi([[0, 12], [I, 12 - I]], DR.volt, 3.4); if (I >= 2) { A.nokta(2, 10, TC.konum, 6); yazi(ctx, "2 A, 10 V", A.X(2) + 14, A.Y(10) - 8, { renk: TC.konum, ag: 700 }); } A.nokta(I, 12 - I, TC.ivme, 6.5); satir(ctx, e, [["Akım arttıkça", 0, 0], ["*V* = *ε* − *I*·*r* azalır.", DR.volt, 0], ["Uçlar birleşirse", TC.kuvvet, 4], ["12 / 1 = 12 A:", TC.kuvvet, 4], ["pil çok ısınır!", TC.kuvvet, 4]], 366, 100);
}
