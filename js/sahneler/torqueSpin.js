// `torqueSpin` (12. sınıf Çembersel Hareket: tork ve açısal momentum–zaman grafiği; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "hizlan", duration: 8 }, { name: "sabit", duration: 7 }, { name: "fren", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { hizlan: 0, sabit: 1, fren: 2 }[f], z = 4 * i + 4 * e(0.05, 0.9), L = z < 4 ? 2 * z : z < 8 ? 8 : 24 - 2 * z, a = 0.35 * (z < 4 ? z * z : z < 8 ? 16 + 8 * (z - 4) : 48 + 8 * (z - 8) - (z - 8) ** 2), C = [96, 190], r = 62; teker(ctx, ...C, r, a); kutucuk(ctx, C[0] - 5, C[1] + r + 4, 10, 60, TC.soluk, 0.2, 2);
  if (i !== 1) { const c = i ? TC.kuvvet : YESIL; if (i) ok(ctx, C[0] + 66, C[1] - r - 6, C[0] - 6, C[1] - r - 6, c, 5); else ok(ctx, C[0] - 40, C[1] - r - 6, C[0] + 36, C[1] - r - 6, c, 5); m(ctx, 1, "*F*", C[0], C[1] - r - 26, c, "center", 20); } if (L > 0.4) kivrik(ctx, ...C, r + 16, 0.5, 0.5 + 0.17 * L, TC.hiz);
  const G = grafik(ctx, { x: 222, y: 90, w: 176, h: 200 }, { x: [0, 12.6], y: [0, 9], xs: [4, 8, 12], ys: [4, 8], yAd: "*L* (kg·m²/s)", renk: TC.konum, boyut: 15 }); G.cizgi([[0, 0], ...(z > 4 ? [[4, 8]] : []), ...(z > 8 ? [[8, 8]] : []), [z, L]], TC.konum, 4.5); G.nokta(z, L, TC.cizgi, 6);
  satir(ctx, e, [[["Motor torku:", 0, 0], ["*τ* = Δ*L* / Δ*t*", YESIL, 1.5], ["= 8 / 4", 0, 2.5], ["= 2 N·m", YESIL, 3], ["Eğim torku verir.", TC.konum, 5]], [["Net tork sıfır:", 0, 0], ["*L* değişmez.", TC.konum, 2], ["Tabla sabit *ω*", TC.hiz, 4], ["ile döner.", TC.hiz, 4]], [["Fren torku ters", TC.kuvvet, 0], ["yönde: −2 N·m", TC.kuvvet, 0], ["*L* azalır, 4 s'de", TC.konum, 3], ["sıfır olur.", TC.konum, 3]]][i], 418, 120);
}
