// `saltIce` (9. sınıf Hâl Değişimi: tuzlu su; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kap", duration: 8 }, { name: "yol", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kap") { const T = 5 - 13 * e(0, 0.9); [["saf su", 40, TC.hiz, T <= 0], ["tuzlu su", 175, "#7BE495", false]].forEach(([ad, x, c, don]) => { bardak(ctx, x, 290, 100, 140, 110, c, don ? 0.55 : 0.25); parca(ctx, x + 6, 184, 88, 102, { nx: 5, ny: 5, v: don ? 0.35 : 0.9, t: p * 7, hal: don ? "kati" : "sivi", renk: don ? TC.cizgi : c, r: 6 }); m(ctx, 1, ad, x + 50, 314, c, "center", 17); m(ctx, 1, don ? "dondu" : "sıvı", x + 50, 134, don ? TC.cizgi : c, "center", 17); }); termo(ctx, 318, 276, T, { min: -15, max: 10, boy: 150, renk: TC.hiz, yaz: "" }); m(ctx, 1, `${ond(T, 0)} °C`, 318, 312, TC.hiz, "center", 17); } else { kalem(ctx, [[20, 260], [350, 260]], TC.cizgi, 3); const k = e(0.35, 0.9); if (k < 0.98) kutucuk(ctx, 30, 260 - 12 * (1 - k), 310, 12 * (1 - k) + 1, TC.hiz, 0.6); araba(ctx, 120 + 90 * p, 258 - 12 * (1 - k), { renk: TC.konum, s: 1.3 }); for (let i = 0; i < 26; i++) { const q = sinirla(p * 3 - 0.05 * i); disk(ctx, 40 + 11.6 * i, 120 + (252 - 120) * q, 2.8, TC.cizgi); } m(ctx, 1, "yol −5 °C", 185, 290, TC.hiz, "center", 17); } satir(ctx, e, f === "kap" ? [["Saf su 0 °C'de donar.", TC.hiz, 0], ["Tuzlu su 0 °C'nin", "#7BE495", 3], ["altında donar.", "#7BE495", 3], ["Karışımların erime ve", 0, 5], ["kaynama sıcaklığı", 0, 5], ["farklıdır.", 0, 5]] : [["Buzlu yola tuz:", 0, 0], ["buz 0 °C'nin altında", TC.konum, 3], ["da erir, yol açılır.", TC.konum, 3]], 368, 115);
}
