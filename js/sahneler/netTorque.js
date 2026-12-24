// `netTorque` (12. sınıf Kuvvet ve Hareket, Maarif: birden çok kuvvetin toplam torku; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "tek", duration: 10 }, { name: "toplam", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [186, 205], a = f === "toplam" ? -0.9 * e(0.45, 1) ** 2 : 0, P = cubuk(ctx, ...C, 156, a, TC.cizgi, 7), L = [[-100, 1, 10, "+20", "2 m"], [150, 1, 5, "−15", "3 m"], [50, -1, 10, "+10", "1 m"]]; destek(ctx, C[0], C[1] + 8); disk(ctx, ...C, 7, TC.konum);
  L.forEach(([q, y, F, , u], i) => { const g = f === "tek" ? e(0.05 + 0.27 * i, 0.15 + 0.27 * i) : 1, A = P(q), B = [A[0] - y * 7 * F * Math.sin(a), A[1] + y * 7 * F * Math.cos(a)]; if (g > 0.05) saydam(ctx, g, () => { ok(ctx, ...A, ...B, y > 0 ? TC.kuvvet : TC.hiz, 4.5); yazi(ctx, `${F} N`, B[0], B[1] + y * 18, { hiza: "center", boyut: 17, renk: y > 0 ? TC.kuvvet : TC.hiz, ag: 700 }); if (!a) yazi(ctx, u, q > 60 ? 292 : q > 0 ? 252 : (C[0] + A[0]) / 2, y > 0 ? 180 : 226, { hiza: "center", boyut: 15, renk: TC.konum }); }); });
  satir(ctx, e, f === "tek" ? [["10 · 2 = +20 N·m", TC.kuvvet, 0], ["5 · 3 = −15 N·m", TC.kuvvet, 2.1], ["10 · 1 = +10 N·m", TC.hiz, 4.2], ["(+: saat yönü tersi)", TC.soluk, 5]] : [["Στ = 20 − 15 + 10", 0, 0], ["= +15 N·m", TC.ivme, 1], ["Çubuk saat yönünün", 0, 3], ["tersine döner.", 0, 3]], 372, 110); if (f === "toplam") kivrik(ctx, ...C, 50, -0.6, -2.4, TC.ivme);
}
