// `momentumSlope` (12. sınıf Kuvvet ve Hareket, Maarif: momentum–zaman grafiğinin eğimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "art", duration: 7 }, { name: "sabit", duration: 6 }, { name: "fren", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { art: 0, sabit: 1, fren: 2 }[f], T = 2 * i + [2, 2, 1][i] * e(0.05, 0.92), K = [[0, 0], [2, 20], [4, 20], [5, 0]], q = (z) => (z < 2 ? 10 * z : z < 4 ? 20 : 20 - 20 * (z - 4)), G = grafik(ctx, { x: 66, y: 84, w: 262, h: 170 }, { x: [0, 5.6], y: [0, 24], xs: [1, 2, 3, 4, 5], ys: [10, 20], xAd: "*t* (s)", yAd: "*p* (kg·m/s)", renk: TC.hiz, boyut: 15 }); G.cizgi([...K.filter(([z]) => z < T), [T, q(T)]], TC.hiz, 4.5); G.nokta(T, q(T), TC.cizgi, 6);
  const yolu = T < 2 ? 5 * T * T : T < 4 ? 20 + 20 * (T - 2) : 60 + 20 * (T - 4) - 10 * (T - 4) ** 2, x = 60 + 3 * yolu; toprak(ctx, 14, 345, 340); arabacik(ctx, x, 340, TC.konum); if (p < 0.95 && i !== 1) { const d = i ? -1 : 1; ok(ctx, x + d * -78 * (i ? -1 : 1) * (i ? -1 : 1), 316, x - d * 31, 316, TC.kuvvet, 5); }
  satir(ctx, e, [[["Eğim = 20 / 2", 0, 0], ["= 10 N", TC.kuvvet, 1], ["Net kuvvet sabit.", 0, 3]], [["Eğim sıfır:", 0, 0], ["net kuvvet yok,", TC.kuvvet, 1], ["momentum değişmez.", TC.hiz, 2.5]], [["Eğim = −20 / 1", 0, 0], ["= −20 N", TC.kuvvet, 1], ["Kuvvet harekete ters.", 0, 3], ["Eğim net kuvvettir.", TC.konum, 5]]][i], 366, 120);
}
