// `rippleDepth` (10. sınıf Dalgaların Yayılma Süratini Etkileyen Etmenler: su dalgası ve derinlik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "gecis", duration: 8 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", s = 5 * p, Y = 120, L1 = 112, L2 = 56, X = 292, F = (x) => Y - 13 * Math.sin(PI2 * (x < X ? (x - X) / L1 - 0.6 * s : (x - X) / L2 - 0.6 * s)), U = egri(F, 30, 555, 220); dolu(ctx, [...U, [555, 160], [X, 160], [X, 236], [30, 236]], TC.hiz, 0.2); kalem(ctx, U, TC.hiz, 3.6); kalem(ctx, [[30, 236], [X, 236], [X, 160], [555, 160]], TC.cizgi, 3); dolu(ctx, [[X, 160], [555, 160], [555, 236], [X, 236]], TC.soluk, 0.25); m(ctx, 1, "derin", 160, 206, TC.cizgi, "center"); m(ctx, 1, "sığ (cam levhanın üstü)", 424, 200, TC.cizgi, "center", 16); ok(ctx, 100, 70, 200, 70, TC.konum, 3.4); ok(ctx, 400, 70, 450, 70, TC.konum, 3.4); m(ctx, 1, "hızlı", 82, 70, TC.konum, "right"); m(ctx, 1, "yavaş", 382, 70, TC.konum, "right"); const Z = H ? ["derin: *v* = 20 cm/s, *λ* = 4 cm:  *f* = 20 / 4 = 5 Hz", "sığ: *v* = 10 cm/s,  *f* yine 5 Hz", "*λ* = *v* / *f* = 10 / 5 = 2 cm"] : ["Su dalgası sığ bölgede yavaşlar", "Kaynak aynı: frekans değişmez", "Tepeler yaklaşır: dalga boyu küçülür"]; Z.forEach((z, i) => m(ctx, e(0.1 + 0.25 * i, 0.22 + 0.25 * i), z, 292, 274 + 34 * i, [TC.hiz, TC.ivme, TC.konum][i], "center"));
}
