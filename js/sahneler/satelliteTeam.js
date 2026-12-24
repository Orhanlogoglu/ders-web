// `satelliteTeam` (9. sınıf Kariyer Keşfi: bir uydunun ekibi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "tasarim", duration: 6 }, { name: "firlatma", duration: 6 }, { name: "yorunge", duration: 6 }, { name: "goruntu", duration: 6 }, { name: "haber", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    tasarim: ["cip", [["Tasarım", TC.konum, 0], ["Uzay ve elektronik", 0, 1.4], ["mühendisleri devreleri", 0, 1.4], ["ve gövdeyi tasarlar.", 0, 1.4]]],
    firlatma: ["roket", [["Fırlatma", TC.konum, 0], ["Makine mühendisleri", 0, 1.4], ["roketin motorunu", 0, 1.4], ["hazırlar.", 0, 1.4], ["mekanik,", TC.hiz, 3.6], ["termodinamik", TC.hiz, 3.6]]],
    yorunge: ["uydu", [["Yörünge", TC.konum, 0], ["Fizikçiler ve", 0, 1.4], ["matematikçiler yolu", 0, 1.4], ["hesaplar.", 0, 1.4], ["mekanik", TC.hiz, 3.6]]],
    goruntu: ["mercek", [["Görüntü", TC.konum, 0], ["Optik mühendisleri", 0, 1.4], ["kamerayı yapar.", 0, 1.4], ["optik", TC.hiz, 3.6]]],
    haber: ["anten", [["Haberleşme", TC.konum, 0], ["Elektronik mühendisi", 0, 1.4], ["ve yazılımcı veriyi", 0, 1.4], ["yere indirir.", 0, 1.4], ["elektromanyetizma", TC.hiz, 3.6]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, kare.oynayanIlerleme * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
