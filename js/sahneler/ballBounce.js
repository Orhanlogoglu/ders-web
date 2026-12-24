// `ballBounce` (12. sınıf Kuvvet ve Hareket, Maarif: yapışan ve seken top; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "yapis", duration: 8 }, { name: "sek", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const s = f === "sek", D = 300, x = p < 0.4 ? 60 + (D - 18 - 60) * sinirla(p / 0.4) : s ? D - 18 - 200 * sinirla((p - 0.4) / 0.45) : D - 15, Y = 190; kalem(ctx, [[D, 90], [D, 300]], TC.ivme, 4); for (let y = 96; y < 300; y += 20) kalem(ctx, [[D + 3, y + 10], [D + 13, y]], alfaRenk(TC.ivme, 0.6), 1.6); top(ctx, x, Y, s ? 18 : 16, s ? TC.konum : YESIL); if (p < 0.4) vOk(ctx, x + 20, Y, 50, TC.hiz, "10 m/s"); else if (s) vOk(ctx, x - 20, Y, -50, TC.kuvvet, "10 m/s"); m(ctx, 1, s ? "0,2 kg lastik top" : "0,2 kg oyun hamuru", 150, 92, TC.cizgi, "center");
  if (p > 0.42) { m(ctx, 1, "Δ*p*", 110, 336, TC.ivme, "center"); ok(ctx, 290, 336, 290 - (s ? 150 : 75), 336, TC.ivme, 6); } satir(ctx, e, s ? [["*p*₁ = +2 kg·m/s", TC.hiz, 0], ["*p*₂ = −2 kg·m/s", TC.kuvvet, 3], ["Δ*p* = −2 − 2", TC.ivme, 4], ["= −4 kg·m/s", TC.ivme, 4], ["Sekince itme 2 kat!", TC.konum, 5.6]] : [["*p*₁ = +2 kg·m/s", TC.hiz, 0], ["*p*₂ = 0", TC.kuvvet, 3], ["Δ*p* = 0 − 2", TC.ivme, 4], ["= −2 kg·m/s", TC.ivme, 4]], 356, 120);
}
