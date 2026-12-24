// `momentumIdea` (12. sınıf Kuvvet ve Hareket, Maarif: momentumun kütle ve hızla ilişkisi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "kutle", duration: 8 }, { name: "hiz", duration: 8 }, { name: "yon", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { kutle: 0, hiz: 1, yon: 2 }[f], L = [[[2, 3, TC.konum], [6, 3, TC.ivme]], [[2, 3, TC.konum], [2, 9, TC.hiz]], [[2, 3, TC.konum], [2, -3, TC.kuvvet]]][i];
  L.forEach(([k, v, c], j) => { const y = 150 + 118 * j, x = v > 0 ? 50 + 15 * v * e(0.1, 0.95) : 300 + 15 * v * e(0.1, 0.95); toprak(ctx, 14, 345, y); arabacik(ctx, x, y, c, `${k} kg`, 48 + 5 * k); vOk(ctx, x + Math.sign(v) * (28 + 2 * k), y - 52, 11 * v, TC.hiz, `${ond(Math.abs(v))} m/s`); m(ctx, e(0.3, 0.45), `*p* = ${ond(k * v)} kg·m/s`, 262, y + 28, c, "center", 19); });
  satir(ctx, e, [[["Hızları aynı", 0, 0], ["Kütlesi 3 kat olanın", TC.ivme, 3], ["momentumu 3 kat.", TC.ivme, 3], ["Durdurması daha zor.", TC.soluk, 5]], [["Kütleleri aynı", 0, 0], ["Hızı 3 kat olanın", TC.hiz, 3], ["momentumu 3 kat.", TC.hiz, 3]], [["Momentum vektördür:", 0, 0], ["yönü hızın yönüdür.", TC.konum, 1], ["Sağa + seçilirse", 0, 3], ["sola giden − olur.", TC.kuvvet, 3]]][i], 366, 120);
}
