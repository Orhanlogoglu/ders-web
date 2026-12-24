// `physicsDay` (9. sınıf Fizik Bilimi: bir günde fizik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "caydanlik", duration: 7 }, { name: "fren", duration: 7 }, { name: "telefon", duration: 7 }, { name: "gokkusagi", duration: 7 }, { name: "ay", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    caydanlik: ["caydanlik", [["Su kaynar, buhar", 0, 0], ["kapağı titretir.", 0, 0], ["Isı ve sıcaklık:", TC.ivme, 3], ["termodinamik", TC.konum, 4]]],
    fren: ["otobus", [["Otobüs fren yapar,", 0, 0], ["yolcular öne savrulur.", 0, 0], ["Hareket ve kuvvet:", TC.ivme, 3], ["mekanik", TC.konum, 4]]],
    telefon: ["telefon", [["Şarj olan telefon", 0, 0], ["hafifçe ısınır.", 0, 0], ["Elektrik enerjisinin", TC.ivme, 3], ["bir kısmı ısıya", TC.ivme, 3], ["dönüşür.", TC.ivme, 3]]],
    gokkusagi: ["gokkusagi", [["Güneş arkandayken", 0, 0], ["yağmur damlaları", 0, 0], ["ışığı renklere ayırır.", 0, 0], ["Işık olayları:", TC.ivme, 3], ["optik", TC.konum, 4]]],
    ay: ["ay", [["Ay, Güneş ışığını", 0, 0], ["yansıtır.", 0, 0], ["Dünya çevresinde", TC.ivme, 3], ["dolandıkça evreleri", TC.ivme, 3], ["değişir.", TC.ivme, 3]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, kare.oynayanIlerleme * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
