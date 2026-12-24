// `rubHands` (9. sınıf İç Enerji, Isı ve Sıcaklık: iş yaparak ısıtma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "surt", duration: 8 }, { name: "pompa", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "surt") { const z = 26 * Math.sin(p * 40) * (1 - e(0.8, 0.95)), T = 30 + 40 * e(0.05, 0.8), c = renkT(T, 25, 75); kutucuk(ctx, 60, 230, 250, 46, TC.ivme, 0.4, 3); kutucuk(ctx, 130 + z, 184, 110, 44, TC.ivme, 0.4, 3); kalem(ctx, [[130, 229], [240, 229]], c, 8); ok(ctx, 185 + z, 160, 185 + z + (Math.cos(p * 40) > 0 ? 60 : -60), 160, TC.hiz, 5); parca(ctx, 70, 236, 230, 36, { nx: 14, ny: 2, v: 0.3 + e(0, 0.8), t: p * 8, hal: "kati", renk: c, r: 4 }); m(ctx, 1, "tahta tahtaya sürtünüyor", 185, 304, TC.cizgi, "center", 16); } else { const k = 0.5 + 0.5 * Math.cos(Math.PI * Math.min(p * 1.5, 1)), y = 236 - 130 * k, c = renkT(20 + 70 * (1 - k)); kalem(ctx, [[140, 70], [140, 300], [230, 300], [230, 70]], TC.cizgi, 3.4); kutucuk(ctx, 142, y, 86, 14, TC.konum, 0.7); kalem(ctx, [[185, y], [185, y - 60]], TC.konum, 5); ok(ctx, 185, y - 100, 185, y - 62, TC.hiz, 6); parca(ctx, 144, y + 16, 82, 282 - y, { nx: 5, ny: 4, v: 1 + 1.4 * (1 - k), t: p * 5, hal: "gaz", renk: c, r: 5 }); m(ctx, 1, "bisiklet pompası", 185, 324, TC.cizgi, "center", 16); } satir(ctx, e, f === "surt" ? [["Ellerini hızla sürt:", 0, 0], ["ısınırlar!", TC.kuvvet, 0], ["Isı alan yok; yapılan", 0, 3], ["iş taneciklerin", TC.konum, 3], ["hızını artırır.", TC.konum, 3]] : [["Havayı hızla sıkıştır:", 0, 0], ["pompa ısınır.", TC.kuvvet, 0], ["İç enerji iki yolla", 0, 4], ["artar:", 0, 4], ["ısı alarak ya da", TC.konum, 4], ["iş yapılarak.", TC.konum, 4]], 366, 110);
}
