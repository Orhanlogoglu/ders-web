// `balanceTypes` (12. sınıf Kuvvet ve Hareket, Maarif: kararlı, kararsız, farksız denge; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "kararli", duration: 7 }, { name: "kararsiz", duration: 7 }, { name: "farksiz", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { kararli: 0, kararsiz: 1, farksiz: 2 }[f], X = 180, u = i === 0 ? 70 * Math.exp(-0.35 * t) * Math.cos(2.6 * t) : i === 1 ? 6 + 112 * e(0.2, 0.8) ** 2 : 70 * e(0.15, 0.6), y = (q) => (i === 0 ? 270 - q * q / 90 : i === 1 ? 170 + q * q / 90 : 250), L = Array.from({ length: 41 }, (_, k) => { const q = -130 + 6.5 * k; return [X + q, y(q)]; }), eg = i === 2 ? 0 : (i ? 1 : -1) * 2 * u / 90, n = Math.hypot(1, eg), r = 17; kalem(ctx, L, TC.cizgi, 4); if (i === 1) kure(ctx, X, y(0) - r, r, TC.soluk, 0.05, 1.4); kure(ctx, X + u + r * eg / n, y(u) - r / n, r, TC.konum, 0.6);
  satir(ctx, e, [[["Kararlı denge", TC.konum, 0], ["Dengesi bozulunca", 0, 1], ["geri döner.", 0, 1], ["Ağırlık merkezi en", TC.soluk, 4], ["alçak yerdedir.", TC.soluk, 4]], [["Kararsız denge", TC.konum, 0], ["Küçük bir itişle", 0, 1], ["uzaklaşır, dönmez.", 0, 1], ["Ağırlık merkezi en", TC.soluk, 4], ["yüksek yerdedir.", TC.soluk, 4]], [["Farksız denge", TC.konum, 0], ["Nereye konursa", 0, 1], ["orada kalır.", 0, 1], ["Ağırlık merkezinin", TC.soluk, 4], ["yüksekliği değişmez.", TC.soluk, 4]]][i], 356, 120);
}
