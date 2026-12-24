// `closedVectors` (9. sınıf Vektörler: kapalı çokgen; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "kapan", duration: 9 }, { name: "denge", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [[4, 1], [-1, 3], [-3, -4]], R1 = [TC.hiz, TC.ivme, TC.kuvvet], ad = ["K", "L", "M"]; if (f === "kapan") { const K = { x: 100, y: 312, b: 42 }; kafes(ctx, K, -1, 5, -1, 5); let s = [0, 0]; L.forEach((v, i) => { vek(ctx, K, s, v, R1[i], ad[i], { q: e(0.22 * i, 0.22 * i + 0.18), yan: -1 }); s = [s[0] + v[0], s[1] + v[1]]; }); } else { const K = { x: 175, y: 210, b: 34 }; L.forEach((v, i) => vek(ctx, K, [0, 0], v, R1[i], ad[i])); cember(ctx, 175, 210, 12, TC.konum, 4); } satir(ctx, e, f === "kapan" ? [["Üç vektörü uç uca", 0, 0], ["ekle.", 0, 0], ["Son uç başlangıca", TC.konum, 5], ["döndü: bileşke sıfır", TC.konum, 5]] : [["Aynı üç kuvvet bir", 0, 0], ["halkayı çekerse halka", 0, 0], ["yerinden oynamaz.", TC.konum, 2.4], ["Denge budur.", TC.konum, 2.4]], 366, 120);
}
