// `stateParticles` (9. sınıf Hâl Değişimi: maddenin hâlleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kati", duration: 6 }, { name: "sivi", duration: 6 }, { name: "gaz", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = p * 7; kalem(ctx, [[70, 80], [70, 310], [300, 310], [300, 80]], TC.cizgi, 3.4); if (f === "gaz") kalem(ctx, [[70, 80], [300, 80]], TC.cizgi, 3.4); if (f === "kati") { for (let i = 0; i < 5; i++) { kalem(ctx, [[125, 180 + 29 * i], [245, 180 + 29 * i]], alfaRenk(TC.cizgi, 0.4), 1.6); kalem(ctx, [[127 + 29 * i, 178], [127 + 29 * i, 300]], alfaRenk(TC.cizgi, 0.4), 1.6); } parca(ctx, 112, 164, 146, 146, { nx: 5, ny: 5, v: 0.8, t, hal: "kati", renk: TC.hiz, r: 10 }); } else if (f === "sivi") { dolu(ctx, [[72, 200], [298, 200], [298, 308], [72, 308]], TC.hiz, 0.15); parca(ctx, 74, 202, 222, 106, { nx: 8, ny: 4, v: 1, t, renk: TC.hiz, r: 10 }); } else parca(ctx, 72, 82, 226, 226, { nx: 5, ny: 3, v: 1.4, t, hal: "gaz", renk: TC.hiz, r: 10 }); satir(ctx, e, { kati: [["Katı", TC.konum, 0], ["Tanecikler sıkı dizili,", 0, 1], ["yerinde titreşir.", 0, 1], ["Biçimi ve hacmi", TC.hiz, 3], ["bellidir.", TC.hiz, 3]], sivi: [["Sıvı", TC.konum, 0], ["Tanecikler yakın, ama", 0, 1], ["birbiri üstünde kayar.", 0, 1], ["Hacmi belli, biçimi", TC.hiz, 3], ["kabına uyar.", TC.hiz, 3]], gaz: [["Gaz", TC.konum, 0], ["Tanecikler uzak,", 0, 1], ["serbestçe uçar.", 0, 1], ["Bulunduğu kabı", TC.hiz, 3], ["doldurur.", TC.hiz, 3]] }[f], 364, 120);
}
