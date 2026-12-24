// `thunderDistance` (10. sınıf Dalgaların Yayılma Süratini Etkileyen Etmenler: şimşek ve gök gürültüsü; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "simsek", duration: 9 }, { name: "hesap", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", t = H ? 3 : 3 * sinirla((p - 0.12) / 0.7), Y = 258, cx = 90, px = 498; toprak(ctx, 20, 565, Y); kalem(ctx, Array.from({ length: 25 }, (_, i) => { const a = i * PI2 / 24; return [cx + (58 + 7 * Math.cos(5 * a)) * Math.cos(a), 96 + (24 + 5 * Math.sin(5 * a)) * Math.sin(a)]; }), TC.cizgi, 3); const F = H || p > 0.1; if (F) kalem(ctx, [[cx, 124], [cx - 14, 168], [cx + 8, 170], [cx - 10, Y]], alfaRenk(TC.konum, H || p > 0.3 ? 0.5 : 1), 4); insan(ctx, px, Y, { renk: TC.hiz, yon: -1 }); const R = 390 * t / 3; if (t > 0.05) for (let i = 0; i < 4; i++) { const r = R - 22 * i; if (r > 14) kalem(ctx, Array.from({ length: 15 }, (_, j) => { const a = -0.25 + 0.043 * j; return [cx + r * Math.cos(a), 200 + r * Math.sin(a)]; }).filter(([, y]) => y < Y - 3), alfaRenk(TC.ivme, 0.9 - 0.2 * i), 3); } if (!H) { m(ctx, 1, `*t* = ${ond(t, 1)} s`, 300, 66, TC.konum, "center", 22); m(ctx, e(0.12, 0.2), "Işık çok hızlı: şimşek hemen görülür", 292, 314, TC.konum, "center"); m(ctx, e(0.82, 0.92), "Ses 3 saniye sonra ulaştı", 292, 346, TC.ivme, "center"); return; } saydam(ctx, e(0.06, 0.18), () => olcuYatay(ctx, 284, cx, px, TC.hiz)); m(ctx, e(0.1, 0.22), "*x* = *v*·*t* = 340 · 3 = 1020 m", 292, 314, TC.hiz, "center"); m(ctx, e(0.5, 0.62), "Kısa yol: her 3 saniye yaklaşık 1 km", 292, 346, TC.konum, "center");
}
