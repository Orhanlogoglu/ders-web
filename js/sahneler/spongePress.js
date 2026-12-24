// `spongePress` (9. sınıf Basınç: sünger deneyi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "kuvvet", duration: 8 }, { name: "alan", duration: 8 }, { name: "oran", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const s = 26, L = f === "kuvvet" ? [["5 N", 50, 4], ["10 N", 50, 8], ["15 N", 50, 12]] : f === "alan" ? [["10 N", 100, 4], ["10 N", 50, 8], ["10 N", 25, 16]] : [["5 N", 50, 4], ["10 N", 100, 4]]; L.forEach(([F, a, c], i) => { const x = f === "oran" ? 110 + 170 * i : 76 + 110 * i, q = e(0.1 + 0.18 * i, 0.3 + 0.18 * i), d = 3 * c * q, g = 0.44 * a + 12; dolu(ctx, [[x - 48, 240], [x - g, 240], [x - g, 240 + d], [x + g, 240 + d], [x + g, 240], [x + 48, 240], [x + 48, 310], [x - 48, 310]].filter(([u]) => Math.abs(u - x) <= 48.01 || true), YAG, 0.35); kalem(ctx, [[x - 48, 310], [x - 48, 240], [x - g, 240], [x - g, 240 + d], [x + g, 240 + d], [x + g, 240], [x + 48, 240], [x + 48, 310], [x - 48, 310]], YAG, 2.4); kutucuk(ctx, x - g, 196 + d, 2 * g, 44, TC.hiz, 0.4, 2.6); const n = parseInt(F); ok(ctx, x, 190 + d - 20 - 3 * n, x, 192 + d, TC.kuvvet, 5); m(ctx, 1, F, x, 150 - 3 * n + d, TC.kuvvet, "center", 17); m(ctx, 1, `${a} cm²`, x, 219 + d, TC.cizgi, "center", 14); m(ctx, q, `${c} mm`, x, 332, YAG, "center"); }); satir(ctx, e, { kuvvet: [["Alan sabit.", 0, 0], ["Kuvvet 2 katına", TC.kuvvet, 2], ["çıkınca çökme de", 0, 2], ["2 katına çıkar.", 0, 2]], alan: [["Kuvvet sabit.", 0, 0], ["Alan yarıya inince", TC.hiz, 2], ["çökme 2 katına", 0, 2], ["çıkar.", 0, 2]], oran: [["Kuvvet / alan aynı", TC.konum, 0], ["ise çökme aynı.", TC.konum, 0], ["Bu orana basınç", 0, 3], ["denir.", 0, 3]] }[f], 400, 110);
}
