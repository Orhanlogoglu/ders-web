// `gravityEverywhere` (9. sınıf Doğadaki Temel Kuvvetler: kütle çekimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "ogrenci", duration: 7 }, { name: "dunya", duration: 7 }, { name: "yorunge", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "ogrenci") { kalem(ctx, [[24, 280], [350, 280]], TC.cizgi, 3); insan(ctx, 110, 280, { renk: TC.hiz, s: 2 }); insan(ctx, 260, 280, { renk: TC.konum, s: 2, yon: -1 }); ok(ctx, 132, 210, 152, 210, TC.kuvvet, 3); ok(ctx, 238, 210, 218, 210, TC.kuvvet, 3); } else if (f === "dunya") { const L = Array.from({ length: 31 }, (_, i) => { const a = Math.PI * (1.12 + 0.76 * i / 30); return [185 + 230 * Math.cos(a), 480 + 230 * Math.sin(a)]; }); kalem(ctx, L, TC.hiz, 5); insan(ctx, 185, 250, { renk: TC.konum, s: 2 }); ok(ctx, 232, 190, 232, 190 + 110 * e(0.2, 0.45), TC.kuvvet, 7); m(ctx, e(0.45, 0.55), "ağırlık", 246, 200, TC.kuvvet); } else { const a = PI2 * p - 0.6, x = 185 + 125 * Math.cos(a), y = 195 + 125 * Math.sin(a); disk(ctx, 185, 195, 38, alfaRenk(TC.hiz, 0.8)); cember(ctx, 185, 195, 125, alfaRenk(TC.cizgi, 0.45), 1.6); disk(ctx, x, y, 13, TC.konum); ok(ctx, x - 16 * Math.cos(a), y - 16 * Math.sin(a), x - 62 * Math.cos(a), y - 62 * Math.sin(a), TC.kuvvet, 4.6); m(ctx, 1, "Dünya", 185, 196, TC.cizgi, "center", 15); } satir(ctx, e, { ogrenci: [["İki öğrenci de", 0, 0], ["birbirini çeker.", 0, 0], ["Ama bu kuvvet", TC.kuvvet, 2.4], ["hissedilmeyecek", TC.kuvvet, 2.4], ["kadar küçüktür.", TC.kuvvet, 2.4]], dunya: [["Kütle çok büyükse", 0, 0], ["çekim belirginleşir:", 0, 0], ["ağırlığımız, Dünya'nın", TC.konum, 2.6], ["bizi çekmesidir.", TC.konum, 2.6]], yorunge: [["Aynı kuvvet Ay'ı", 0, 0], ["yörüngede tutar.", 0, 0], ["Yalnızca çeker,", TC.konum, 2.6], ["menzili sonsuzdur.", TC.konum, 2.6]] }[f], 366, 120);
}
