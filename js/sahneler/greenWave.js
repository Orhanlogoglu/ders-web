// `greenWave` (9. sınıf Hareket ve Hareket Türleri: yeşil dalga; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "uygun", duration: 10 }, { name: "hizli", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hizli", X = (a) => 70 + 0.72 * a, T = 66 * p, yes = (i) => T >= 30 * i; let x; if (H) { const v = 15; x = T < 20 ? v * T : T < 30 ? 300 : T < 50 ? 300 + v * (T - 30) : 600; } else x = Math.min(10 * T, 640); kalem(ctx, [[30, 220], [566, 220]], TC.cizgi, 3); [0, 1, 2].forEach((i) => { const u = X(300 * i); kalem(ctx, [[u, 220], [u, 130]], TC.soluk, 3); kutucuk(ctx, u - 11, 92, 22, 44, TC.cizgi, 0.1, 2); disk(ctx, u, 103, 7, yes(i) ? alfaRenk(TC.kuvvet, 0.2) : TC.kuvvet); disk(ctx, u, 125, 7, yes(i) ? "#7BE495" : alfaRenk("#7BE495", 0.2)); m(ctx, 1, `${30 * i}. s yeşil`, u, 70, TC.soluk, "center", 15); }); araba(ctx, X(x) - 34, 220, { renk: H ? TC.ivme : TC.hiz }); for (const i of [0, 1]) { olcuYatay(ctx, 250, X(300 * i), X(300 * i + 300), TC.soluk); m(ctx, 1, "300 m", X(300 * i + 150), 270, TC.soluk, "center", 15); } m(ctx, 1, `*t* = ${ond(T, 0)} s`, 60, 300, TC.kuvvet); const dur = H && ((T >= 20 && T < 30) || (T >= 50 && T < 60)); m(ctx, 1, H ? (dur ? "54 km/h: kırmızıda bekliyor!" : "54 km/h (15 m/s)") : "36 km/h (10 m/s): hep yeşil", 292, 330, H ? TC.ivme : TC.hiz, "center"); m(ctx, e(0.7, 0.85), H ? "Daha hızlı gitmek zaman kazandırmadı" : "300 m / 30 s = 10 m/s", 292, 360, TC.konum, "center", 17);
}
