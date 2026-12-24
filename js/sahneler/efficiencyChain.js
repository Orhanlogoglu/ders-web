// `efficiencyChain` (12. sınıf Enerji, Maarif: ardışık sistemlerin verimi; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "zincir", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [["yakıt", 1000, TC.kuvvet], ["buhar", 800, TC.ivme], ["türbin", 400, TC.hiz], ["elektrik", 360, YESIL]], O = ["%80", "%50", "%90"]; L.forEach(([ad, v, c], i) => { const g = e(0.04 + 0.17 * i, 0.15 + 0.17 * i), y = 66 + 74 * i; saydam(ctx, g, () => { kutucuk(ctx, 100, y, 0.2 * v, 32, c, 0.5, 2.4); yazi(ctx, ad, 90, y + 16, { renk: c, hiza: "right", boyut: 18, ag: 700 }); yazi(ctx, `${v} J`, 110 + 0.2 * v, y + 16, { renk: c, boyut: 18, ag: 700 }); if (i) { ok(ctx, 120, y - 38, 120, y - 6, TC.cizgi, 3); yazi(ctx, O[i - 1], 134, y - 21, { boyut: 17, ag: 700 }); } }); });
  satir(ctx, e, [["Verimler çarpılır:", 0, 3.5], ["0,8 · 0,5 · 0,9", YESIL, 4.2], ["= 0,36 = %36", YESIL, 4.8], ["Zincir uzadıkça", TC.ivme, 5.6], ["toplam verim düşer.", TC.ivme, 5.6]], 378, 120);
}
