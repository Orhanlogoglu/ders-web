// `narrowHose` (9. sınıf Bernoulli İlkesi: süreklilik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "genis", duration: 7 }, { name: "dar", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dar", v = D ? 1 + 1 * e(0.1, 0.35) : 1; kalem(ctx, [[24, 330], [560, 330]], TC.ivme, 3); const X = 120, Y = 190; kalem(ctx, [[24, Y - 14], [X - 20, Y - 14], [X, Y - (D ? 14 - 7 * e(0.1, 0.35) : 14)]], TC.cizgi, 3.4); kalem(ctx, [[24, Y + 14], [X - 20, Y + 14], [X, Y + (D ? 14 - 7 * e(0.1, 0.35) : 14)]], TC.cizgi, 3.4); const w0 = 24 / v, F = (x) => Y + 140 * ((x - X) / (190 * v)) ** 2, L = Array.from({ length: 31 }, (_, i) => { const x = X + 190 * v * i / 30; return [x, F(x)]; }); kalem(ctx, L, alfaRenk(SU, 0.7), w0 * 0.8); for (let i = 0; i < 12; i++) { const u = (i / 12 + 2 * p) % 1, x = X + 190 * v * u; disk(ctx, x, F(x), 3.4, TC.konum); } ok(ctx, X + 4, Y - 40, X + 4 + 50 * v, Y - 40, TC.konum, 5); m(ctx, 1, D ? "*v* = 4 m/s" : "*v* = 2 m/s", X + 4, Y - 64, TC.konum); m(ctx, 1, D ? "*A* = 1 cm²" : "*A* = 2 cm²", 30, Y + 40, TC.hiz); m(ctx, e(0.3, 0.45), D ? "Alan yarıya indi, hız 2 katına çıktı:" : "Saniyede geçen su:", 566, 90, TC.cizgi, "right"); m(ctx, e(0.4, 0.55), D ? "1 cm² · 400 cm/s = 400 cm³/s" : "2 cm² · 200 cm/s = 400 cm³/s", 566, 120, TC.hiz, "right"); m(ctx, D ? e(0.65, 0.8) : 0, "Geçen su aynı: *A*₁·*v*₁ = *A*₂·*v*₂", 566, 150, TC.konum, "right");
}
