// `shipSlide` (12. sınıf Enerji, Maarif: kızakta gemi ve yağın etkisi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { yigin } from "./_enerjiMavi.js";
export const fazlar = [{ name: "kuru", duration: 8 }, { name: "yagli", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Yg = f === "yagli", z = e(0.05, 0.75), A = [30, 290], B = [330, 160], P = [A[0] + 40 + 200 * z, 0], ey = (x) => A[1] + (B[1] - A[1]) * (x - A[0]) / (B[0] - A[0]), a = Math.atan2(B[1] - A[1], B[0] - A[0]); kalem(ctx, [A, B, [330, 290], A], TC.cizgi, 3); for (let x = 50; x < 326; x += 28) kure(ctx, x, ey(x) + 5, 5, Yg ? TC.konum : TC.ivme, 0.6, 2); const R = (u, v) => [P[0] + u * Math.cos(a) + v * Math.sin(a), ey(P[0]) + u * Math.sin(a) - v * Math.cos(a)], G = [R(-46, 26), R(-30, 2), R(34, 2), R(56, 30)]; dolu(ctx, G, TC.hiz, 0.4); kalem(ctx, [...G, G[0]], TC.hiz, 2.8); kalem(ctx, [R(4, 28), R(4, 84)], TC.cizgi, 3); const Y2 = [R(8, 80), R(40, 42), R(8, 40)]; dolu(ctx, Y2, TC.cizgi, 0.3); kalem(ctx, [...Y2, Y2[0]], TC.cizgi, 2.2); ok(ctx, ...R(58, 14), ...R(Yg ? 90 : 122, 14), TC.kuvvet, 5);
  const T = Yg ? 250 : 500; yigin(ctx, 40, 330, 290 * T / 500, 26, T, [[200 * z, TC.konum], [(T - 200) * z, TC.ivme]]); m(ctx, 1, "yükseklik", 40, 312, TC.konum, "left", 16); m(ctx, 1, "ısı", 40 + 290 * T / 500, 312, TC.ivme, "right", 16);
  satir(ctx, e, Yg ? [["Yağlı kızak:", TC.konum, 0], ["sürtünme azalır.", 0, 0.5], ["Verilen iş 250 kJ", 0, 2.5], ["verim = 200 / 250", YESIL, 4], ["= %80", YESIL, 4.6]] : [["Kuru kızak:", TC.ivme, 0], ["Verilen iş 500 kJ", 0, 1], ["Gemi 200 kJ kazandı.", TC.konum, 2.5], ["verim = 200 / 500", YESIL, 4], ["= %40", YESIL, 4.6], ["(örnek değerler)", TC.soluk, 5.4]], 372, 90);
}
