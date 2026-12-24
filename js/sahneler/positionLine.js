// `positionLine` (9. sınıf Hareket ve Hareket Türleri: konum ve referans; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "kule", duration: 8 }, { name: "okul", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "okul", X = (a) => 60 + 0.62 * a, y = 230, ref = K ? 200 : 400; kalem(ctx, [[30, y], [556, y]], TC.cizgi, 3); for (let a = 0; a <= 700; a += 100) kalem(ctx, [[X(a), y - 5], [X(a), y + 5]], TC.soluk, 1.8); for (const [a, t, c] of [[200, "okul", TC.ivme], [400, "saat kulesi", TC.hiz]]) { kutucuk(ctx, X(a) - 13, y - (t === "okul" ? 40 : 78), 26, t === "okul" ? 40 : 78, c, 0.35, 2.6); m(ctx, 1, t, X(a), y - (t === "okul" ? 56 : 94), c, "center", 16); } insan(ctx, X(600), y, { renk: TC.konum, s: 1.2 }); m(ctx, 1, "Ali", X(600), y - 92, TC.konum, "center", 16); m(ctx, 1, "0", X(ref), y + 26, TC.kuvvet, "center"); ok(ctx, X(ref), y + 56, X(ref) + (X(600) - X(ref)) * e(0.15, 0.45), y + 56, TC.konum, 6); m(ctx, e(0.45, 0.55), K ? "+400 m" : "+200 m", (X(ref) + X(600)) / 2, y + 82, TC.konum, "center"); m(ctx, 1, K ? "Referans okul: Ali 400 m doğuda" : "Referans saat kulesi: Ali 200 m doğuda", 292, 74, TC.cizgi, "center"); m(ctx, e(0.7, 0.85), K ? "Ali yerinden oynamadı ama konumu değişti" : "Doğu +, batı − alınır", 292, 354, TC.soluk, "center", 16);
}
