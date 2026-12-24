// `skaterSpin` (12. sınıf Çembersel Hareket: kollarını çeken patenci; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "acik", duration: 7 }, { name: "cek", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const q = f === "acik" ? 0 : e(0.1, 0.5), I = 3 - 1.8 * q, w1 = 6 / I, T = f === "acik" ? 2 * t - 1.434 : 12.566 + 2 * t + 3 * Math.max(t - 2.7, 0) * q, x = 110, kol = 74 - 52 * q, c = Math.cos(T);
  toprak(ctx, 20, 200, 312); daire(ctx, x, 104, 15, TC.cizgi, 3); kalem(ctx, [[x, 120], [x, 218]], TC.konum, 7); for (const s of [-1, 1]) { kalem(ctx, [[x, 218], [x + 10 * s * c, 308]], TC.cizgi, 4.4); const u = x + s * kol * c; kalem(ctx, [[x, 140], [u, 136 + 14 * q]], TC.hiz, 4.4); disk(ctx, u, 136 + 14 * q, 6, TC.hiz); } kalem(ctx, elips(x, 138, Math.max(kol, 24), Math.max(kol, 24) * 0.22), alfaRenk(TC.hiz, 0.5), 2, { kesik: [6, 5] });
  const bar = (y, ad, v, c1) => { m(ctx, 1, ad, 226, y, c1, "left", 20); if (v > 1) kutucuk(ctx, 262, y - 11, v, 22, c1, 0.5, 2.2); }; bar(130, "*I*", 26 * I, TC.ivme); bar(170, "*ω*", 17 * w1, TC.hiz); bar(210, "*L*", 70, TC.konum);
  satir(ctx, e, f === "acik" ? [["Kollar açık:", 0, 0], ["*I* büyük,", TC.ivme, 1], ["yavaş döner.", TC.hiz, 2]] : [["Kollar içeride:", 0, 0], ["*I* küçüldü,", TC.ivme, 2], ["*ω* büyüdü.", TC.hiz, 3], ["*L* = *I*·*ω*", TC.konum, 5], ["değişmedi.", TC.konum, 5]], 390, 124);
}
