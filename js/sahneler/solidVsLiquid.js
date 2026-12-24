// `solidVsLiquid` (9. sınıf Sıvılarda Basınç: katı ve sıvı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "dik", duration: 8 }, { name: "bozuk", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const B = f === "bozuk", Y = 280; kalem(ctx, [[24, Y], [350, Y]], TC.cizgi, 3); if (!B) { kutucuk(ctx, 60, Y - 130, 90, 130, TC.ivme, 0.4, 3); kap(ctx, 220, Y, 90, 150, 130); olcuDusey(ctx, 40, Y - 130, Y, TC.konum); m(ctx, 1, "*h*", 26, Y - 65, TC.konum, "center"); m(ctx, 1, "katı", 105, Y - 65, TC.cizgi, "center"); m(ctx, 1, "sıvı", 265, Y - 65, TC.cizgi, "center"); } else { const K = [[86, Y], [124, Y], [160, Y - 130], [50, Y - 130]], L = [[246, Y], [284, Y], [320, Y - 130], [210, Y - 130]]; dolu(ctx, K, TC.ivme, 0.4); kalem(ctx, [...K, K[0]], TC.ivme, 3); dolu(ctx, L, SU, 0.35); kalem(ctx, [[204, Y - 150], [246, Y], [284, Y], [326, Y - 150]], TC.cizgi, 3); m(ctx, 1, "katı", 105, Y - 80, TC.cizgi, "center"); m(ctx, 1, "sıvı", 265, Y - 80, TC.cizgi, "center"); for (const [x, l] of [[92, 56], [105, 56], [118, 56], [252, 30], [265, 30], [278, 30]]) ok(ctx, x, Y + 6, x, Y + 6 + l, TC.kuvvet, 3); } if (!B) for (const x of [75, 105, 135, 235, 265, 295]) ok(ctx, x, Y + 6, x, Y + 40, TC.kuvvet, 3); satir(ctx, e, B ? [["Daralan katıda bütün", 0, 0], ["ağırlık küçük tabana", 0, 0], ["biner: *P* = *G* / *A*", TC.ivme, 0], ["Sıvıda eğik duvarlar", SU, 4], ["yükün bir bölümünü", SU, 4], ["taşır: *P* = *h*·*d*·*g*", SU, 4]] : [["Düzgün blokta", 0, 0], ["*G* = *h*·*A*·*d*·*g*", TC.ivme, 1], ["*P* = *G* / *A* = *h*·*d*·*g*", TC.konum, 2.4], ["Sıvıda da aynı", SU, 4.4], ["bağıntı çıkar.", SU, 4.4]], 366, 110);
}
