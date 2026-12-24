// `forceEffects` (9. sınıf Doğadaki Temel Kuvvetler: kuvvetin etkileri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "hiz", duration: 7 }, { name: "yon", duration: 7 }, { name: "bicim", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  kalem(ctx, [[24, 280], [350, 280]], TC.cizgi, 3); if (f === "hiz") { const q = sinirla((p - 0.25) / 0.6), x = 110 + 190 * q * q; disk(ctx, x, 262, 17, TC.konum); if (p < 0.4) ok(ctx, 40, 262, 90 + 20 * Math.min(p / 0.25, 1), 262, TC.kuvvet, 6); } else if (f === "yon") { const q = p / 0.9, A1 = [40, 120], B1 = [190, 240], C1 = [330, 120], s = Math.min(q, 1), P1 = s < 0.5 ? [A1[0] + (B1[0] - A1[0]) * 2 * s, A1[1] + (B1[1] - A1[1]) * 2 * s] : [B1[0] + (C1[0] - B1[0]) * (2 * s - 1), B1[1] + (C1[1] - B1[1]) * (2 * s - 1)]; kalem(ctx, s < 0.5 ? [A1, P1] : [A1, B1, P1], alfaRenk(TC.konum, 0.5), 2, { kesik: [6, 6] }); disk(ctx, ...P1, 15, TC.konum); if (s > 0.4 && s < 0.72) ok(ctx, 190, 318, 190, 262, TC.kuvvet, 6); } else { const k = 1 - 0.45 * e(0.2, 0.6); const L = Array.from({ length: 33 }, (_, i) => { const a = i * PI2 / 32; return [185 + 54 / k * Math.cos(a), 280 - 54 * k + 54 * k * Math.sin(a)]; }); dolu(ctx, L, TC.ivme, 0.5); kalem(ctx, L, TC.ivme, 3); ok(ctx, 185, 96, 185, 280 - 108 * k - 6, TC.kuvvet, 6); } satir(ctx, e, { hiz: [["Duran cismi harekete", 0, 0], ["geçirir, hızlandırır,", 0, 0], ["yavaşlatır, durdurur.", 0, 0], ["Topa vuruş, fren", TC.konum, 3]], yon: [["Hareketin yönünü", 0, 0], ["değiştirir.", 0, 0], ["Kaleci topu çeler.", TC.konum, 3]], bicim: [["Cismin biçimini", 0, 0], ["değiştirir.", 0, 0], ["Sıkılan hamur, gerilen", TC.konum, 3], ["yay", TC.konum, 3]] }[f], 366, 120);
}
