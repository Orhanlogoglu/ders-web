// `planetG` (12. sınıf Çembersel Hareket: yükseklikte ve başka gezegende g; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "yukseklik", duration: 8 }, { name: "gezegen", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "yukseklik") { const C = [180, 292], R = 72; kure(ctx, ...C, R, YER, 0.35); disk(ctx, ...C, 4, TC.cizgi); const y = 220 - 72 * e(0.15, 0.6), k = R / (C[1] - y), L = 72 * k * k; kalem(ctx, [C, [180, y]], TC.cizgi, 1.8, { kesik: [6, 5] }); kure(ctx, 180, y - 10, 10, TC.konum, 0.8); ok(ctx, 206, y - 10, 206, y - 10 + L, TC.kuvvet, 4.6); m(ctx, 1, `*g* = ${ond(10 * k * k, 1)} m/s²`, 222, y - 6, TC.kuvvet, "left", 18); m(ctx, 1, "*R*", 164, 262, TC.cizgi, "center", 18); m(ctx, e(0.5, 0.7), "*h* = *R*", 136, 186, TC.cizgi, "center", 18); satir(ctx, e, [["*g* = *G*·*M* / *r*²", TC.konum, 0], ["Yüzeyde *r* = *R*:", 0, 1], ["10 m/s²", TC.kuvvet, 1], ["*r* = 2*R* olunca", 0, 5], ["dörtte bir: 2,5 m/s²", TC.kuvvet, 5]], 374, 110); return; }
  toprak(ctx, 14, 340, 300); [[96, 62, "Dünya", "*M*, *R*", 10, YER], [252, 31, "gezegen", "*M*/10, *R*/2", 4, TC.ivme]].forEach(([x, r, ad, s, G, c], i) => saydam(ctx, e(0.02 + 0.25 * i, 0.2 + 0.25 * i), () => { kure(ctx, x, 128, r, c, 0.4); yazi(ctx, ad, x, 128, { hiza: "center", boyut: 16, renk: TC.cizgi, ag: 700 }); yazi(ctx, s, x, 212, { hiza: "center", boyut: 18, renk: c, ag: 700 }); const q = sinirla((p - 0.55) * SURE.gezegen / 2.4), y = Math.min(235 + 0.5 * G * 5.2 * (q * 2.4) ** 2, 288); kure(ctx, x, y, 9, TC.konum, 0.8); yazi(ctx, `*g* = ${G} m/s²`, x, 336, { hiza: "center", boyut: 19, renk: TC.kuvvet, ag: 700 }); })); satir(ctx, e, [["Kütle 1/10: *g* 1/10 kat", 0, 0], ["*R* yarıya: *g* 4 kat", 0, 1.5], ["10 · (1/10) · 4", TC.konum, 3], ["= 4 m/s²", TC.kuvvet, 3], ["80 kg'lık robotun", 0, 5], ["ağırlığı 320 N.", 0, 5]], 366, 110);
}
