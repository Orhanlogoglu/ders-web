// `vectorParts` (9. sınıf Skaler ve Vektörel Nicelikler: vektörün öğeleri; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "uclar", duration: 7 }, { name: "dogrultu", duration: 7 }, { name: "buyukluk", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = { x: 84, y: 216, b: 40 }; kafes(ctx, K, -1, 6, -2, 3); if (f === "dogrultu") { kalem(ctx, [[36, 216], [336, 216]], TC.ivme, 2.4, { kesik: [9, 7] }); m(ctx, e(0.1, 0.2), "doğrultu", 292, 240, TC.ivme, "center", 16); } vek(ctx, K, [0, 0], [4, 0], TC.konum, "", { q: f === "uclar" ? e(0, 0.3) : 1, kal: 6 }); disk(ctx, 84, 216, 7, TC.kuvvet); if (f === "uclar") { m(ctx, e(0.3, 0.4), "başlangıç noktası", 72, 248, TC.kuvvet, "left", 16); m(ctx, e(0.45, 0.55), "uç", 250, 190, TC.hiz, "center", 16); } if (f === "buyukluk") for (let i = 0; i < 4; i++) m(ctx, e(0.12 * i, 0.12 * i + 0.1), "5 N", 104 + 40 * i, 194, TC.hiz, "center", 15); satir(ctx, e, { uclar: [["Vektör bir oktur.", 0, 0], ["Başladığı yer:", TC.kuvvet, 2], ["başlangıç noktası", TC.kuvvet, 2], ["Ucu yönü gösterir:", TC.hiz, 4], ["burada sağa.", TC.hiz, 4]], dogrultu: [["Okun üzerinde", TC.ivme, 0], ["bulunduğu doğru:", TC.ivme, 0], ["doğrultu", TC.ivme, 0], ["Bir doğrultuda iki", 0, 3.4], ["yön vardır:", 0, 3.4], ["sağa ve sola.", 0, 3.4]], buyukluk: [["Okun boyu:", TC.konum, 0], ["büyüklük", TC.konum, 0], ["1 kare = 5 N", TC.hiz, 2], ["4 kare = 20 N", TC.hiz, 4], ["*F* = 20 N, sağa", TC.konum, 5.4]] }[f], 372, 110);
}
