// `roomAir` (9. sınıf Isı Aktarım Yolları: odadaki hava; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "petek", duration: 8 }, { name: "klima", duration: 8 }, { name: "yilan", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = p; if (f === "yilan") { for (let i = 0; i < 6; i++) kutucuk(ctx, 90 + 30 * i, 262, 24, 60, TC.kuvvet, 0.4); for (const x of [110, 170, 230]) isiOk(ctx, x, 252, x, 206, TC.ivme, p * 6); kalem(ctx, [[180, 50], [180, 84]], TC.cizgi, 2.4); kalem(ctx, Array.from({ length: 70 }, (_, i) => { const a = i / 69, q = a * 3 * PI2 + p * 16, r = 8 + 58 * a; return [180 + r * Math.cos(q), 84 + 100 * a + 0.22 * r * Math.sin(q)]; }), "#7BE495", 6); m(ctx, 1, "sıcak petek", 178, 342, TC.kuvvet, "center", 16); } else { const P1 = f === "petek", yon = P1 ? 1 : -1; kutucuk(ctx, 26, 70, 322, 250, TC.cizgi, 0.04, 4); if (P1) for (let i = 0; i < 3; i++) kutucuk(ctx, 38 + 18 * i, 256, 14, 56, TC.kuvvet, 0.5); else kutucuk(ctx, 34, 84, 74, 26, TC.hiz, 0.5); for (let i = 0; i < 18; i++) { const a = PI2 * (i / 18 + t * 0.9) * 1, x = 195 - 118 * Math.cos(a), y = 194 - yon * 88 * Math.sin(a) * 1; const T = P1 ? 95 - 80 * (((i / 18 + t * 0.9) % 1)) : 10 + 75 * (((i / 18 + t * 0.9) % 1)); disk(ctx, x, y, 7, renkT(T)); } if (P1) { ok(ctx, 150, 90, 230, 90, TC.kuvvet, 4); ok(ctx, 240, 300, 160, 300, TC.hiz, 4); } else { ok(ctx, 150, 300, 230, 300, TC.hiz, 4); ok(ctx, 240, 90, 160, 90, TC.kuvvet, 4); } m(ctx, 1, P1 ? "petek altta" : "klima üstte", 187, 342, P1 ? TC.kuvvet : TC.hiz, "center", 16); } satir(ctx, e, { petek: [["Petekte ısınan hava", TC.kuvvet, 0], ["yükselir, soğuyan", 0, 0], ["hava iner.", TC.hiz, 0], ["Tavan bu yüzden daha", 0, 4], ["sıcaktır.", 0, 4]], klima: [["Soğutan klima yukarı", TC.hiz, 0], ["konur: soğuk hava", 0, 0], ["aşağı iner,", 0, 0], ["sıcak hava yükselir.", TC.kuvvet, 3]], yilan: [["Kâğıt yılan:", "#7BE495", 0], ["yükselen sıcak hava", 0, 0], ["spirali döndürür.", 0, 0], ["Konveksiyonun kanıtı!", TC.konum, 4]] }[f], 366, 120);
}
