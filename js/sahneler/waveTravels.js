// `waveTravels` (10. sınıf Dalgaların Temel Kavramları: atma, dalga dizisi, taneciğin hareketi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "atma", duration: 8 }, { name: "dizi", duration: 8 }, { name: "enerji", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = f === "atma", Y = 190, x0 = 60 + 640 * p, F = A ? (x) => Y - can(x0 - 40, 60)(x) : (x) => { const u = 8 * p * 60 - (x - 60); return Y - (u > 0 ? 44 * Math.sin(PI2 * u / 120) * Math.min(u / 60, 1) : 0); }; kalem(ctx, egri((x) => F(x), 60, 540, 160), TC.cizgi, 3.6); kalem(ctx, [[60, Y], [540, Y]], alfaRenk(TC.cizgi, 0.3), 1.4, { kesik: [6, 6] }); kutucuk(ctx, 532, Y - 40, 14, 80, TC.soluk, 0.4); disk(ctx, 60, F(60), 11, TC.ivme); const xb = 300; disk(ctx, xb, F(xb), 9, TC.kuvvet); kalem(ctx, [[xb, Y - 78], [xb, Y + 60]], alfaRenk(TC.kuvvet, 0.35), 1.4, { kesik: [4, 6] }); m(ctx, 1, "bant", xb, Y + 82, TC.kuvvet, "center"); m(ctx, 1, "el", 60, Y + 82, TC.ivme, "center"); if (A && x0 < 560) ok(ctx, x0 - 20, 96, x0 + 40, 96, TC.hiz, 3.4); if (!A) ok(ctx, 400, 96, 470, 96, TC.hiz, 3.4);
  const L = A ? ["El bir kez kalkıp indi: ipte tek bir atma ilerliyor.", "Bant yalnızca yukarı çıkıp indi, yerinde kaldı."] : f === "dizi" ? ["El sürekli titreşirse art arda dalgalar oluşur.", "İpin her noktası elin hareketini sırayla tekrarlar."] : ["Dalga sağa ilerler, bant aşağı yukarı titreşir.", "Taşınan ip değil, enerjidir."]; m(ctx, e(0.08, 0.2), L[0], 292, 322, TC.cizgi, "center"); m(ctx, e(0.5, 0.62), L[1], 292, 354, TC.konum, "center");
}
