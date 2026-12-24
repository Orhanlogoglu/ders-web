// `averageSpeed` (10. sınıf Sabit Hızlı Hareket, ek bilgi; web'e özel, 2026-12-24): eşit yol (60 ve 40 → 48 km/h), eşit süre (→ 50 km/h).
import { TC, saydam, evre, kalem, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { grafik, araba, yol } from "./_yol.js";
export const fazlar = [{ name: "esitYol", duration: 9 }, { name: "esitSure", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), yolda = f === "esitYol", T1 = 2, T = yolda ? 5 : 4, t = T * sinirla(p / 0.6), ort = yolda ? 48 : 50, x = 60 * Math.min(t, T1) + 40 * Math.max(t - T1, 0), S = 60 * T1 + 40 * (T - T1), X = (m) => 60 + 470 * m / 240; arka(ctx, w, h, kare, ortam);
  yol(ctx, 88, X, yolda ? [0, 120, 240] : [0, 120, 200], { birim: "km" }); araba(ctx, X(x), 88); yazi(ctx, t < T1 ? "60 km/h" : "40 km/h", X(x), 40, { hiza: "center", renk: t < T1 ? TC.hiz : TC.ivme, ag: 700 });
  const V = grafik(ctx, { x: 62, y: 168, w: 280, h: 172 }, { x: [0, 5.2], y: [0, 70], xs: [1, 2, 3, 4, 5], ys: [40, 60], yAd: "*v* (km/h)", xAd: "*t* (h)", renk: TC.hiz }); V.alan([[0, 0], [Math.min(t, T1), 0], [Math.min(t, T1), 60], [0, 60]], TC.hiz); if (t > T1) V.alan([[T1, 0], [t, 0], [t, 40], [T1, 40]], TC.ivme); V.cizgi([[0, 60], [Math.max(Math.min(t, T1), 0.02), 60]], TC.hiz); if (t > T1) V.cizgi([[T1, 40], [t, 40]], TC.ivme);
  V.cizgi([[0, ort], [T, ort]], TC.konum, 2.8, { kesik: [9, 6], oran: e(0.72, 0.85) }); const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 372, y, { renk, ag: 700 }));
  sag(1, yolda ? "Yollar eşit: 120 km" : "Süreler eşit: 2 h", 170); sag(e(0.6, 0.7), `Yol ${S} km, süre ${T} h`, 210); sag(e(0.72, 0.85), `Ortalama ${ort} km/h`, 250, TC.konum); sag(e(0.85, 0.95), yolda ? "Yavaşken süre daha" : "Yalnız bu durumda", 290); sag(e(0.85, 0.95), yolda ? "uzun: 50 değil!" : "(60 + 40) / 2 olur", 318);
}
