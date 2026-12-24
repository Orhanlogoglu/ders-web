// `impulsePush` (12. sınıf Kuvvet ve Hareket, Maarif: itme ve momentum değişimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "it", duration: 10 }, { name: "esit", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "it" ? 3 * e(0.05, 0.9) : 3, x = 46 + 24 * T * T, y = 190; toprak(ctx, 14, 345, y); arabacik(ctx, x, y, TC.konum, "2 kg"); if (f === "it" && p < 0.95) { ok(ctx, x - 78, y - 24, x - 31, y - 24, TC.kuvvet, 5); m(ctx, 1, "10 N", x - 40, y - 60, TC.kuvvet, "center", 17); }
  const B = (y0, q, c, s) => { kutucuk(ctx, 46, y0, 280, 24, TC.cizgi, 0.04, 1.6); if (q > 0.2) kutucuk(ctx, 46, y0, 280 * q / 30, 24, c, 0.5, 1.6); m(ctx, 1, s, 46, y0 - 16, c); }; B(252, 10 * T, TC.kuvvet, `itme: 10 N · ${ond(T, 1)} s = ${ond(10 * T)} N·s`); B(322, 10 * T, TC.hiz, `*p* = 2 kg · ${ond(5 * T, 1)} m/s = ${ond(10 * T)} kg·m/s`);
  satir(ctx, e, f === "it" ? [["Sabit 10 N, 3 s", TC.kuvvet, 0], ["boyunca itiyor.", TC.kuvvet, 0], ["Kuvvet × süre: itme", 0, 2], ["Momentum aynı", TC.hiz, 4], ["miktarda artıyor.", TC.hiz, 4]] : [["*F* = *m*·*a* = *m*·Δ*v* / Δ*t*", 0, 0], ["*F*·Δ*t* = *m*·Δ*v*", 0, 1.5], ["itme = Δ*p*", TC.konum, 3], ["1 N·s = 1 kg·m/s", TC.soluk, 4.5]], 366, 96);
}
