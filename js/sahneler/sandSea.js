// `sandSea` (9. sınıf Isı, Öz Isı, Isı Sığası: kum ve deniz; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "gunduz", duration: 8 }, { name: "gece", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const g = f === "gunduz", q = e(0.1, 0.8), K = g ? 22 + 28 * q : 50 - 32 * q, D = g ? 22 + 3 * q : 25 - 2 * q; if (g) { disk(ctx, 60, 74, 24, TC.konum); for (let i = 0; i < 8; i++) { const a = i * PI2 / 8 + p; kalem(ctx, [[60 + 30 * Math.cos(a), 74 + 30 * Math.sin(a)], [60 + 40 * Math.cos(a), 74 + 40 * Math.sin(a)]], TC.konum, 3); } for (const x of [110, 270]) isiOk(ctx, x - 30, 104, x, 210, TC.konum, p * 4); } else { cember(ctx, 60, 74, 22, TC.soluk, 4); for (const [x, L] of [[110, 90], [270, 40]]) isiOk(ctx, x, 236, x, 236 - L, TC.ivme, p * 4); } dolu(ctx, [[20, 250], [180, 262], [180, 340], [20, 340]], TC.konum, 0.35); kalem(ctx, [[20, 250], [180, 262]], TC.konum, 4); dolu(ctx, [[180, 266], [350, 266], [350, 340], [180, 340]], TC.hiz, 0.35); kalem(ctx, Array.from({ length: 35 }, (_, i) => [180 + 5 * i, 266 + 3 * Math.sin(i + 8 * p)]), TC.hiz, 4); termo(ctx, 70, 322, K, { min: 0, max: 60, boy: 100 }); termo(ctx, 244, 322, D, { min: 0, max: 60, boy: 100 }); m(ctx, 1, "kum", 150, 322, TC.konum, "center", 17); m(ctx, 1, "deniz", 324, 322, TC.hiz, "center", 17); satir(ctx, e, g ? [["Aynı güneş, farklı", 0, 0], ["ısınma!", 0, 0], ["1 g suyu 1 °C ısıtmak", TC.hiz, 3], ["kumdakinin 5 katı", TC.hiz, 3], ["ısı ister.", TC.hiz, 3]] : [["Gece ikisi de ısı", 0, 0], ["verir.", 0, 0], ["Kum çabuk soğur,", TC.konum, 3], ["deniz ılık kalır.", TC.hiz, 3], ["Kıyılarda hava bu", 0, 5], ["yüzden yumuşaktır.", 0, 5]], 366, 110);
}
