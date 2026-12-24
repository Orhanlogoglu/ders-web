// `spinEnergy` (12. sınıf Çembersel Hareket: patencinin açısal hızı ve enerjisi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "hesap", duration: 9 }, { name: "enerji", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  kalem(ctx, [[30, 300], [340, 300]], TC.cizgi, 2.4); const q = f === "hesap" ? e(0.35, 0.6) : 1, bar = (x, H, c, y, a = 1) => saydam(ctx, a, () => { if (H > 1) kutucuk(ctx, x - 24, 300 - H, 48, H, c, 0.5, 2.4); yazi(ctx, y, x, 286 - H, { hiza: "center", boyut: 17, renk: c, ag: 700 }); });
  if (f === "hesap") { const k = e(0.02, 0.25); bar(70, 45 * 3 * k, TC.ivme, "3"); bar(130, 30 * 2 * k, TC.hiz, "2"); bar(230, 45 * 1.2 * q, TC.ivme, "1,2", q); bar(290, 30 * 5 * q, TC.hiz, "5", q); for (const [x, a] of [[70, "*I*₁"], [130, "*ω*₁"], [230, "*I*₂"], [290, "*ω*₂"]]) m(ctx, 1, a, x, 320, TC.cizgi, "center", 18); satir(ctx, e, [["*I*₁·*ω*₁ = *I*₂·*ω*₂", TC.konum, 0], ["3 · 2 = 1,2 · *ω*₂", 0, 2], ["*ω*₂ = 5 rad/s", TC.hiz, 4], ["Net dış tork yokken", TC.soluk, 5.5], ["geçerlidir.", TC.soluk, 5.5]], 364, 120); return; }
  const k = e(0.05, 0.4); bar(110, 12 * 6 * k, TC.konum, "6 J"); bar(240, 12 * 6 * k, TC.konum, ""); if (k > 0.99) { const z = e(0.45, 0.8); if (z > 0.02) kutucuk(ctx, 216, 228 - 108 * z, 48, 108 * z, YESIL, 0.55, 2.4); m(ctx, z, "15 J", 240, 104, TC.konum, "center", 17); m(ctx, z, "+9 J", 296, 176, YESIL, "center", 18); } m(ctx, 1, "kollar açık", 110, 320, TC.cizgi, "center", 17); m(ctx, 1, "kollar içeride", 240, 320, TC.cizgi, "center", 17); satir(ctx, e, [["½·*I*·*ω*²", TC.konum, 0], ["½ · 3 · 2² = 6 J", 0, 1], ["½ · 1,2 · 5² = 15 J", 0, 3], ["*L* aynı, enerji arttı:", 0, 5], ["patenci kollarını", YESIL, 5], ["çekerken iş yapar.", YESIL, 5]], 362, 110);
}
