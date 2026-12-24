// `fallingRodRails` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): düşey raylarda serbest bırakılan çubuk; m = 20 g, B = 1 T, ℓ = 0,5 m, R = 5 Ω, limit hız 4 m/s.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "birak", duration: 7 }, { name: "akim", duration: 7 }, { name: "limit", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = { birak: [0, 0.2], akim: [0.2, 0.9], limit: [0.9, 2.4] }[f], t = T[0] + (T[1] - T[0]) * e(0.05, 0.85), v = 4 * (1 - Math.exp(-2.5 * t)), y = 118 + 62 * (t - (1 - Math.exp(-2.5 * t)) / 2.5), X0 = 80, X1 = 270; bolge(ctx, 40, 60, 320, 350, 1, { adim: 50, a: 0.42 }); hat(ctx, [X0, 82], [X1, 82], [[95, 26]]); direnc(ctx, 175, 82); yazi(ctx, "*R*", 218, 66, { hiza: "center", renk: DR.direnc, ag: 700 }); hat(ctx, [X0, 82], [X0, 340]); hat(ctx, [X1, 82], [X1, 340]); kalem(ctx, [[X0 - 14, y], [X1 + 14, y]], TC.cisim, 9); yazi(ctx, "K", X0 - 28, y, { hiza: "center", ag: 800 }); yazi(ctx, "L", X1 + 28, y, { hiza: "center", ag: 800 });
  const Fm = v / 4; ok(ctx, 200, y + 6, 200, y + 62, TC.konum, 4.4); yazi(ctx, "*m*·*g*", 210, y + 50, { renk: TC.konum, ag: 700 }); if (f !== "birak" && Fm > 0.1) { ok(ctx, 150, y - 6, 150, y - 6 - 56 * Fm, KUVVET, 4.4); yazi(ctx, "*F*ₘ", 140, y - 30, { hiza: "right", renk: KUVVET, ag: 700 }); ok(ctx, 126, y + 20, 88, y + 20, AKIM, 4); yazi(ctx, "*I*", 107, y + 40, { hiza: "center", renk: AKIM, ag: 700 }); }
  if (f !== "birak") { const A = grafik(ctx, { x: 390, y: 84, w: 150, h: 110 }, { x: [0, 2.4], y: [0, 4.4], xs: [1, 2], ys: [2, 4], yAd: "*v* (m/s)", xAd: "*t* (s)", renk: TC.hiz }); A.cizgi([[0, 4], [2.4, 4]], TC.soluk, 1.6, { kesik: [6, 5] }); A.egri((s) => 4 * (1 - Math.exp(-2.5 * s)), 0, t, TC.hiz, 3.4); }
  satir(ctx, p, f === "birak" ? [["Çubuk serbest", 0, 0], ["bırakıldı.", 0, 0], ["Başlangıçta hız sıfır:", TC.hiz, 1], ["*ε* = 0, akım yok.", AKIM, 1], ["Yalnızca ağırlık var:", TC.konum, 3], ["*a* = *g*", TC.konum, 3]] : f === "akim" ? [["Hızlandıkça", TC.hiz, 0], ["*ε* = *B*·*v*·ℓ büyür.", AKIM, 0], ["Akım L'den K'ye geçer.", AKIM, 2], ["*F*ₘ yukarı: ivme azalır.", KUVVET, 3]] : [["*F*ₘ = *m*·*g* olunca", KUVVET, 1], ["hız sabit kalır:", TC.hiz, 1], ["*B*²·ℓ²·*v* / *R* = *m*·*g*", 0, 3], ["1² · 0,5² · *v* / 5 = 0,2", 0, 4], ["*v* = 4 m/s", TC.hiz, 5]], 352, f === "birak" ? 90 : 244, 28);
}
