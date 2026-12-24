// `quakeDistance` (10. sınıf Rezonans ve Deprem: P ve S dalgalarıyla uzaklık; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "yaris", duration: 9 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", t = H ? 30 : 30 * sinirla(p / 0.8), K = 3.6, X = (d) => 70 + K * d; disk(ctx, 70, 160, 10, TC.kuvvet); m(ctx, 1, "deprem", 70, 60, TC.kuvvet, "center"); kutucuk(ctx, X(120) - 4, 90, 34, 140, TC.soluk, 0.35); m(ctx, 1, "istasyon", X(120) + 12, 60, TC.cizgi, "center"); [["P: 6 km/s", 6, TC.konum, 128], ["S: 4 km/s", 4, TC.hiz, 192]].forEach(([ad, v, r, y]) => { const x = Math.min(v * t, 120); kalem(ctx, [[84, y], [X(120), y]], alfaRenk(r, 0.3), 1.6); kalem(ctx, egri((u) => y - 9 * Math.sin((u - X(x)) / 5), 84, Math.max(X(x), 85), 200), r, 2.8); m(ctx, 1, ad, 90, y - 26, r); if (x >= 120) m(ctx, 1, `${120 / v} s`, X(120) - 14, y - 26, r, "right"); }); if (!H) { m(ctx, 1, `*t* = ${ond(t, 0)} s`, 292, 274, TC.cizgi, "center", 22); m(ctx, e(0.82, 0.92), "S dalgası P'den 10 s sonra geldi", 292, 322, TC.hiz, "center"); return; } olcuYatay(ctx, 246, 70, X(120), TC.kuvvet); ["*x* / 4 − *x* / 6 = 10 s", "*x* / 12 = 10  ⇒  *x* = 120 km", "Üç istasyonun uzaklığı, merkez üssünü verir"].forEach((s, i) => m(ctx, e(0.06 + 0.26 * i, 0.18 + 0.26 * i), s, 292, 280 + 32 * i, [TC.cizgi, TC.kuvvet, TC.konum][i], "center"));
}
