// `innerForces` (12. sınıf Kuvvet ve Hareket, Maarif: iç kuvvetler ve toplam momentum; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "temas", duration: 9 }, { name: "grafik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "temas") { const z = e(0.15, 0.4), g = Math.max(0, p - 0.4) / 0.6, xa = 126 - 4 * z - 35 * g, xb = 182 + 8 * z + 70 * g; toprak(ctx, 14, 345, 230); arabacik(ctx, xa, 230, TC.hiz, "4 kg", 62); arabacik(ctx, xb, 230, TC.ivme, "2 kg", 48); if (p > 0.12 && p < 0.42) { ok(ctx, xa - 34, 160, xa - 92, 160, TC.kuvvet, 5); ok(ctx, xb + 26, 160, xb + 84, 160, TC.kuvvet, 5); m(ctx, 1, "−*F*", xa - 60, 140, TC.kuvvet, "center"); m(ctx, 1, "*F*", xb + 56, 140, TC.kuvvet, "center"); } if (p > 0.45) { vOk(ctx, xa - 32, 160, -22, TC.hiz, "1 m/s"); vOk(ctx, xb + 24, 160, 44, TC.ivme, "2 m/s"); m(ctx, 1, "−4", xa, 262, TC.hiz, "center", 20); m(ctx, 1, "+4", xb, 262, TC.ivme, "center", 20); m(ctx, 1, "toplam *p* = 0", 180, 306, TC.konum, "center", 20); } satir(ctx, e, [["Buzda iki araba", 0, 0], ["birbirini itiyor.", 0, 0], ["Kuvvetler eşit, zıt;", TC.kuvvet, 1.2], ["süre aynı: itmeler de", TC.kuvvet, 1.2], ["eşit ve zıt.", TC.kuvvet, 1.2], ["Biri −4, öteki +4 alır.", TC.konum, 4]], 366, 96); return; }
  const G = grafik(ctx, { x: 70, y: 84, w: 256, h: 230 }, { x: [0, 5], y: [-5, 5], xs: [1, 2, 3, 4], ys: [-4, 4], xAd: "*t* (s)", yAd: "*p* (kg·m/s)", renk: TC.cizgi, boyut: 15 }), T = 5 * e(0.05, 0.9), P = (z) => (z < 1 ? 0 : z < 2 ? 4 * (z - 1) : 4), L = (k) => [...[0, 1, 2].filter((z) => z < T), T].map((z) => [z, k * P(z)]); G.cizgi(L(1), TC.ivme, 4.5); G.cizgi(L(-1), TC.hiz, 4.5); G.cizgi([[0, 0], [T, 0]], TC.konum, 5); satir(ctx, e, [["Birinin kazandığını", 0, 0], ["öteki kaybeder.", 0, 0], ["Toplam çizgisi", TC.konum, 2.5], ["hep yatay kalır.", TC.konum, 2.5], ["Koşul: net dış", YESIL, 5], ["kuvvet sıfır.", YESIL, 5]], 366, 110);
}
