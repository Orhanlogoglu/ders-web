// `panCapacity` (9. sınıf Isı, Öz Isı, Isı Sığası: tavanın ısı sığası; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "siga", duration: 8 }, { name: "isi", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const I = f === "isi", k = I ? e(0.05, 0.7) : 0, tava = (x, w, h, ad, C) => { const c = I ? renkT(20 + 200 * k, 20, 220) : TC.soluk, y = 230; kutucuk(ctx, x, y - h, w, h, c, 0.55, 3); kalem(ctx, [[x + w, y - h + 6], [x + w + 40, y - h - 8]], TC.ivme, 7); for (let i = 0; i < 3; i++) { const X = x + w * (i + 0.5) / 3; if (I) dolu(ctx, [[X - 8, 256], [X, 236 + 3 * Math.sin(p * 40 + i)], [X + 8, 256]], TC.konum, 0.8); } m(ctx, 1, ad, x + w / 2, 276, TC.cizgi, "center", 17); m(ctx, 1, C, x + w / 2, 300, TC.konum, "center", 16); }; tava(24, 90, 18, "1 kg", "110 cal/°C"); tava(184, 120, 28, "2 kg", "220 cal/°C"); if (I) { m(ctx, 1, `${ond(20 + 200 * k, 0)} °C`, 69, 180, renkT(20 + 200 * k, 20, 220), "center", 18); m(ctx, 1, `${ond(20 + 200 * k, 0)} °C`, 244, 170, renkT(20 + 200 * k, 20, 220), "center", 18); m(ctx, 1, `${ond(22 * k, 0)} kcal`, 69, 330, TC.ivme, "center", 18); m(ctx, 1, `${ond(44 * k, 0)} kcal`, 244, 330, TC.ivme, "center", 18); } else m(ctx, 1, "döküm demir: *c* = 0,11 cal/(g·°C)", 170, 110, TC.soluk, "center", 16); satir(ctx, e, I ? [["İkisi de 200 °C", 0, 0], ["ısınsın:", 0, 0], ["*Q* = *C*·Δ*T*", TC.konum, 2], ["110 · 200 = 22 kcal", 0, 4], ["220 · 200 = 44 kcal", 0, 5]] : [["*C* = *m*·*c*", TC.konum, 0], ["1000 · 0,11 = 110", 0, 2], ["2000 · 0,11 = 220", 0, 3], ["Kütle 2 kat: ısı", 0, 5], ["sığası 2 kat; öz ısı", 0, 5], ["aynı.", 0, 5]], 372, 115); calNot(ctx);
}
