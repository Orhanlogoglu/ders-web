// `hospitalPhysics` (9. sınıf Kariyer Keşfi: hastanede fizik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "mr", duration: 7 }, { name: "goz", duration: 7 }, { name: "isin", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    mr: ["mr", [["MR cihazı", TC.konum, 0], ["Güçlü mıknatıs ve", 0, 1.4], ["radyo dalgası", 0, 1.4], ["elektromanyetizma", TC.hiz, 3.2], ["Medikal fizikçi", TC.ivme, 4.8], ["ayarını denetler.", TC.ivme, 4.8]]],
    goz: ["goz", [["Göz muayenesi", TC.konum, 0], ["Işığın kırılması", 0, 1.4], ["ölçülür.", 0, 1.4], ["optik", TC.hiz, 3.2], ["Optisyen gözlük", TC.ivme, 4.8], ["camını hazırlar.", TC.ivme, 4.8]]],
    isin: ["atom", [["Işın tedavisi", TC.konum, 0], ["Radyasyonun dozu", 0, 1.4], ["hesaplanır.", 0, 1.4], ["nükleer ve atom fiz.", TC.hiz, 3.2], ["Medikal fizikçi dozu", TC.ivme, 4.8], ["planlar.", TC.ivme, 4.8]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, kare.oynayanIlerleme * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
