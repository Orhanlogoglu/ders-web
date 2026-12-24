// `tsunamiShoaling` (10. sınıf Dalgaların Yayılma Süratini Etkileyen Etmenler: tsunami kıyıya yaklaşırken; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "acik", duration: 8 }, { name: "kiyi", duration: 9 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = f === "acik", H = f === "hesap", Y = 130, D = (x) => (x < 250 ? 128 : x < 520 ? 128 - 118 * (x - 250) / 270 : 10), xc = A ? 60 + 170 * p : H ? 500 : 230 + 272 * p, d = D(xc) / 128, g = 58 * Math.sqrt(d) + 8, a = 9 / Math.pow(Math.max(d, 0.05), 0.6), W = (x) => Y - a * Math.exp(-(((x - xc) / g) ** 2)); const U = egri(W, 20, 548, 220), Z = [20, 100, 180, 250, 520, 548].map((x) => [x, Y + D(x)]); dolu(ctx, [...U, ...Z.slice().reverse()], TC.hiz, 0.22); kalem(ctx, U, TC.hiz, 3.6); kalem(ctx, [...Z, [566, Y - 22]], TC.ivme, 3.4); if (A || H) { m(ctx, 1, "4000 m", 130, 204, TC.cizgi, "center"); } if (!A) m(ctx, 1, "10 m", 505, Y + 42, TC.cizgi, "center", 16); ok(ctx, xc, 60, xc + 20 + 76 * Math.sqrt(d), 60, TC.konum, 3.6); const S = A ? ["Açık okyanus: derin suda çok hızlı", "200 m/s = 720 km/h, uçak gibi", "Dalga alçak ve yayvan: gemiler fark etmez"] : H ? ["Sığ su bağıntısı:  *v* = √(*g*·*h*)", "*h* = 4000 m:  √(10 · 4000) = 200 m/s", "*h* = 10 m:  √(10 · 10) = 10 m/s = 36 km/h"] : ["Derinlik azalır, dalga yavaşlar", "Arkadan gelen su yetişir, dalga boyu kısalır", "Dalga yükselir: deniz çekilirse hemen yükseğe çık!"]; S.forEach((s, i) => m(ctx, e(0.08 + 0.27 * i, 0.2 + 0.27 * i), s, 292, 288 + 32 * i, [TC.cizgi, TC.konum, A ? TC.hiz : H ? TC.konum : TC.kuvvet][i], "center"));
}
