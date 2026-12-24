// `ballJet` (9. sınıf Bernoulli İlkesi: havada asılı top; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "asili", duration: 8 }, { name: "yana", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y1 = f === "yana", eg = Y1 ? 0.42 * e(0.05, 0.3) : 0, B1 = [185, 330], u = [Math.sin(eg), -Math.cos(eg)], n = [Math.cos(eg), Math.sin(eg)], at = (s, c) => [B1[0] + u[0] * s + n[0] * c, B1[1] + u[1] * s + n[1] * c]; dolu(ctx, [at(0, -20), at(0, 20), at(44, 15), at(44, -15)], TC.ivme, 0.6); kalem(ctx, [at(0, -20), at(0, 20), at(44, 15), at(44, -15), at(0, -20)], TC.ivme, 3); for (let j = -2; j <= 2; j++) for (let i = 0; i < 5; i++) { const s = 50 + ((i * 46 + 420 * p) % 230); kalem(ctx, [at(s, 6 * j * (1 + s / 160)), at(s + 18, 6 * j * (1 + (s + 18) / 160))], alfaRenk(SU, 0.9 - s / 330), 2.6); } const w0 = Y1 ? 14 * Math.sin(20 * p) * (1 - p) : 5 * Math.sin(14 * p), C = at(168, w0); disk(ctx, ...C, 22, TC.konum); if (!Y1) { ok(ctx, C[0], C[1], C[0], C[1] + 58, TC.kuvvet, 5); ok(ctx, C[0], C[1], C[0], C[1] - 58, TUZ, 5); m(ctx, 1, "*G*", C[0] + 14, C[1] + 48, TC.kuvvet); } else { const g = e(0.45, 0.6); ok(ctx, C[0] + n[0] * 70, C[1] + n[1] * 70, C[0] + n[0] * (70 - 44 * g), C[1] + n[1] * (70 - 44 * g), TC.kuvvet, 6); m(ctx, g, "büyük basınç", C[0] + 30, C[1] + 62, TC.kuvvet, "center", 15); } satir(ctx, e, Y1 ? [["Eğince de düşmez!", TC.konum, 0], ["Top kayınca akımın", 0, 2], ["içinde hava hızlı,", SU, 2], ["dışında yavaş.", 0, 2], ["Dıştaki büyük basınç", TC.kuvvet, 4.4], ["topu içeri iter.", TC.kuvvet, 4.4]] : [["Hava akımı topa", 0, 0], ["yukarı kuvvet uygular;", TUZ, 0], ["ağırlığı dengeler.", TC.kuvvet, 0], ["Top asılı kalır.", TC.konum, 3.4]], 372, 110);
}
