// `speedVelocity` (9. sınıf Hareket ve Hareket Türleri: sürat ve hız; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "zit", duration: 8 }, { name: "anlik", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "zit") { const q = p; [[130, 1, TC.hiz, "8 m/s, doğuya"], [230, -1, TC.konum, "8 m/s, batıya"]].forEach(([y, s, c, t]) => { kalem(ctx, [[30, y], [556, y]], TC.cizgi, 2.4); const x = 292 + s * (-200 + 380 * q); kosucu(ctx, x, y - 2, { renk: c, adim: 10 * p, yon: s }); ok(ctx, x + 14 * s, y - 28, x + 66 * s, y - 28, c, 5); m(ctx, 1, t, 292, y + 24, c, "center"); }); m(ctx, e(0.4, 0.55), "Süratleri eşit, hızları farklı", 292, 312, TC.cizgi, "center", 20); m(ctx, e(0.7, 0.85), "Hız = sürat + yön", 292, 346, TC.konum, "center"); } else { const F = (t) => 14 * Math.sin(Math.PI * t / 10) ** 0.8, t = 10 * p, v = F(Math.min(t, 9.99)) * 3.6, a = 2.5 + 4.4 * v / 72, G = [130, 180]; cember(ctx, ...G, 82, TC.cizgi, 3.4); for (let i = 0; i <= 6; i++) { const u = 2.5 + 4.4 * i / 6; m(ctx, 1, `${12 * i}`, G[0] + 62 * Math.cos(u), G[1] + 62 * Math.sin(u), TC.soluk, "center", 14); } kalem(ctx, [G, [G[0] + 44 * Math.cos(a), G[1] + 44 * Math.sin(a)]], TC.kuvvet, 4); disk(ctx, ...G, 6, TC.cizgi); m(ctx, 1, `${ond(v, 0)} km/h`, G[0], 292, TC.kuvvet, "center", 20); kalem(ctx, [[262, 220], [556, 220]], TC.cizgi, 2.6); const y0 = 300 + 190 * p; araba(ctx, y0, 220, { renk: TC.hiz }); if (v > 3) ok(ctx, y0 + 36, 200, y0 + 36 + 0.9 * v, 200, TC.konum, 5); m(ctx, 1, "Gösterge o andaki", 410, 100, TC.cizgi, "center"); m(ctx, 1, "sürati gösterir: anlık sürat", 410, 128, TC.cizgi, "center"); m(ctx, e(0.6, 0.75), "Yönü de söylersen anlık hız olur", 292, 346, TC.konum, "center"); }
}
