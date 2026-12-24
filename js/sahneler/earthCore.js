// `earthCore` (10. sınıf Rezonans ve Deprem: deprem dalgaları ve Dünya'nın içi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "p", duration: 8 }, { name: "s", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 185, Y = 196, R = 142, S = f === "s", q = sinirla(p / 0.6), O = [X, Y - R]; disk(ctx, X, Y, R, alfaRenk(TC.ivme, 0.22)); cember(ctx, X, Y, R, TC.ivme, 3); disk(ctx, X, Y, 78, alfaRenk(TC.konum, 0.35)); cember(ctx, X, Y, 78, TC.konum, 2.6); disk(ctx, X, Y, 28, alfaRenk(TC.cizgi, 0.6)); cember(ctx, X, Y, 28, TC.cizgi, 2); for (let i = -6; i <= 6; i++) { const a = i * 0.2, d = [Math.sin(a), Math.cos(a)], L = 2 * R * Math.cos(a), b = R * Math.cos(a), h1 = 78 * 78 - (R * Math.sin(a)) ** 2, cek = h1 > 0 ? b - Math.sqrt(h1) : 1e9, son = S ? Math.min(L, cek) : L, s = Math.min(2 * R * q * (S ? 0.9 : 1.1), son), r = S ? TC.hiz : TC.kuvvet; kalem(ctx, [O, [O[0] + d[0] * s, O[1] + d[1] * s]], alfaRenk(r, 0.9), 2.2); if (S && s >= cek) disk(ctx, O[0] + d[0] * s, O[1] + d[1] * s, 4, TC.kuvvet); } disk(ctx, ...O, 9, TC.konum); m(ctx, 1, "deprem", X + 16, O[1] - 8, TC.konum, "left", 16); m(ctx, 1, "manto", X, Y + 112, TC.ivme, "center", 15); m(ctx, 1, "dış çekirdek", X, Y + 54, TC.konum, "center", 15); satir(ctx, e, S ? [["S dalgası sıvıda", TC.hiz, 0], ["yayılmaz.", TC.hiz, 0], ["Dış çekirdekte durur;", TC.kuvvet, 3], ["öbür yandaki", TC.kuvvet, 3], ["istasyonlara gelmez.", TC.kuvvet, 3], ["Demek ki dış çekirdek", TC.konum, 6], ["sıvıdır.", TC.konum, 6]] : [["P dalgası katıda da", TC.kuvvet, 0], ["sıvıda da yayılır.", TC.kuvvet, 0], ["Dünya'nın öbür yanına", 0, 3], ["ulaşır.", 0, 3], ["(Yollar basitleştirildi:", TC.soluk, 5], ["gerçekte kıvrılır.)", TC.soluk, 5]], 372);
}
