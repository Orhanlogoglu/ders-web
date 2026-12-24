// `pulseReflection` (10. sınıf Dalgaların Temel Kavramları: atmanın sabit ve serbest uçtan yansıması; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "sabit", duration: 8 }, { name: "serbest", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = f === "serbest", Y = 170, W = 500, d = 80 + 860 * p, g = can(d, 48, 28), r = can(2 * W - d, S ? 48 : -48, 28), F = (x) => Y - g(x) - r(x); if (S) { kalem(ctx, [[W, 80], [W, 270]], TC.soluk, 5); cember(ctx, W, F(W), 9, TC.kuvvet, 3); } else { kutucuk(ctx, W, 90, 18, 160, TC.soluk, 0.45); disk(ctx, W, Y, 6, TC.kuvvet); } kalem(ctx, [[50, Y], [W, Y]], alfaRenk(TC.cizgi, 0.3), 1.4, { kesik: [6, 6] }); kalem(ctx, egri(F, 50, W, 180), TC.cizgi, 4); const G = d < W, x = G ? d : 2 * W - d; if (x > 60) ok(ctx, x - (G ? 24 : -24), G || S ? 88 : 252, x + (G ? 24 : -24), G || S ? 88 : 252, G ? TC.konum : TC.hiz, 3.4); m(ctx, e(0.06, 0.18), S ? "Uç bir halkaya bağlı: serbestçe inip çıkar" : "Uç duvara bağlı: kıpırdayamaz", 292, 306, TC.cizgi, "center"); m(ctx, e(0.6, 0.72), S ? "Tepe, tepe olarak geri döner" : "Tepe, çukur olarak geri döner", 292, 340, TC.hiz, "center");
}
