// `energyBudget` (9. sınıf İç Enerji, Isı ve Sıcaklık: iç enerji değişimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "sut", duration: 8 }, { name: "buz", duration: 7 }, { name: "cay", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const q = e(0.1, 0.45), t = p * 6, x = 120; if (f === "sut") { isitici(ctx, x + 60, 292, 130, t); bardak(ctx, x, 290, 120, 110, 60 + 24 * q, TC.cizgi, 0.25); isiOk(ctx, x + 60, 360, x + 60, 360 - 44 * q, TC.ivme, t, 5); m(ctx, q, "8 kcal alır", x + 76, 344, TC.ivme, "left", 17); isiOk(ctx, x + 60, 180, x + 60, 180 - 60 * q, TC.kuvvet, t, 3.4); m(ctx, q, "2 kcal verir", x + 76, 140, TC.kuvvet, "left", 17); } else if (f === "buz") { bardak(ctx, x, 290, 120, 130, 30 + 50 * q, TC.hiz, 0.3); const s = 66 * (1 - 0.55 * q); kutucuk(ctx, x + 60 - s / 2, 290 - 30 - 50 * q - s * 0.25, s, s, TC.cizgi, 0.35, 3); isiOk(ctx, 40, 240, 40 + 74 * q, 240, TC.ivme, t, 4); isiOk(ctx, 330, 240, 330 - 84 * q, 240, TC.ivme, t, 4); termo(ctx, 290, 170, 0, { boy: 90, min: -20, max: 40 }); } else { bardak(ctx, x, 290, 100, 100, 82, renkT(90 - 50 * q), 0.35); for (const a of [20, 50, 80]) isiOk(ctx, x + a, 200, x + a, 200 - 66 * q, TC.ivme, t); termo(ctx, 290, 260, 90 - 50 * q, { boy: 130 }); } satir(ctx, e, { sut: [["Δ*E* = alınan − verilen", TC.konum, 0], ["Δ*E* = 8 − 2", 0, 3], ["Δ*E* = 6 kcal", TC.konum, 5], ["Artı: iç enerji artar,", 0, 6], ["süt ısınır.", 0, 6]], buz: [["Buz ısı alıyor:", 0, 0], ["iç enerjisi artıyor.", TC.konum, 0], ["Sıcaklığı 0 °C'de", TC.hiz, 3], ["sabit kalıyor,", TC.hiz, 3], ["hâli değişiyor.", TC.hiz, 3]], cay: [["Çay ısı veriyor:", 0, 0], ["Δ*E* eksi.", TC.kuvvet, 2], ["İç enerjisi ve", 0, 3], ["sıcaklığı azalıyor.", 0, 3]] }[f], 366, 115); if (f === "sut") calNot(ctx);
}
