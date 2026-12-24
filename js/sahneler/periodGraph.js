// `periodGraph` (12. sınıf Çembersel Hareket: üçüncü kanun: periyot ve uzaklık; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "dolan", duration: 10 }, { name: "grafik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "dolan") { const C = [180, 205], yil = 8 * e(0.02, 0.95); gunes(ctx, ...C, 12); [[1, 1, YER], [4, 8, TC.ivme]].forEach(([r, T, c]) => { const R = 34 * r, a = 0.6 + PI2 * yil / T; daire(ctx, ...C, R, TC.soluk, 1.8, { kesik: [7, 5] }); kure(ctx, C[0] + R * Math.cos(a), C[1] - R * Math.sin(a), r > 1 ? 10 : 7, c, 0.9); }); m(ctx, 1, `${ond(yil, 1)} yıl`, 366, 300, TC.konum, "left", 24); satir(ctx, e, [["Dünya: *r* = 1 AB,", YER, 0], ["*T* = 1 yıl", YER, 0], ["Gezegen: *r* = 4 AB,", TC.ivme, 2], ["*T*² = 4³ = 64", TC.ivme, 2], ["*T* = 8 yıl", TC.ivme, 3]], 366, 110); return; }
  const G = grafik(ctx, { x: 62, y: 80, w: 270, h: 228 }, { x: [0, 3.9], y: [0, 3.9], xs: [1, 2, 3], ys: [1, 2, 3], yAd: "*T*² (yıl²)", xAd: "*r*³ (AB³)", renk: TC.konum, boyut: 15 }), q = 3.7 * e(0.02, 0.5); G.cizgi([[0, 0], [q, q]], alfaRenk(TC.konum, 0.7), 3, { kesik: [8, 5] }); [[0.058, "Merkür", TC.soluk], [0.378, "Venüs", TC.ivme], [1, "Dünya", YER], [3.54, "Mars", TC.kuvvet]].forEach(([v, ad, c], i) => { if (q >= v) { G.nokta(v, v, c, 7); m(ctx, 1, ad, G.X(v) + (i > 2 ? -14 : 14), G.Y(v) + (i > 2 ? -4 : [-4, -6, 8][i]), c, i > 2 ? "right" : "left", 16); } }); satir(ctx, e, [["Bütün gezegenler aynı", 0, 1], ["doğrunun üzerinde:", 0, 1], ["*T*² / *r*³ = sabit", TC.konum, 3], ["Sabit, yıldızın kütlesine", 0, 5], ["bağlıdır; gezegeninkine", 0, 5], ["bağlı değildir.", 0, 5]], 346, 115);
}
