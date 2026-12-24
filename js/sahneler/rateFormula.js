// `rateFormula` (9. sınıf Isı İletim Hızı: dört etken tek bağıntıda; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "bagin", duration: 8 }, { name: "sayi", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const N = f === "sayi"; dolu(ctx, [[70, 110], [210, 80], [210, 270], [70, 300]], TC.hiz, 0.25); kalem(ctx, [[70, 110], [210, 80], [210, 270], [70, 300], [70, 110]], TC.cizgi, 3); kalem(ctx, [[210, 80], [236, 88], [236, 278], [210, 270]], TC.cizgi, 3); m(ctx, 1, N ? "*A* = 1 m²" : "*A*: alan", 140, 190, TC.konum, "center", 18); m(ctx, 1, N ? "*L* = 0,004 m" : "*L*: kalınlık", 246, 66, "#7BE495", "center", 16); isiOk(ctx, 240, 180, 240 + 90 * e(0.05, 0.4), 180, TC.kuvvet, p * 6, 5); m(ctx, 1, N ? "Δ*T* = 10 °C" : "Δ*T*: iki yüzün farkı", 160, 328, TC.ivme, "center", 16); satir(ctx, e, N ? [["Cam: *k* = 0,24", TC.hiz, 0], ["0,24 · 1 · 10 / 0,004", 0, 3], ["= 600 cal/s", TC.konum, 4], ["Bu, camın iki yüzü", TC.soluk, 5], ["arasındaki farkladır.", TC.soluk, 5]] : [["*Q* / *t* =", TC.konum, 0], ["*k* · *A* · Δ*T* / *L*", TC.konum, 0], ["*k*: ısı iletim", TC.hiz, 3], ["katsayısı", TC.hiz, 3], ["Üstte: hızı artıranlar", 0, 4.5], ["Altta: azaltan", 0, 5.5]], 368, 120); calNot(ctx);
}
