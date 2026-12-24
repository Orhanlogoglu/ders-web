// `waveSpeed` (10. sınıf Dalgaların Temel Kavramları: bir periyotta bir dalga boyu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "periyot", duration: 9 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", q = H ? 1 : sinirla(p / 0.8), Y = 170, L = 160, F = (x) => Y - 46 * Math.cos(PI2 * ((x - 60) / L - q)); kalem(ctx, egri(F, 60, 540, 160), TC.cizgi, 3.8); kalem(ctx, [[60, Y], [540, Y]], alfaRenk(TC.cizgi, 0.3), 1.4, { kesik: [6, 6] }); disk(ctx, 60, F(60), 11, TC.ivme); const X = 220 + L * q; disk(ctx, X, Y - 46, 8, TC.konum); saydam(ctx, 0.5, () => disk(ctx, 220, Y - 46, 6, TC.konum)); if (q > 0.05) olcuYatay(ctx, Y - 74, 220, X, TC.konum); if (q > 0.95) m(ctx, 1, "1 dalga boyu: *λ*", 300, Y - 96, TC.konum, "center");
  if (!H) { m(ctx, 1, `elin titreşimi: ${ond(q, 2)}`, 60, 260, TC.ivme); m(ctx, e(0.82, 0.92), "El bir tam titreşim yaptı: *T* kadar süre geçti", 292, 316, TC.ivme, "center"); m(ctx, e(0.88, 0.98), "Tepe bir dalga boyu ilerledi", 292, 348, TC.konum, "center"); return; } m(ctx, e(0.06, 0.18), "Sürat = yol / süre:  *v* = *λ* / *T*", 292, 254, TC.hiz, "center"); m(ctx, e(0.3, 0.42), "*λ* = 2 m,  *T* = 0,5 s", 292, 286, TC.cizgi, "center"); m(ctx, e(0.5, 0.62), "*v* = 2 / 0,5 = 4 m/s", 292, 318, TC.hiz, "center"); m(ctx, e(0.7, 0.82), "*f* = 2 Hz olduğundan  *v* = *λ*·*f* = 2 · 2 = 4 m/s", 292, 350, TC.konum, "center");
}
