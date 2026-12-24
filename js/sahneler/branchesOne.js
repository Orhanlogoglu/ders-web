// `branchesOne` (9. sınıf Fizik Biliminin Alt Dalları: mekanik, elektromanyetizma, termodinamik, optik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "mekanik", duration: 7 }, { name: "elektro", duration: 7 }, { name: "termo", duration: 7 }, { name: "optik", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    mekanik: ["rampa", [["Mekanik", TC.konum, 0], ["Kuvvet, hareket ve", 0, 1.4], ["denge", 0, 1.4], ["Rampadan inen top,", TC.hiz, 3.6], ["köprü, salıncak", TC.hiz, 3.6]]],
    elektro: ["pusula", [["Elektromanyetizma", TC.konum, 0], ["Elektrik yükü, akım", 0, 1.4], ["ve mıknatıs", 0, 1.4], ["Pusula, ampul,", TC.hiz, 3.6], ["elektrik motoru", TC.hiz, 3.6]]],
    termo: ["buz", [["Termodinamik", TC.konum, 0], ["Isı, sıcaklık ve", 0, 1.4], ["enerji dönüşümü", 0, 1.4], ["Eriyen buz, kaynayan", TC.hiz, 3.6], ["su, motor", TC.hiz, 3.6]]],
    optik: ["prizma", [["Optik", TC.konum, 0], ["Işık ve görme", 0, 1.4], ["Prizma, ayna, gözlük,", TC.hiz, 3.6], ["mercek", TC.hiz, 3.6]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, kare.oynayanIlerleme * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
