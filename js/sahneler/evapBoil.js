// `evapBoil` (9. sınıf Hâl Değişimi: buharlaşma ve kaynama; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "buhar", duration: 8 }, { name: "kayna", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f === "kayna", c = K ? renkT(100) : renkT(25), t = p * 8; if (K) isitici(ctx, 170, 302, 170, t); bardak(ctx, 80, 300, 180, 170, 120, c, 0.25); for (let i = 0; i < (K ? 12 : 6); i++) { const q = ((i * 0.37 + p * (K ? 2.4 : 1.2)) % 1); disk(ctx, 96 + 148 * ((i * 0.618) % 1) + 6 * Math.sin(5 * q + i), 176 - 90 * q, 4.5, TC.cizgi); } if (K) for (let i = 0; i < 14; i++) { const q = (i * 0.29 + p * 3) % 1; cember(ctx, 94 + 152 * ((i * 0.755) % 1), 292 - 106 * q, 4 + 7 * q, TC.cizgi, 2.2); } termo(ctx, 310, 290, K ? 100 : 25, { boy: 170, yaz: "" }); m(ctx, 1, K ? "100 °C" : "25 °C", 310, 324, c, "center", 17); satir(ctx, e, K ? [["Kaynama", TC.kuvvet, 0], ["Belirli bir sıcaklıkta", 0, 1], ["olur: sabit kalır.", 0, 1], ["Sıvının her yerinde", TC.konum, 3], ["kabarcık oluşur.", TC.konum, 3]] : [["Buharlaşma", TC.hiz, 0], ["Her sıcaklıkta olur.", 0, 1], ["Yalnızca yüzeyde:", TC.konum, 3], ["hızlı tanecikler", TC.konum, 3], ["kaçar.", TC.konum, 3]], 370, 120);
}
