// `rootSquare` (Matematik, 9. sınıf Sayılar: karekök ve karenin kenarı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "dokuz", duration: 6 }, { name: "iki", duration: 7 }, { name: "yakin", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "dokuz") { const k = e(0.1, 0.5); for (let i = 0; i < 9; i++) saydam(ctx, sinirla(k * 9 - i), () => kutucuk(ctx, 70 + 66 * (i % 3), 110 + 66 * Math.floor(i / 3), 66, 66, TC.hiz, 0.25, 2)); if (k > 0.99) { olcuYatay(ctx, 330, 70, 268, TC.konum); m(ctx, 1, "3", 169, 352, TC.konum, "center", 22); } }
  if (f === "iki") { const k = e(0.15, 0.5), X = 60, Y = 110, s = 105; for (let i = 0; i < 4; i++) kutucuk(ctx, X + s * (i % 2), Y + s * (i >> 1), s, s, TC.soluk, 0.08, 1.8); const P = [[X + s, Y], [X + 2 * s, Y + s], [X + s, Y + 2 * s], [X, Y + s]]; saydam(ctx, k, () => dolu(ctx, P, TC.konum, 0.35)); kalem(ctx, [...P, P[0]], TC.konum, 3.4, { oran: k }); saydam(ctx, e(0.5, 0.65), () => etiket(ctx, "alan 2", X + s, Y + s, TC.cizgi)); m(ctx, e(0.65, 0.8), "√2", X + 1.66 * s, Y + 0.32 * s, TC.konum, "center", 24); m(ctx, 1, "1", X + s / 2, Y - 14, TC.soluk, "center"); m(ctx, 1, "1", X - 14, Y + s / 2, TC.soluk, "center"); }
  if (f === "yakin") { const X = dogru(ctx, 50, 535, 150, 1.3, 1.5, { adim: 0.05, bicim: (v) => v.toFixed(2) }), k = e(0.05, 0.2); m(ctx, 1, "√2 nerede?", 292, 92, TC.konum, "center", 22); for (const [v, q, y, j] of [[1.4, "1,4² = 1,96", 220, 0], [1.45, "1,45² = 2,1025", 220, 1], [1.41, "1,41² = 1,9881", 270, 2], [1.42, "1,42² = 2,0164", 270, 3]]) { const a = e(0.1 + 0.13 * j, 0.22 + 0.13 * j), c = v * v < 2 ? TC.hiz : TC.kuvvet; if (a > 0.02) { disk(ctx, X(v), 150, 6, c); m(ctx, a, q, j % 2 ? 330 : 255, y, c, j % 2 ? "left" : "right", 20); } } const z = e(0.68, 0.8); if (z > 0.02) { saydam(ctx, z, () => ok(ctx, X(Math.SQRT2), 112, X(Math.SQRT2), 142, TC.konum, 3)); m(ctx, z, "√2 = 1,41421… bitmez, tekrar etmez", 292, 325, TC.konum, "center", 21); } }
  if (f !== "yakin") satir(ctx, e, f === "dokuz" ? [["Alanı 9 olan karenin", 0, 1], ["kenarı 3'tür.", 0, 1], ["√9 = 3", TC.konum, 4], ["çünkü 3² = 9", TC.konum, 4]] : [["Büyük karenin alanı 4.", TC.soluk, 0], ["Köşeleri kes: yarısı", 0, 1], ["kalır, alan 2.", 0, 1], ["Kenarı √2", TC.konum, 4], ["Kesirle yazılamaz:", TC.konum, 5], ["irrasyonel sayıdır.", TC.konum, 5]], 340, 130);
}
