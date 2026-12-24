// `shipCargo` (9. sınıf Kaldırma Kuvveti: gemi ve yük; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "yuklu", duration: 7 }, { name: "bosalt", duration: 9 }, { name: "nehir", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 210, n = f === "bosalt" ? 3 - Math.min(Math.floor(p * 3.6), 3) : 3, N = f === "nehir", dr = (N ? 62 + 14 * e(0.2, 0.6) : f === "bosalt" ? 62 - 13 * Math.min(p * 3.6, 3) : 62), c = N ? SU : TUZ, y = Y + dr; dolu(ctx, [[24, Y], [350, Y], [350, 330], [24, 330]], c, 0.3); const G1 = [[70, y - 92], [320, y - 92], [286, y], [104, y]]; dolu(ctx, G1, TC.soluk, 0.75); kalem(ctx, [...G1, G1[0]], TC.cizgi, 3); kutucuk(ctx, 86, y - 128, 34, 36, TC.cizgi, 0.4); for (let i = 0; i < n; i++) kutucuk(ctx, 140 + 50 * i, y - 124, 44, 32, [TC.kuvvet, TC.ivme, TC.konum][i], 0.6); kalem(ctx, [[24, Y], [350, Y]], c, 3); const L = 34 + 13 * n; ok(ctx, 170, y - 44, 170, y - 44 - L, TUZ, 6); ok(ctx, 220, y - 50, 220, y - 50 + L, TC.kuvvet, 6); m(ctx, 1, "*F*ₖ", 146, y - 60, TUZ, "center"); m(ctx, 1, "*G*", 246, y - 34, TC.kuvvet, "center"); m(ctx, 1, N ? "nehir (tatlı su)" : "deniz (tuzlu su)", 60, 316, TC.cizgi, "left", 16); satir(ctx, e, { yuklu: [["Çelik gemi içi boş", 0, 0], ["olduğu için çok su", 0, 0], ["yerinden oynatır.", 0, 0], ["Yüzer: *F*ₖ = *G*", TUZ, 3.4]], bosalt: [["Yük indikçe *G*", TC.kuvvet, 0], ["azalır, gemi yükselir.", 0, 0], ["*F*ₖ de azalır, çünkü", TUZ, 3], ["batan hacim azalır.", TUZ, 3]], nehir: [["Denizden nehre geç:", 0, 0], ["tatlı su daha az yoğun.", 0, 0], ["Aynı *F*ₖ için daha", TUZ, 3], ["çok hacim batar.", TUZ, 3]] }[f], 366, 110);
}
