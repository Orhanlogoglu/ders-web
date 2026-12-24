// `heatBars` (9. sınıf Isı, Öz Isı, Isı Sığası: öz ısı tablosu; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "tablo", duration: 9 }, { name: "esit", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "tablo", D = [["su", 1, 10, TC.hiz], ["buz", 0.5, 20, TC.hiz], ["alüminyum", 0.21, 48, TC.soluk], ["kum", 0.2, 50, TC.konum], ["demir", 0.11, 91, TC.ivme], ["bakır", 0.09, 111, TC.kuvvet]]; D.forEach(([ad, c, d, r], i) => { const y = 74 + 42 * i, k = e(0.05 + 0.07 * i, 0.3 + 0.07 * i), L = T ? 176 * c : 176 * d / 111; m(ctx, 1, ad, 114, y + 13, r, "right", 17); kutucuk(ctx, 122, y, Math.max(L * k, 2), 26, r, 0.45); m(ctx, k, T ? ond(c, i < 2 ? (i ? 1 : 0) : 2) : `${d} °C`, 130 + L * k, y + 13, TC.cizgi, "left", 16); }); m(ctx, 1, T ? "öz ısı: cal/(g·°C)" : "100 g'a 1000 cal: Δ*T*", 122, 344, TC.soluk, "left", 16); satir(ctx, e, T ? [["Suyun öz ısısı çok", TC.hiz, 0], ["büyük: geç ısınır,", TC.hiz, 0], ["geç soğur.", TC.hiz, 0], ["Aynı madde, farklı", 0, 4], ["hâl: su 1, buz 0,5", 0, 4]] : [["Herkese eşit ısı ver:", 0, 0], ["öz ısısı küçük olan", TC.kuvvet, 3], ["çok ısınır.", TC.kuvvet, 3], ["Δ*T* = *Q* / (*m*·*c*)", TC.konum, 5]], 376, 120); calNot(ctx);
}
