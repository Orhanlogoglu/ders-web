// `freqWavelength` (10. sınıf Dalgaların Temel Kavramları: frekans, ortam ve dalga boyu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "once", duration: 6 }, { name: "hizli", duration: 8 }, { name: "ortam", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const O = f === "ortam", H = f === "hizli", s = p * (H || O ? 8 : 6), dal = (y, L, v, x0, x1, faz0 = 0, renk = TC.cizgi, A = 34) => kalem(ctx, egri((x) => y - A * Math.sin(PI2 * ((x - x0) / L - v * s / L + faz0)), x0, x1, 170), renk, 3.6);
  if (O) { const Y = 170, f0 = 0.5, L1 = 150, L2 = 75; dal(Y, L1, f0 * L1, 50, 300); kalem(ctx, egri((x) => Y - 26 * Math.sin(PI2 * ((x - 300) / L2 - f0 * s + 250 / L1)), 300, 550, 170), TC.surtunme, 7); kalem(ctx, [[300, 100], [300, 240]], alfaRenk(TC.konum, 0.6), 1.8, { kesik: [6, 6] }); m(ctx, 1, "ince ip", 175, 100, TC.cizgi, "center"); m(ctx, 1, "kalın ip", 425, 100, TC.surtunme, "center"); m(ctx, e(0.1, 0.22), "Kalın ipte dalga yavaşlar: *v* küçülür", 292, 272, TC.hiz, "center"); m(ctx, e(0.32, 0.44), "Kaynak aynı: *f* değişmez", 292, 304, TC.ivme, "center"); m(ctx, e(0.54, 0.66), "*λ* = *v* / *f* olduğundan dalga boyu da küçülür", 292, 336, TC.konum, "center"); return; }
  dal(120, 180, 60, 50, 550); m(ctx, 1, "*f* = 2 Hz,  *λ* = 60 cm", 50, 66, TC.konum); olcuYatay(ctx, 170, 95, 275, TC.konum); if (H) { saydam(ctx, e(0.02, 0.12), () => { dal(238, 90, 60, 50, 550, 0, TC.hiz); m(ctx, 1, "*f* = 4 Hz,  *λ* = 30 cm", 545, 187, TC.hiz, "right"); olcuYatay(ctx, 288, 72, 162, TC.hiz); }); m(ctx, e(0.3, 0.42), "Aynı ip: *v* = 2 · 60 = 4 · 30 = 120 cm/s", 292, 322, TC.cizgi, "center"); m(ctx, e(0.6, 0.72), "Frekans 2 katı: dalga boyu yarısı, sürat aynı", 292, 354, TC.konum, "center"); } else { m(ctx, e(0.2, 0.35), "*v* = *λ*·*f* = 60 · 2 = 120 cm/s", 292, 250, TC.cizgi, "center"); m(ctx, e(0.5, 0.65), "Kaynağı iki kat sık titreştirirsek ne olur?", 292, 300, TC.konum, "center"); }
}
