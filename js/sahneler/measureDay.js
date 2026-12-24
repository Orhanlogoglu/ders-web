// `measureDay` (9. sınıf Temel ve Türetilmiş Nicelikler: günlük ölçümler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "kutle", duration: 6 }, { name: "zaman", duration: 6 }, { name: "sicaklik", duration: 6 }, { name: "hacim", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    kutle: ["terazi", [["Markette terazi:", 0, 0], ["2 kg elma", TC.konum, 1], ["Ölçülen: kütle", TC.hiz, 3]]],
    zaman: ["saat", [["Okula yürüyüş:", 0, 0], ["20 dakika", TC.konum, 1], ["Ölçülen: zaman", TC.hiz, 3]]],
    sicaklik: ["termometre", [["Bugün hava:", 0, 0], ["14 °C", TC.konum, 1], ["Ölçülen: sıcaklık", TC.hiz, 3]]],
    hacim: ["kup", [["Aylık su faturası:", 0, 0], ["12 m³", TC.konum, 1], ["Ölçülen: hacim", TC.hiz, 3], ["Birimi, metreden", TC.ivme, 5], ["kurulmuş!", TC.ivme, 5]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, p * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
