// `waveRefract` (10. sınıf Su Dalgalarında Yansıma ve Kırılma: derinden sığa kırılma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle, cepheYansi, cepheKir } from "./_dalga.js";
export const fazlar = [{ name: "egik", duration: 9 }, { name: "hesap", duration: 8 }, { name: "dik", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dik", a = D ? 0 : 0.7, H = [200, 200], d = [Math.cos(a), Math.sin(a)], L = 40, k = 0.5, t = 5 * p; kutucuk(ctx, 24, 56, 176, 290, TC.hiz, 0.26); kutucuk(ctx, 200, 56, 160, 290, TC.hiz, 0.08); m(ctx, 1, "derin", 72, 324, TC.cizgi, "center"); m(ctx, 1, "sığ", 330, 76, TC.cizgi, "center"); kalem(ctx, [[36, 200], [350, 200]], TC.soluk, 1.8, { kesik: [7, 7] }); const n = k * d[1], c = Math.sqrt(1 - n * n), ic = ([x, y]) => x > 26 && x < 358 && y > 58 && y < 344; for (let i = -7; i < 9; i++) { const s = L * i + (L * 0.7 * t) % L, N = cepheKir(H, d, 66, s, k).filter(ic); if (N.length > 2) kalem(ctx, N, s > 0 ? TC.konum : TC.cizgi, 2.8); } ok(ctx, H[0] - 170 * d[0], H[1] - 170 * d[1], H[0] - 4 * d[0], H[1] - 4 * d[1], TC.ivme, 3.2); ok(ctx, ...H, H[0] + 150 * c, H[1] + 150 * n, TC.kuvvet, 3.2); if (!D) { saydam(ctx, e(0.4, 0.5), () => kalem(ctx, [H, [H[0] + 120 * d[0], H[1] + 120 * d[1]]], alfaRenk(TC.ivme, 0.6), 1.6, { kesik: [5, 6] })); m(ctx, 1, "40°", 118, 178, TC.ivme, "center"); m(ctx, 1, "19°", 296, 212, TC.kuvvet, "center"); }
  satir(ctx, e, D ? [["Dik gelirse doğrultu", 0, 0], ["değişmez.", 0, 0], ["Ama sürat ve dalga", TC.konum, 3], ["boyu yine küçülür.", TC.konum, 3]] : f === "hesap" ? [["derin: *v* = 20 cm/s,", TC.cizgi, 0], ["*λ* = 4 cm", TC.cizgi, 0], ["*f* = 20 / 4 = 5 Hz", TC.ivme, 2], ["sığ: *v* = 10 cm/s,", TC.konum, 4], ["*f* yine 5 Hz", TC.konum, 4], ["*λ* = 10 / 5 = 2 cm", TC.konum, 6]] : [["Sığa ilk giren uç", 0, 1], ["yavaşlar, öbür uç", 0, 1], ["ona yetişir:", 0, 1], ["tepe döner.", 0, 1], ["Işın normale", TC.kuvvet, 4], ["yaklaşır.", TC.kuvvet, 4], ["*λ* küçülür.", TC.konum, 6.5]], 374);
}
