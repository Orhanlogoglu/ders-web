// `longBodies` (10. sınıf Sabit Hızlı Hareket; web'e özel, 2026-12-24): tren tünelden geçiyor; iki tren zıt / aynı yönde.
import { TC, saydam, evre, kalem, sinirla, olcuYatay } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { ortamAlani } from "./_kirilma.js";
import { tren, ond, bayrak } from "./_yol.js";
export const fazlar = [{ name: "tunel", duration: 9 }, { name: "zit", duration: 8 }, { name: "ayni", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), q = sinirla((p - 0.05) / 0.65); arka(ctx, w, h, kare, ortam); const ray = (y) => { kalem(ctx, [[14, y], [571, y]], TC.cizgi, 2.2); for (let x = 24; x < 571; x += 18) kalem(ctx, [[x, y + 2], [x - 4, y + 8]], TC.soluk, 1.3); };
  const orta = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 292, y, { hiza: "center", renk, ag: 700 }));
  if (f === "tunel") {
    const K = 0.66, X = (m) => 152 + K * m, y = 170, on = 600 * q; ray(y); tren(ctx, X(on), y, 200 * K, { renk: TC.konum }); ortamAlani(ctx, X(0), y - 48, 400 * K, 48, TC.cizgi, 0.18); kalem(ctx, [[X(0), y], [X(0), y - 48], [X(400), y - 48], [X(400), y]], TC.cizgi, 3); yazi(ctx, "tünel 400 m", X(200), y - 64, { hiza: "center", ag: 700 });
    olcuYatay(ctx, 210, X(0), X(Math.max(on, 8)), TC.konum); orta(1, `Ön ucun yolu: ${ond(on)} m`, 238, TC.konum); orta(1, `Süre: ${ond(20 * q)} s`, 268, TC.hiz); orta(1, "Tren 200 m, 30 m/s", 50); orta(e(0.72, 0.85), "Son vagon çıkınca: 400 + 200 = 600 m", 316); orta(e(0.82, 0.95), "*t* = 600 / 30 = 20 s", 348, TC.ivme); return;
  }
  const z = f === "zit", K = z ? 0.5 : 0.42, L1 = 200, L2 = 300, T = z ? 10 : 50, t = T * q, o = z ? 292 : 150, y1 = 128, y2 = 204; ray(y1); ray(y2);
  // Zıt: ön uçlar aynı hizada başlar. Aynı: sarı trenin ön ucu, mavinin arka ucunda; görünüm mavi trenle birlikte kayar.
  if (z) { tren(ctx, o + K * 30 * t, y1, L1 * K, { renk: TC.konum }); tren(ctx, o - K * 20 * t, y2, L2 * K, { renk: TC.hiz, yon: -1 }); } else { tren(ctx, o + 40 + K * 10 * t, y1, L1 * K, { renk: TC.konum }); tren(ctx, o + 40 + K * L2, y2, L2 * K, { renk: TC.hiz }); yazi(ctx, "(mavi trenle birlikte giderken)", 292, 236, { hiza: "center", renk: TC.soluk }); }
  yazi(ctx, "200 m, 30 m/s", 24, 74, { renk: TC.konum, ag: 700 }); yazi(ctx, "300 m, 20 m/s", 561, 74, { hiza: "right", renk: TC.hiz, ag: 700 }); orta(1, z ? "Zıt yönde" : "Aynı yönde", 34); orta(1, `Süre: ${ond(t)} s`, 268, TC.konum); orta(e(0.72, 0.85), "Geçiş yolu: 200 + 300 = 500 m", 306); orta(e(0.82, 0.95), z ? "*t* = 500 / (30 + 20) = 10 s" : "*t* = 500 / (30 − 20) = 50 s", 342, TC.ivme);
}
