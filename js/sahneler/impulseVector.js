// `impulseVector` (12. sınıf Kuvvet ve Hareket, Maarif: itmenin vektörel hesabı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "yol", duration: 8 }, { name: "fark", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "yol") { const k = e(0.05, 0.45), z = e(0.55, 0.95), C = [220, 250], P = z > 0 ? [C[0], C[1] - 150 * z] : [40 + 180 * k, C[1]]; kalem(ctx, [[232, 236], [262, 266]], TC.ivme, 6); kalem(ctx, [[40, 250], C, [220, 90]], alfaRenk(TC.cizgi, 0.35), 2, { kesik: [6, 6] }); top(ctx, ...P, 14, TC.konum); m(ctx, 1, "6 m/s", 110, 226, TC.hiz, "center"); ok(ctx, 70, 276, 142, 276, TC.hiz, 4.5); if (z > 0.05) { ok(ctx, 256, 220, 256, 124, TC.kuvvet, 4.5); m(ctx, 1, "8 m/s", 268, 170, TC.kuvvet, "left"); } satir(ctx, e, [["Kütlesi 0,5 kg top", 0, 0], ["raketle yön", 0, 0], ["değiştiriyor.", 0, 0], ["*p*₁ = 3 kg·m/s", TC.hiz, 2], ["*p*₂ = 4 kg·m/s", TC.kuvvet, 4]], 366, 120); return; }
  const O = [210, 300], u = 40, a = [O[0] + 3 * u, O[1]], c = [O[0], O[1] - 4 * u]; ok(ctx, ...O, ...a, TC.hiz, 5); ok(ctx, ...O, ...c, TC.kuvvet, 5); m(ctx, 1, "*p*₁ = 3", 278, 322, TC.hiz, "center"); m(ctx, 1, "*p*₂ = 4", 200, 210, TC.kuvvet, "right"); const q = e(0.15, 0.45); if (q > 0.05) { ok(ctx, ...a, a[0] + (c[0] - a[0]) * q, a[1] + (c[1] - a[1]) * q, TC.ivme, 5.5); m(ctx, q, "Δ*p* = 5", 284, 200, TC.ivme, "left"); }
  satir(ctx, e, [["Δ*p*: vektörel fark", 0, 0], ["*p*₁'in ucundan", 0, 0], ["*p*₂'nin ucuna.", 0, 0], ["Δ*p* = √(3² + 4²)", TC.ivme, 3], ["= 5 kg·m/s", TC.ivme, 3], ["0,1 s sürdüyse: 50 N", TC.konum, 5]], 372, 110);
}
