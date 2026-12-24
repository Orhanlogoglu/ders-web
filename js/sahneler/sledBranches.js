// `sledBranches` (9. sınıf Fizik Biliminin Alt Dalları: kızakta iki dal; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "hareket", duration: 9 }, { name: "surtunme", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = f === "surtunme", t = 14 * p, A = S ? Math.exp(-t / 5) : 1, F = (x) => 290 - 190 * (1 - (x / 150) ** 2) + 0, u = 135 * A * Math.cos(1.5 * t), Yp = (x) => 100 + 190 * (1 - (x / 150) ** 2), x = 185 + u, y = Yp(u); kalem(ctx, egri((q) => Yp(q - 185), 40, 330, 60), S ? TC.kuvvet : TC.cizgi, 4); const eg = Math.atan(-380 * u / 22500); ctx.save(); ctx.translate(x, y - 3); ctx.rotate(eg); kutucuk(ctx, -18, -12, 36, 9, TC.konum, 0.7); disk(ctx, 0, -24, 8, TC.hiz); kalem(ctx, [[0, -17], [0, -10]], TC.hiz, 5); ctx.restore(); if (S) for (let i = 0; i < 4; i++) kalem(ctx, egri((q) => q, 0, 20, 10).map(([q]) => [150 + 24 * i + 3 * Math.sin(q / 3 + 20 * p), 300 + 24 - q + 10]), alfaRenk(TC.ivme, 1 - 0.6 * A), 2.6); satir(ctx, e, S ? [["Sürtünme var: kızak", TC.kuvvet, 0], ["her seferinde daha az", TC.kuvvet, 0], ["yükselir ve durur.", TC.kuvvet, 0], ["Kızak ve pist ısınır:", TC.ivme, 4], ["termodinamik", TC.konum, 5.5]] : [["Kızağın hızı ve", 0, 0], ["yüksekliği sürekli", 0, 0], ["değişir.", 0, 0], ["Kuvvet ve hareket:", TC.ivme, 3.4], ["mekanik", TC.konum, 4.6]]);
}
