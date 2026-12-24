// `stringTension` (10. sınıf Dalgaların Temel Kavramları: ipin gerginliği ve kalınlığı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "gergin", duration: 7 }, { name: "kalin", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kalin", q = sinirla((p - 0.08) / 0.62), S = K ? [[120, 1, 3, "ince: 1 m'si 10 g", TC.konum], [230, 0.5, 8, "kalın: 1 m'si 40 g", TC.hiz]] : [[120, 0.5, 3, "100 N ile gerildi", TC.konum], [230, 1, 3, "400 N ile gerildi", TC.hiz]]; S.forEach(([y, v, kal, ad, r]) => { const c = can(90 + 420 * v * q, 42, 20); kalem(ctx, egri((x) => y - c(x), 60, 540, 160), r, kal); kutucuk(ctx, 46, y - 22, 12, 44, TC.soluk, 0.4); if (!K) ok(ctx, 542, y, 542 + (v > 0.6 ? 32 : 18), y, TC.kuvvet, 3.4); else kutucuk(ctx, 542, y - 22, 12, 44, TC.soluk, 0.4); yazi(ctx, ad, 60, y + 30, { renk: r, ag: 700 }); }); const L = K ? ["İki ip de aynı kuvvetle (100 N) gerildi", "*v* = √(100 / 0,01) = 100 m/s,  √(100 / 0,04) = 50 m/s", "Kalın ipte dalga yavaş ilerler"] : ["İpler aynı: 1 m'sinin kütlesi 0,01 kg", "*v* = √(100 / 0,01) = 100 m/s,  √(400 / 0,01) = 200 m/s", "Kuvvet 4 katı: sürat 2 katı"]; L.forEach((t, i) => m(ctx, e(0.1 + 0.28 * i, 0.22 + 0.28 * i), t, 292, 298 + 30 * i, [TC.cizgi, TC.hiz, TC.konum][i], "center"));
}
