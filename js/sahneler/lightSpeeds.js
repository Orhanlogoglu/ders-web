// `lightSpeeds` (10. sınıf Dalgaların Yayılma Süratini Etkileyen Etmenler: elektromanyetik dalgaların sürati; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "esit", duration: 7 }, { name: "madde", duration: 7 }, { name: "gunes", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "gunes") { const Y = 140, q = sinirla(p / 0.6); disk(ctx, 60, Y, 34, TC.konum); disk(ctx, 520, Y, 14, TC.hiz); kalem(ctx, [[100, Y], [100 + 400 * q, Y]], TC.konum, 3.4); disk(ctx, 100 + 400 * q, Y, 6, TC.cizgi); m(ctx, 1, "Güneş", 60, Y + 58, TC.konum, "center"); m(ctx, 1, "Dünya", 520, Y + 40, TC.hiz, "center"); m(ctx, 1, `${Math.floor(500 * q)} s`, 300, Y - 34, TC.cizgi, "center", 22); ["Uzaklık: 150 000 000 km", "*t* = 150 000 000 / 300 000 = 500 s", "Işık yaklaşık 8 dakikada gelir"].forEach((s, i) => m(ctx, e(0.1 + 0.26 * i, 0.22 + 0.26 * i), s, 292, 258 + 36 * i, [TC.cizgi, TC.hiz, TC.konum][i], "center")); return; }
  const E = f === "esit", q = sinirla(p / 0.6), L = E ? [["radyo dalgası", 1, TC.kuvvet, 60], ["ışık", 1, TC.konum, 24], ["X ışını", 1, TC.hiz, 10]] : [["boşlukta", 1, TC.konum, 24], ["suda", 0.75, TC.hiz, 18], ["camda", 0.667, TC.surtunme, 16]]; L.forEach(([ad, v, r, l], i) => { const y = 92 + 60 * i, x1 = 160 + 380 * v * q; kalem(ctx, [[160, y], [540, y]], alfaRenk(r, 0.25), 1.4); kalem(ctx, egri((x) => y - 14 * Math.sin(PI2 * (x - x1) / l), 160, Math.max(x1, 161), 260), r, 2.6); disk(ctx, x1, y, 6, r); yazi(ctx, ad, 148, y, { hiza: "right", ag: 700, renk: r }); }); if (E) { m(ctx, e(0.5, 0.62), "Boşlukta hepsi aynı süratle yayılır", 292, 290, TC.cizgi, "center"); m(ctx, e(0.68, 0.8), "yaklaşık 300 000 km/s", 292, 326, TC.konum, "center"); } else { m(ctx, e(0.5, 0.62), "Suda 225 000 km/s, camda yaklaşık 200 000 km/s", 292, 290, TC.cizgi, "center"); m(ctx, e(0.68, 0.8), "Işık maddede yavaşlar; ses ise boşlukta hiç yayılmaz", 292, 326, TC.konum, "center"); }
}
