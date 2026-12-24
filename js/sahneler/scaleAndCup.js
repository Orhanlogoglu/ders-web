// `scaleAndCup` (9. sınıf Kaldırma Kuvveti: baskül ve taşırma kabı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "baskul", duration: 9 }, { name: "tasir", duration: 8 }, { name: "yuzen", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "baskul") { const q = e(0.3, 0.6); kap(ctx, 110, 290, 150, 130, 88 + 8 * q); kutucuk(ctx, 96, 294, 178, 40, TC.soluk, 0.35, 3); m(ctx, 1, `${ond(20 + q, 1)} N`, 185, 314, TC.konum, "center", 20); const k = dinamo(ctx, 185, 58, 2.7 - q, { max: 5, boy: 66 }), y = 156 + 68 * q; kalem(ctx, [[185, k], [185, y]], TC.cizgi, 2.4); kutucuk(ctx, 168, y, 34, 32, TC.kuvvet, 0.6); m(ctx, 1, `${ond(2.7 - q, 1)} N`, 210, 96, TC.konum); } else { const Z1 = f === "yuzen", q = e(0.2, 0.5), r = e(0.35, 0.8), c = Z1 ? 0.6 : 1; kap(ctx, 70, 310, 130, 160, 126); kalem(ctx, [[200, 184], [226, 196]], TC.cizgi, 4); const y = Z1 ? 100 + (184 - 30 - 100) * q : 110 + 140 * q; if (Z1) kutucuk(ctx, 108, y, 54, 50, TC.konum, 0.6); else { kalem(ctx, [[135, 60], [135, y]], TC.cizgi, 2.4); kutucuk(ctx, 118, y, 34, 32, TC.kuvvet, 0.6); } if (r > 0.02 && r < 0.98) kalem(ctx, [[226, 196], [246, 214], [252, 300 - 60 * c * r]], SU, 4); kap(ctx, 222, 310, 80, 84, 64 * c * r); m(ctx, e(0.7, 0.82), Z1 ? "60 cm³, 0,6 N" : "100 cm³, 1,0 N", 262, 332, SU, "center", 16); } satir(ctx, e, { baskul: [["Cisim batınca", 0, 0], ["dinamometre 1,0 N", TC.konum, 2], ["azalır, baskül 1,0 N", TC.konum, 2], ["artar.", TC.konum, 2], ["Su cismi yukarı,", TUZ, 5], ["cisim suyu aşağı iter.", TUZ, 5]], tasir: [["Batan cisim kendi", 0, 0], ["hacmi kadar su taşırır.", 0, 0], ["Taşan suyun ağırlığı", TUZ, 3.6], ["= *F*ₖ", TUZ, 3.6], ["(Arşimet ilkesi)", TC.soluk, 5]], yuzen: [["0,6 N'luk tahta yüzer:", 0, 0], ["taşan su da 0,6 N.", SU, 3], ["Yüzen cisim kendi", TUZ, 4.6], ["ağırlığı kadar su", TUZ, 4.6], ["taşırır.", TUZ, 4.6]] }[f], 364, 120);
}
