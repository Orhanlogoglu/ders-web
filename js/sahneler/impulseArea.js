// `impulseArea` (12. sınıf Kuvvet ve Hareket, Maarif: kuvvet–zaman grafiğinin alanı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "sabit", duration: 8 }, { name: "azalan", duration: 8 }, { name: "sonuc", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { sabit: 0, azalan: 1, sonuc: 2 }[f], T = i === 0 ? 2 * e(0.05, 0.9) : i === 1 ? 2 + 2 * e(0.05, 0.9) : 4, F = (z) => (z <= 2 ? 20 : 20 - 10 * (z - 2)), G = grafik(ctx, { x: 66, y: 84, w: 262, h: 176 }, { x: [0, 4.6], y: [0, 26], xs: [1, 2, 3, 4], ys: [10, 20], xAd: "*t* (s)", yAd: "*F* (N)", renk: TC.kuvvet, boyut: 15 });
  if (T > 0.05) dolu(ctx, [[G.X(0), G.Y(0)], [G.X(0), G.Y(20)], [G.X(Math.min(T, 2)), G.Y(20)], [G.X(Math.min(T, 2)), G.Y(0)]], TC.konum, 0.35); if (T > 2.05) dolu(ctx, [[G.X(2), G.Y(0)], [G.X(2), G.Y(20)], [G.X(T), G.Y(F(T))], [G.X(T), G.Y(0)]], TC.ivme, 0.35); G.cizgi([[0, 20], [Math.min(T, 2), 20], ...(T > 2 ? [[T, F(T)]] : [])], TC.kuvvet, 4.5); G.nokta(T, F(T), TC.cizgi, 6); if (i || p > 0.9) m(ctx, 1, "40", G.X(1), G.Y(9), TC.konum, "center", 22); if (i === 2 || (i && p > 0.9)) m(ctx, 1, "20", G.X(2.6), G.Y(5), TC.ivme, "center", 20);
  const v = (T <= 2 ? 20 * T : 40 + 20 * (T - 2) - 5 * (T - 2) ** 2) / 3, x = 52 + (T <= 2 ? 10 * T * T : 40 + 40 * (T - 2) + 10 * (T - 2) ** 2 * 0.8); toprak(ctx, 14, 345, 340); arabacik(ctx, x, 340, TC.hiz, "3 kg"); m(ctx, 1, `*v* = ${ond(v, 1)} m/s`, x + 40, 314, TC.hiz, "left", 17);
  satir(ctx, e, [[["0–2 s: kuvvet sabit", 0, 0], ["Alan = 20 · 2", TC.konum, 2], ["= 40 N·s", TC.konum, 3]], [["2–4 s: kuvvet azalıyor", 0, 0], ["Üçgenin alanı", TC.ivme, 2], ["= 20 · 2 / 2 = 20 N·s", TC.ivme, 3]], [["Toplam itme 60 N·s", TC.konum, 0], ["= momentum değişimi", 0, 1], ["60 = 3 · *v*", TC.hiz, 2.5], ["*v* = 20 m/s", TC.hiz, 3.5], ["(durgun başladı)", TC.soluk, 4.5]]][i], 356, 110);
}
