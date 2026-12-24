// `scienceLinks` (9. sınıf Fizik Bilimi: öteki bilimlerle bağlar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "matematik", duration: 7 }, { name: "kimya", duration: 7 }, { name: "biyoloji", duration: 7 }, { name: "muzik", duration: 7 }, { name: "uzay", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    matematik: ["top", [["Matematik", TC.konum, 0], ["Topun yolu bir", 0, 1.4], ["eğridir; denklemle", 0, 1.4], ["yazılır.", 0, 1.4], ["Matematik, fiziğin", TC.hiz, 4], ["dilidir.", TC.hiz, 4]]],
    kimya: ["pil", [["Kimya", TC.konum, 0], ["Pilde kimyasal", 0, 1.4], ["tepkime olur.", 0, 1.4], ["Açığa çıkan enerji", TC.hiz, 4], ["ampulü yakar.", TC.hiz, 4]]],
    biyoloji: ["goz", [["Biyoloji", TC.konum, 0], ["Göz merceği ışığı", 0, 1.4], ["kırar.", 0, 1.4], ["Ağ tabakada ters", TC.hiz, 4], ["görüntü oluşur.", TC.hiz, 4]]],
    muzik: ["gitar", [["Müzik", TC.konum, 0], ["Titreşen tel ses", 0, 1.4], ["üretir.", 0, 1.4], ["Kısa tel daha hızlı", TC.hiz, 4], ["titreşir: ses incelir.", TC.hiz, 4]]],
    uzay: ["uydu", [["Astronomi ve uzay", TC.konum, 0], ["Kütle çekimi uyduyu", TC.kuvvet, 1.4], ["Dünya'ya çeker.", TC.kuvvet, 1.4], ["Uydu bu yüzden", TC.hiz, 4], ["yörüngede dolanır.", TC.hiz, 4]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, kare.oynayanIlerleme * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
