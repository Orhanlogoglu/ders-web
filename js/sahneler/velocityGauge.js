// `velocityGauge` (9. sınıf Skaler ve Vektörel Nicelikler: hız göstergesi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "surat", duration: 8 }, { name: "hiz", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hiz", a = PI2 * p - Math.PI / 2, O = [150, 200], R = 92, c = [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)], d = [-Math.sin(a), Math.cos(a)]; cember(ctx, ...O, R + 14, TC.soluk, 1.6); cember(ctx, ...O, R - 14, TC.soluk, 1.6); ok(ctx, ...c, c[0] + 56 * d[0], c[1] + 56 * d[1], TC.hiz, 4.6); disk(ctx, ...c, 10, TC.konum); const G = [440, 190]; cember(ctx, ...G, 70, TC.cizgi, 3.4); if (H) { ok(ctx, G[0] - 44 * d[0], G[1] - 44 * d[1], G[0] + 48 * d[0], G[1] + 48 * d[1], TC.hiz, 6); for (const [t, x, y] of [["K", 0, -58], ["G", 0, 58], ["D", 58, 0], ["B", -58, 0]]) m(ctx, 1, t, G[0] + x, G[1] + y, TC.soluk, "center", 14); } else { for (let i = 0; i < 9; i++) { const u = 2.4 + i * 0.56; kalem(ctx, [[G[0] + 60 * Math.cos(u), G[1] + 60 * Math.sin(u)], [G[0] + 67 * Math.cos(u), G[1] + 67 * Math.sin(u)]], TC.soluk, 2); } kalem(ctx, [G, [G[0] + 50 * Math.cos(5), G[1] + 50 * Math.sin(5)]], TC.kuvvet, 4); disk(ctx, ...G, 6, TC.cizgi); } const yon = ["doğu", "güneydoğu", "güney", "güneybatı", "batı", "kuzeybatı", "kuzey", "kuzeydoğu"][Math.round(8 * p) % 8]; m(ctx, 1, H ? `72 km/h, ${yon}` : "72 km/h", G[0], 288, H ? TC.hiz : TC.kuvvet, "center"); m(ctx, 1, H ? "Hız göstergesi (öneri)" : "Sürat göstergesi", G[0], 96, TC.konum, "center"); m(ctx, e(0.5, 0.65), H ? "Sürat aynı, yön değişiyor: hız değişiyor" : "Araç dönerken ibre hiç oynamaz: yön bilgisi yok", 292, 346, TC.cizgi, "center");
}
