// `soupMilk` (9. sınıf İç Enerji, Isı ve Sıcaklık: çorba soğuyor süt ılınıyor; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "akis", duration: 7 }, { name: "grafik", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "akis") { const q = e(0.1, 0.4), t = p * 6; bardak(ctx, 40, 290, 110, 90, 72, renkT(90), 0.3); m(ctx, 1, "çorba 90 °C", 95, 314, renkT(90), "center", 16); bardak(ctx, 224, 290, 80, 120, 96, renkT(4), 0.3); m(ctx, 1, "süt 4 °C", 264, 314, renkT(4), "center", 16); for (const x of [66, 95, 124]) isiOk(ctx, x, 212, x, 212 - 70 * q, TC.ivme, t); isiOk(ctx, 214 - 56 * q, 240, 220, 240, TC.ivme, t); isiOk(ctx, 308 + 50 * q, 240, 310, 240, TC.ivme, t); m(ctx, 1, "oda 24 °C", 190, 90, TC.konum, "center", 18); } else { const G = grafik(ctx, { x: 66, y: 74, w: 270, h: 230 }, { x: [0, 100], y: [0, 100], xs: [25, 50, 75, 100], ys: [24, 50, 90], xAd: "*t* (dk)", yAd: "*T* (°C)", renk: TC.kuvvet }), s = Math.max(100 * e(0, 0.85), 1); G.cizgi([[0, 24], [100, 24]], TC.konum, 2.4, { kesik: [8, 6] }); G.egri((x) => 24 + 66 * Math.exp(-x / 25), 0, s, TC.kuvvet, 4); G.egri((x) => 24 - 20 * Math.exp(-x / 25), 0, s, TC.hiz, 4); m(ctx, 1, "çorba", G.X(24), G.Y(62), TC.kuvvet, "left", 17); m(ctx, 1, "süt", G.X(14), G.Y(7), TC.hiz, "left", 17); m(ctx, 1, "oda", G.X(90), G.Y(33), TC.konum, "center", 17); } satir(ctx, e, f === "akis" ? [["Çorba odaya ısı", TC.kuvvet, 0], ["verir: iç enerjisi", TC.kuvvet, 0], ["azalır.", TC.kuvvet, 0], ["Süt odadan ısı", TC.hiz, 3], ["alır: iç enerjisi", TC.hiz, 3], ["artar.", TC.hiz, 3]] : [["İkisi de oda", 0, 0], ["sıcaklığına yaklaşır.", 0, 0], ["Fark azaldıkça", TC.konum, 3], ["değişim yavaşlar.", TC.konum, 3], ["Eşitlenince net ısı", 0, 6], ["akışı durur.", 0, 6]], 366, 115);
}
