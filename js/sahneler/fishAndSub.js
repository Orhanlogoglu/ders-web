// `fishAndSub` (9. sınıf Kaldırma Kuvveti: balık ve denizaltı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "balik", duration: 9 }, { name: "denizalti", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const B1 = f === "balik", s = Math.sin(PI2 * p); dolu(ctx, [[24, 90], [350, 90], [350, 330], [24, 330]], SU, 0.28); kalem(ctx, [[24, 90], [350, 90]], SU, 3); if (B1) { const y = 215 - 60 * Math.sin(PI2 * (p - 0.12)) , r = 1 + 0.35 * s, x = 180, E2 = Array.from({ length: 33 }, (_, i) => { const a = i * PI2 / 32; return [x + 66 * Math.cos(a), y + 32 * (0.86 + 0.14 * r) * Math.sin(a)]; }); dolu(ctx, E2, TC.ivme, 0.4); kalem(ctx, E2, TC.ivme, 3); kalem(ctx, [[x - 64, y], [x - 96, y - 24], [x - 96, y + 24], [x - 64, y]], TC.ivme, 3); disk(ctx, x + 42, y - 6, 4, TC.cizgi); disk(ctx, x, y, 13 * r, alfaRenk(TC.cizgi, 0.75)); ok(ctx, x - 24, y - 36, x - 24, y - 36 - 34 * r, TUZ, 5); ok(ctx, x + 24, y + 36, x + 24, y + 70, TC.kuvvet, 5); } else { const d = sinirla(p < 0.5 ? p / 0.4 : (1 - p) / 0.4), y = 104 + 130 * d; const E2 = Array.from({ length: 33 }, (_, i) => { const a = i * PI2 / 32; return [185 + 110 * Math.cos(a), y + 34 * Math.sin(a)]; }); dolu(ctx, E2, TC.soluk, 0.55); kalem(ctx, E2, TC.cizgi, 3); kutucuk(ctx, 170, y - 56, 34, 26, TC.soluk, 0.6); for (const x of [118, 212]) { kutucuk(ctx, x, y - 12, 42, 28, TC.cizgi, 0.05); if (d > 0.04) dolu(ctx, [[x, y + 16], [x + 42, y + 16], [x + 42, y + 16 - 28 * d], [x, y + 16 - 28 * d]], SU, 0.9); } m(ctx, 1, "su depoları", 185, 316, SU, "center", 16); } satir(ctx, e, B1 ? [["Yüzme kesesinde gaz", 0, 0], ["artınca hacim büyür:", 0, 0], ["*F*ₖ > *G*, balık yükselir.", TUZ, 2.4], ["Gaz azalınca alçalır.", TC.kuvvet, 4], ["Eşitse askıda kalır.", TC.konum, 5.2]] : [["Hacim aynı, ağırlık", 0, 0], ["değişir.", 0, 0], ["Depoya su al: bat.", SU, 2], ["Suyu boşalt: yüksel.", TUZ, 4.2]], 364, 120);
}
