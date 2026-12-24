// `averageCamera` (9. sınıf Hareket ve Hareket Türleri: ortalama hız denetimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "gecis", duration: 8 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", q = H ? 1 : sinirla(p / 0.85); kalem(ctx, [[30, 200], [350, 200]], TC.cizgi, 3); for (const [x, t] of [[70, "14.00"], [310, "14.06"]]) { kalem(ctx, [[x, 200], [x, 110]], TC.soluk, 3); kutucuk(ctx, x - 16, 94, 32, 20, TC.konum, 0.6); m(ctx, x < 200 || q >= 1 ? 1 : 0, t, x, 76, TC.konum, "center"); } araba(ctx, 70 + 240 * q, 200, { renk: TC.hiz }); olcuYatay(ctx, 240, 70, 310, TC.ivme); m(ctx, 1, "12 km", 190, 264, TC.ivme, "center"); cember(ctx, 190, 128, 28, TC.kuvvet, 5); m(ctx, 1, "110", 190, 129, TC.cizgi, "center"); satir(ctx, e, H ? [["Süre: 6 dk = 0,1 h", 0, 0], ["12 km / 0,1 h", TC.ivme, 1.6], ["= 120 km/h", TC.ivme, 1.6], ["Sınır 110: aşılmış!", TC.kuvvet, 4], ["Ölçülen, ortalama", TC.konum, 5.6], ["sürattir.", TC.konum, 5.6]] : [["İki kamera aracın", 0, 0], ["geçiş saatini yazar.", 0, 0], ["Aradaki yol belli:", TC.ivme, 3], ["12 km", TC.ivme, 3]], 366, 100);
}
