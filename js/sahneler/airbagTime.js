// `airbagTime` (12. sınıf Kuvvet ve Hareket, Maarif: aynı itme, uzun süre, küçük kuvvet; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "sert", duration: 7 }, { name: "yastik", duration: 8 }, { name: "grafik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "grafik") { const G = grafik(ctx, { x: 74, y: 84, w: 250, h: 220 }, { x: [0, 0.36], y: [0, 3400], xs: [0.1, 0.2, 0.3], ys: [300, 3000], xAd: "*t* (s)", yAd: "*F* (N)", renk: TC.kuvvet, boyut: 15 }), q = e(0.05, 0.3), z = e(0.35, 0.75); if (q > 0.02) { dolu(ctx, [[G.X(0.03), G.Y(0)], [G.X(0.03), G.Y(3000 * q)], [G.X(0.05), G.Y(3000 * q)], [G.X(0.05), G.Y(0)]], TC.kuvvet, 0.6); G.cizgi([[0.03, 0], [0.03, 3000 * q], [0.05, 3000 * q], [0.05, 0]], TC.kuvvet, 3); } if (z > 0.02) { dolu(ctx, [[G.X(0.08), G.Y(0)], [G.X(0.08), G.Y(300)], [G.X(0.08 + 0.2 * z), G.Y(300)], [G.X(0.08 + 0.2 * z), G.Y(0)]], YESIL, 0.6); G.cizgi([[0.08, 0], [0.08, 300], [0.08 + 0.2 * z, 300], [0.08 + 0.2 * z, 0]], YESIL, 3); } satir(ctx, e, [["Alanlar eşit:", 0, 0], ["itme ikisinde 60 N·s", TC.konum, 1], ["Süre 10 kat uzarsa", YESIL, 3], ["kuvvet 10 kat azalır.", YESIL, 3], ["(ortalama kuvvetler)", TC.soluk, 5]], 356, 120); return; }
  const y = f === "yastik", k = y ? e(0.15, 0.75) : e(0.15, 0.3), x = 70 + (y ? 160 : 156) * k, Y = 180; kutucuk(ctx, 288, 110, 26, 190, TC.cizgi, 0.3, 3); if (y) { const w = Math.min(98, 288 - (70 + 148 * k + 18)), g = e(0, 0.1); if (g > 0.05) { const L = elips(288 - w / 2, Y, w / 2, 62); dolu(ctx, L, YESIL, 0.3); kalem(ctx, L, YESIL, 3); } } top(ctx, y ? 70 + 148 * k : x + 36, Y, 24, TC.konum, "5 kg"); if (k < 0.5) vOk(ctx, (y ? 70 + 148 * k : x + 36) - 20, Y - 40, 60, TC.hiz, "12 m/s"); m(ctx, 1, y ? "durma süresi 0,2 s" : "durma süresi 0,02 s", 170, 330, y ? YESIL : TC.kuvvet, "center", 20);
  satir(ctx, e, y ? [["Hava yastığı durmayı", YESIL, 0], ["uzatır.", YESIL, 0], ["*F* = 60 / 0,2", 0, 3], ["= 300 N", YESIL, 4]] : [["Durdurmak için gereken", 0, 0], ["itme: 5 · 12 = 60 N·s", TC.konum, 1], ["Sert yüzeyde:", 0, 3], ["*F* = 60 / 0,02", 0, 3], ["= 3000 N", TC.kuvvet, 4]], 340, 110);
}
