// `windMaker` (9. sınıf Açık Hava Basıncı: rüzgâr; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "fark", duration: 8 }, { name: "deniz", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "fark") { [[84, 60, "Y", "yüksek", TC.kuvvet], [286, 16, "A", "alçak", TC.hiz]].forEach(([x, n, t, ad, c]) => { kutucuk(ctx, x - 58, 130, 116, 130, c, 0.12); tanecik(ctx, x - 50, 138, 100, 114, n, 5 * p, alfaRenk(c, 0.8)); m(ctx, 1, t, x, 106, c, "center", 26); m(ctx, 1, `${ad} basınç`, x, 282, c, "center", 16); }); const g = e(0.3, 0.5); for (const y of [165, 195, 225]) ok(ctx, 146, y, 146 + 78 * g, y, TC.konum, 5); m(ctx, g, "rüzgâr", 185, 324, TC.konum, "center"); } else { const Y = 290; dolu(ctx, [[24, Y], [180, Y], [180, 330], [24, 330]], TC.ivme, 0.5); dolu(ctx, [[180, Y], [350, Y], [350, 330], [180, 330]], SU, 0.45); m(ctx, 1, "kara (sıcak)", 100, 311, TC.cizgi, "center", 16); m(ctx, 1, "deniz (serin)", 266, 311, TC.cizgi, "center", 16); cember(ctx, 185, 82, 18, TC.konum, 4); const N = 14; for (let i = 0; i < N; i++) { const u = ((i / N + p * 1.6) % 1) * 4, s = u % 1, q = u < 1 ? [270 - 170 * s, 262] : u < 2 ? [100, 262 - 116 * s] : u < 3 ? [100 + 170 * s, 146] : [270, 146 + 116 * s]; disk(ctx, ...q, 5, u < 1 ? TC.konum : u < 2 ? TC.kuvvet : TC.hiz); } ok(ctx, 224, 240, 146, 240, TC.konum, 5); } satir(ctx, e, f === "fark" ? [["Hava yüksek", 0, 0], ["basınçtan alçak", 0, 0], ["basınca akar.", 0, 0], ["Bu akışın adı", TC.konum, 3.4], ["rüzgârdır.", TC.konum, 3.4]] : [["Gündüz kara çabuk", 0, 0], ["ısınır. Isınan hava", TC.kuvvet, 1.6], ["yükselir: alçak", TC.kuvvet, 1.6], ["basınç.", TC.kuvvet, 1.6], ["Denizden karaya", TC.konum, 4.4], ["meltem eser.", TC.konum, 4.4]], 370, 110);
}
