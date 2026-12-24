// `wireResistance` (10. sınıf Ohm Yasası; web'e özel, 2026-12-24): boy 2 kat → R 2 kat; kesit 2 kat → R yarı; bakır–demir.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "boy", duration: 6 }, { name: "kesit", duration: 6 }, { name: "madde", duration: 6 }, { name: "cek", duration: 8 }];
const cubuk = (ctx, x, y, L, r, renk) => { dolu(ctx, [[x, y - r], [x + L, y - r], [x + L, y + r], [x, y + r]], renk, 0.4); kalem(ctx, [[x, y - r], [x + L, y - r]], renk, 2.4); kalem(ctx, [[x, y + r], [x + L, y + r]], renk, 2.4); for (const [q, son] of [[x, 0], [x + L, 1]]) kalem(ctx, Array.from({ length: 21 }, (_, i) => [q + r * 0.4 * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]), renk, 2.2); };
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), g = e(0.1, 0.5); arka(ctx, w, h, kare, ortam); const U = [110, 220];
  const D = { boy: [["*L*", 130, 13, TC.ivme, 8], ["2*L*", 130 + 130 * g, 13, TC.ivme, 8 + 8 * g]], kesit: [["*A*", 230, 11, TC.ivme, 8], ["2*A*", 230, 11 * Math.sqrt(1 + g), TC.ivme, 8 / (1 + g)]], madde: [["bakır", 230, 13, TC.ivme, 1], ["demir", 230, 13, TC.cizgi, 1 + 4.7 * g]], cek: [["*L*, *A*", 130, 18, TC.ivme, 8], ["2*L*, *A*/2", 130 + 130 * g, 18 / Math.sqrt(1 + g), TC.ivme, 8 * (1 + g) ** 2]] }[f];
  D.forEach(([ad, L, r, c, R], i) => { cubuk(ctx, 40, U[i], L, r, c); yazi(ctx, ad, 40 + L / 2, U[i] - r - 22, { hiza: "center", ag: 700, renk: c }); }); const mx = f === "cek" ? 32 : f === "madde" ? 6 : 16; cubuklar(ctx, { x: 390, y: 290, w: 50, ara: 34, h: 190, cok: mx, birim: "" }, D.map(([ad, , , c, R], i) => [f === "madde" ? ad : `${i + 1}. tel`, R, i ? DR.direnc : TC.soluk, f === "madde" ? (i ? `${ond(R, 1)} kat` : "1") : `${ond(R)} Ω`]));
  const T = { boy: ["Boy 2 katına çıkınca direnç 2 katına çıkar", "Yol uzar, elektronlar daha çok engelle karşılaşır"], kesit: ["Kesit 2 katına çıkınca direnç yarıya iner", "Geniş yolda yükler daha kolay ilerler"], madde: ["Aynı boy ve kesitte demirin direnci daha büyük", "Kabloların bakırdan yapılmasının bir nedeni bu"], cek: ["Tel çekilip uzatılınca aynı zamanda incelir", "Boy 2 kat, kesit yarı: direnç 4 katına çıkar"] }[f]; m(ctx, e(0.52, 0.66), T[0], 292, 340, DR.direnc, "center"); m(ctx, e(0.7, 0.84), T[1], 292, 370, TC.cizgi, "center");
}
