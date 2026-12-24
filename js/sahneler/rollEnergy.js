// `rollEnergy` (12. sınıf Çembersel Hareket: enerjinin öteleme ve dönmeye paylaşılması; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "pay", duration: 9 }, { name: "esit", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const bar = (x, y0, H, o, d, q, ad, c) => { const a = H * o * q, z = H * d * q; if (a > 1) kutucuk(ctx, x - 27, y0 - a, 54, a, TC.hiz, 0.5, 2.4); if (z > 1) kutucuk(ctx, x - 27, y0 - a - z, 54, z, TC.ivme, 0.55, 2.4); yazi(ctx, ad, x, y0 + 18, { hiza: "center", boyut: 17, renk: c, ag: 700 }); };
  kalem(ctx, [[24, 310], [f === "pay" ? 372 : 330, 310]], TC.cizgi, 2.4);
  if (f === "pay") { [["küp", 1, "0"], ["küre", 5 / 7, "%29"], ["disk", 2 / 3, "%33"], ["halka", 0.5, "%50"]].forEach(([ad, o, y], i) => { const q = e(0.05 + 0.1 * i, 0.4 + 0.1 * i); bar(66 + 88 * i, 310, 200, o, 1 - o, q, ad, TC.cizgi); if (i) m(ctx, e(0.6, 0.8), y, 66 + 88 * i, 310 - 200 * o - 100 * (1 - o), TC.cizgi, "center", 17); }); m(ctx, 1, "Aynı yükseklikten inen, eşit kütleli cisimler", 210, 64, TC.cizgi, "center", 17); satir(ctx, e, [["dönme payı", TC.ivme, 0], ["öteleme payı", TC.hiz, 0], ["*I* büyükse dönmeye", 0, 4], ["çok pay gider,", 0, 4], ["*v* küçük kalır.", TC.hiz, 4]], 398, 140); return; }
  bar(110, 310, 112, 1, 0.5, e(0.05, 0.5), "disk", TC.konum); bar(240, 310, 112, 1, 1, e(0.05, 0.5), "halka", TC.kuvvet); satir(ctx, e, [["Aynı *m*, *R* ve *v*:", 0, 0], ["öteleme enerjileri", TC.hiz, 1], ["eşit.", TC.hiz, 1], ["Halkanın *I*'sı büyük:", TC.ivme, 3], ["dönme enerjisi büyük.", TC.ivme, 3], ["Halkayı durdurmak", 0, 5], ["daha çok iş ister.", 0, 5]], 360, 100);
}
