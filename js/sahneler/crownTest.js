// `crownTest` (9. sınıf Kaldırma Kuvveti: tacı sınamak; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "kutle", duration: 7 }, { name: "hacim", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kutle") { kalem(ctx, [[185, 110], [185, 300]], TC.cizgi, 5); kalem(ctx, [[130, 300], [240, 300]], TC.cizgi, 5); kalem(ctx, [[80, 120], [290, 120]], TC.konum, 5); for (const x of [80, 290]) kalem(ctx, [[x - 40, 210], [x, 120], [x + 40, 210], [x - 40, 210]], TC.soluk, 2.6); kalem(ctx, [[56, 206], [50, 170], [66, 186], [80, 164], [94, 186], [110, 170], [104, 206], [56, 206]], TC.konum, 3.4); kutucuk(ctx, 270, 184, 40, 22, TC.konum, 0.8); m(ctx, 1, "taç", 80, 234, TC.konum, "center", 16); m(ctx, 1, "altın", 290, 234, TC.konum, "center", 16); m(ctx, 1, "ikisi de 1930 g", 185, 334, TC.cizgi, "center"); } else { const q = e(0.1, 0.4); [[100, 125], [260, 100]].forEach(([x, V], i) => { const r = 0.42 * V * q, y = 140 + 110 * q; kap(ctx, x - 55, 310, 110, 170, 100 + r, { renk: SU }); kalem(ctx, [[x - 66, 210], [x - 48, 210]], TC.soluk, 3); if (i) kutucuk(ctx, x - 20, y + 14, 40, 22, TC.konum, 0.8); else kalem(ctx, [[x - 24, y + 36], [x - 30, y], [x - 14, y + 16], [x, y - 6], [x + 14, y + 16], [x + 30, y], [x + 24, y + 36], [x - 24, y + 36]], TC.konum, 3.4); m(ctx, e(0.45, 0.55), `${V} cm³`, x, 334, i ? TUZ : TC.kuvvet, "center"); }); } satir(ctx, e, f === "kutle" ? [["Kütleler eşit: terazi", 0, 0], ["farkı göstermez.", 0, 0], ["Ama saf altın 1 cm³'te", TC.konum, 3], ["19,3 g'dır:", TC.konum, 3], ["1930 / 19,3 = 100 cm³", TC.konum, 3]] : [["Suya batır: taç daha", 0, 0], ["çok su yükseltir.", TC.kuvvet, 0], ["1930 / 125 = 15,4", 0, 3.4], ["19,3 değil:", 0, 3.4], ["taç saf altın değil!", TC.kuvvet, 5]], 366, 120);
}
