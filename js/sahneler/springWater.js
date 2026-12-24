// `springWater` (9. sınıf Kaldırma Kuvveti: nelere bağlı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "daldir", duration: 8 }, { name: "madde", duration: 7 }, { name: "hacim", duration: 7 }, { name: "sivi", duration: 7 }, { name: "derin", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "derin", H = f === "hacim", V = f === "sivi", M = f === "madde", hv = M ? 7.9 : H ? 5.4 : 2.7, Fk = H ? 2 : V ? 0.8 : 1, q = f === "daldir" ? e(0.35, 0.65) : 1, u = f === "daldir" ? -58 + 62 * q : D ? 4 + 46 * Math.max(0, Math.sin(PI2 * p) ** 2) : 4, F = hv - Fk * q, c = V ? YAG : SU; kap(ctx, 90, 330, 190, 150, 124 + (H ? 14 : 8) * q, { renk: c }); const k = dinamo(ctx, 185, 58 + u * (D ? 1 : 0.2), F, { max: M ? 10 : 6, boy: 80 }), bh = H ? 56 : 34, yb = 204 + u; kalem(ctx, [[185, k], [185, yb]], TC.cizgi, 2.4); kutucuk(ctx, 165, yb, 40, bh, M ? TC.kuvvet : TC.konum, 0.6, 2.8); if (q > 0.5) ok(ctx, 224, yb + bh + 6, 224, yb + bh + 6 - 34 * Fk - 14, TUZ, 6); m(ctx, 1, `${ond(F, 1)} N`, 212, 108, TC.konum, "left", 22); m(ctx, 1, `havada ${ond(hv, 1)} N`, 60, 108, TC.soluk, "center", 15); satir(ctx, e, { daldir: [["Havada 2,7 N, suda", 0, 0], ["1,7 N gösterir.", 0, 3], ["Fark, suyun yukarı", TUZ, 4], ["itmesidir:", TUZ, 4], ["*F*ₖ = 1,0 N", TUZ, 4]], madde: [["Aynı hacimde demir:", 0, 0], ["7,9 → 6,9 N", 0, 1.6], ["*F*ₖ yine 1,0 N.", TUZ, 3], ["Cismin maddesi", TC.konum, 4.6], ["önemli değil.", TC.konum, 4.6]], hacim: [["Batan hacim 2 katı:", 0, 0], ["5,4 → 3,4 N", 0, 1.6], ["*F*ₖ = 2,0 N", TUZ, 3], ["Hacimle doğru", TC.konum, 4.6], ["orantılı.", TC.konum, 4.6]], sivi: [["Su yerine yağ:", YAG, 0], ["2,7 → 1,9 N", 0, 1.6], ["*F*ₖ = 0,8 N", TUZ, 3], ["Sıvının yoğunluğuyla", TC.konum, 4.6], ["doğru orantılı.", TC.konum, 4.6]], derin: [["Tamamen battıktan", 0, 0], ["sonra derine in:", 0, 0], ["değer değişmez.", 0, 0], ["Derinlik *F*ₖ'yi", TC.konum, 3.4], ["değiştirmez.", TC.konum, 3.4]] }[f], 366, 120);
}
