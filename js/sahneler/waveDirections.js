// `waveDirections` (10. sınıf Dalgaların Sınıflandırılması: enine, boyuna ve ikisi birden; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "enine", duration: 8 }, { name: "boyuna", duration: 8 }, { name: "ikisi", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = 4 * p, Y = 170, k = PI2 / 170; m(ctx, 1, "ilerleme yönü", 420, 60, TC.hiz, "center", 16); ok(ctx, 480, 60, 545, 60, TC.hiz, 3.4);
  if (f === "enine") { const F = (x) => Y - 52 * Math.sin(k * x - PI2 * t / 2); kalem(ctx, egri(F, 40, 545, 160), alfaRenk(TC.cizgi, 0.5), 2); for (let x = 45; x < 545; x += 20) disk(ctx, x, F(x), x === 285 ? 9 : 5, x === 285 ? TC.kuvvet : TC.cizgi); ok(ctx, 285, Y, 285, Y - 84, alfaRenk(TC.kuvvet, 0.7), 2.4); ok(ctx, 285, Y, 285, Y + 84, alfaRenk(TC.kuvvet, 0.7), 2.4); m(ctx, 1, "Enine dalga", 40, 60, TC.konum); m(ctx, e(0.1, 0.22), "Tanecik yukarı aşağı titreşir: ilerlemeye dik", 292, 300, TC.kuvvet, "center"); m(ctx, e(0.4, 0.52), "Örnek: ipteki dalga, ışık", 292, 334, TC.cizgi, "center"); return; }
  if (f === "boyuna") { const X = Array.from({ length: 41 }, (_, i) => { const x = 50 + 12 * i; return x + 13 * Math.sin(k * x - PI2 * t / 2); }); halkalar(ctx, X, Y, 32, alfaRenk(TC.cizgi, 0.85)); halkalar(ctx, [X[20]], Y, 38, TC.kuvvet); ok(ctx, 290, 238, 340, 238, TC.kuvvet, 2.6); ok(ctx, 290, 238, 240, 238, TC.kuvvet, 2.6); m(ctx, 1, "Boyuna dalga", 40, 60, TC.konum); m(ctx, e(0.1, 0.22), "Halka ileri geri titreşir: ilerleme doğrultusunda", 292, 300, TC.kuvvet, "center"); m(ctx, e(0.4, 0.52), "Örnek: itilip çekilen yay, ses", 292, 334, TC.cizgi, "center"); return; }
  const r = 20, K = (x0, y0, a) => [x0 - a * Math.sin(k * x0 - PI2 * t / 2), y0 - a * Math.cos(k * x0 - PI2 * t / 2)]; const U = Array.from({ length: 46 }, (_, i) => K(30 + 12 * i, Y - 20, r)); dolu(ctx, [...U, [U.at(-1)[0], 262], [U[0][0], 262]], TC.hiz, 0.16); kalem(ctx, U, TC.hiz, 3.4); [115, 200, 285, 370, 455].forEach((x) => { cember(ctx, x, Y - 20, r, alfaRenk(TC.kuvvet, 0.6), 1.6); disk(ctx, ...K(x, Y - 20, r), 7, TC.kuvvet); cember(ctx, x, Y + 52, 9, alfaRenk(TC.kuvvet, 0.4), 1.4); disk(ctx, ...K(x, Y + 52, 9), 5, TC.kuvvet); }); m(ctx, 1, "Hem enine hem boyuna", 40, 60, TC.konum); m(ctx, e(0.1, 0.22), "Su tanecikleri küçük çemberler çizer:", 292, 300, TC.kuvvet, "center"); m(ctx, e(0.14, 0.26), "hem aşağı yukarı hem ileri geri. Örnek: su dalgası", 292, 332, TC.cizgi, "center");
}
