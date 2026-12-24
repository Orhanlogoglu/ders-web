// `greenhouseBlue` (9. sınıf Isı Aktarım Yolları: sera etkisi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
const rs = (i) => { const q = Math.sin(12.9898 * i + 4.1) * 43758.5453; return q - Math.floor(q); };
export const fazlar = [{ name: "gelen", duration: 8 }, { name: "isima", duration: 8 }, { name: "artar", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A1 = f === "artar", Yy = (x) => 312 - 18 * Math.sin(Math.PI * x / 360); kalem(ctx, Array.from({ length: 37 }, (_, i) => [10 * i, Yy(10 * i)]), "#7BE495", 5); dolu(ctx, [...Array.from({ length: 37 }, (_, i) => [10 * i, Yy(10 * i)]), [360, 350], [0, 350]], "#7BE495", 0.25); dolu(ctx, [[0, 130], [360, 130], [360, 196], [0, 196]], TC.hiz, A1 ? 0.12 + 0.2 * e(0, 0.5) : 0.12); const n = A1 ? 16 + Math.round(18 * e(0, 0.5)) : 16; for (let i = 0; i < n; i++) disk(ctx, 10 + 340 * rs(i + 3), 138 + 50 * rs(i + 60), 4.5, TC.konum); m(ctx, 1, "sarı noktalar: sera gazları", 180, 334, TC.konum, "center", 15); if (f === "gelen") { disk(ctx, 40, 50, 24, TC.konum); const k = e(0.05, 0.4); for (const d of [0, 70, 140]) isiOk(ctx, 60 + d, 70, 60 + d + 80 * k, 70 + 224 * k, TC.konum, p * 4, 4); const y = e(0.5, 0.8); if (y > 0.05) isiOk(ctx, 226, 288, 226 + 80 * y, 288 - 210 * y, TC.konum, p * 4, 2.4); } else { const k = e(0.05, 0.3), g = e(0.4, 0.7); for (const x of [60, 150, 240]) isiOk(ctx, x, 292, x, 292 - 120 * k, TC.kuvvet, p * 5, 4); isiOk(ctx, 240, 128, 240, 128 - 64 * g, TC.kuvvet, p * 5, A1 ? 2 : 4); for (const x of A1 ? [90, 180, 270, 320] : [90, 180]) isiOk(ctx, x, 196, x + 10, 196 + 86 * g, TC.ivme, p * 5, A1 ? 5 : 3.4); } satir(ctx, e, { gelen: [["Güneş ışığı havadan", TC.konum, 0], ["geçer, yeri ısıtır.", TC.konum, 0], ["Bir bölümü geri", 0, 5], ["yansır.", 0, 5]], isima: [["Isınan yer kızılötesi", TC.kuvvet, 0], ["ışıma yapar.", TC.kuvvet, 0], ["Sera gazları bir", TC.ivme, 3], ["bölümünü soğurup", TC.ivme, 3], ["geri yollar.", TC.ivme, 3], ["Bu olmasa donardık!", 0, 5.5]], artar: [["Kömür, petrol, gaz", 0, 0], ["yakınca CO₂ artar.", 0, 0], ["Geri dönen ışıma", TC.ivme, 3], ["çoğalır:", TC.ivme, 3], ["Dünya ısınır.", TC.kuvvet, 5]] }[f], 370, 110);
}
