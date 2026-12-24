// `rollingPath` (9. sınıf Hareket ve Hareket Türleri: tekerlekteki noktanın yolu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "iz", duration: 10 }, { name: "sonuc", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = 42, S1 = f === "sonuc", T = S1 ? 2 * PI2 * 0.97 : 2 * PI2 * 0.97 * sinirla(p / 0.92), X = (t) => 26 + R * t, Y = 220, N = (t) => [X(t) - R * Math.sin(t), Y - R + R * Math.cos(t)]; kalem(ctx, [[14, Y], [571, Y]], TC.cizgi, 3); kalem(ctx, Array.from({ length: 121 }, (_, i) => N(T * i / 120)), TC.kuvvet, 3); kalem(ctx, [[X(0), Y - R], [X(T), Y - R]], TC.hiz, 2, { kesik: [6, 6] }); cember(ctx, X(T), Y - R, R, TC.konum, 3); disk(ctx, X(T), Y - R, 5, TC.hiz); disk(ctx, ...N(T), 8, TC.kuvvet); m(ctx, 1, "merkez: düz çizgi (öteleme)", 292, 90, TC.hiz, "center"); m(ctx, 1, "kenardaki nokta: tepeli eğri (öteleme + dönme)", 292, 118, TC.kuvvet, "center"); m(ctx, S1 ? e(0.05, 0.25) : 0, "Nokta yere değdiği anda bir an durur", 292, 280, TC.konum, "center"); m(ctx, S1 ? e(0.45, 0.65) : 0, "Bu eğrinin adı sikloittir", 292, 316, TC.cizgi, "center");
}
