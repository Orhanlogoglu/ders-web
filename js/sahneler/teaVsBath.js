// `teaVsBath` (9. sınıf İç Enerji, Isı ve Sıcaklık: çay mı küvet mi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "hiz", duration: 7 }, { name: "say", duration: 7 }, { name: "yari", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = p * 7, Y = f === "yari", q = Y ? e(0.1, 0.5) : 0; bardak(ctx, 30, 300, 62, 78, 62, renkT(80), 0.2); parca(ctx, 33, 240, 56, 58, { nx: 3, ny: 3, v: 1.2, t, renk: renkT(80), r: 5 }); m(ctx, 1, "çay 80 °C", 61, 324, renkT(80), "center", 16); bardak(ctx, 130, 300, 220, 170, 140, renkT(38), 0.18); parca(ctx, 134, 162, Y ? 104 : 212, 136, { nx: Y ? 6 : 12, ny: 8, v: 0.6, t, renk: renkT(38), r: 5 }); if (Y) { parca(ctx, 246, 162, 100, 136, { nx: 6, ny: 8, v: 0.6, t, renk: renkT(38), r: 5 }); kalem(ctx, [[240, 130], [240, 130 + 170 * q]], TC.konum, 4, { kesik: [9, 6] }); } m(ctx, 1, "küvet 40 °C", 240, 324, renkT(38), "center", 16); if (f === "hiz") { ok(ctx, 50, 270, 50 + 52 * e(0, 0.4), 250, TC.konum, 4); ok(ctx, 200, 230, 200 + 24 * e(0, 0.4), 222, TC.konum, 4); } satir(ctx, e, { hiz: [["Çayın tanecikleri", 0, 0], ["ortalama daha hızlı:", 0, 0], ["sıcaklığı büyük.", TC.kuvvet, 2]], say: [["Küvette tanecik", 0, 0], ["sayısı çok fazla.", 0, 0], ["Toplam enerji, yani", TC.konum, 2], ["iç enerji küvette", TC.konum, 2], ["daha büyük!", TC.konum, 2]], yari: [["Suyun yarısını ayır:", 0, 0], ["sıcaklık yine 40 °C.", TC.kuvvet, 2], ["İç enerji ise", TC.konum, 4], ["yarıya iner.", TC.konum, 4]] }[f], 366, 125);
}
