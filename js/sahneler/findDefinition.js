// `findDefinition` (9. sınıf Fizik Bilimi: örneklerden tanıma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "kartlar", duration: 7 }, { name: "ortak", duration: 8 }, { name: "tanim", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [["ney", "Müzik", "hava", "ses"], ["kek", "Kimya", "kek", "ısı"], ["kus", "Biyoloji", "kanat", "itme"], ["kuyruklu", "Astronomi", "buz, toz", "ışık"], ["top", "Matematik", "top", "hareket"]], S = f !== "kartlar", U = f === "tanim"; L.forEach(([r, ad, md, en], i) => { const x = 66 + 113 * i, g = S ? 1 : e(0.15 * i, 0.15 * i + 0.12); saydam(ctx, g, () => { kutucuk(ctx, x - 52, 44, 104, 112, TC.cizgi, 0.06, 1.8); resim(ctx, r, x, 90, 6 * p, 0.72); }); m(ctx, g, ad, x, 142, TC.konum, "center", 16); if (S) { m(ctx, U ? 1 : e(0.08 * i, 0.08 * i + 0.1), md, x, 200, TC.hiz, "center", 17); m(ctx, U ? 1 : e(0.45 + 0.08 * i, 0.55 + 0.08 * i), en, x, 244, TC.ivme, "center", 17); } }); if (!S) { m(ctx, e(0.8, 0.95), "Beş farklı bilimden beş olay: ortak yanları ne?", 292, 220, TC.cizgi, "center"); return; } m(ctx, U ? 1 : e(0, 0.1), "madde", 292, 174, alfaRenk(TC.hiz, 0.8), "center", 14); m(ctx, U ? 1 : e(0.42, 0.52), "enerji ve etkileşim", 292, 222, alfaRenk(TC.ivme, 0.8), "center", 14); if (U) { kutucuk(ctx, 40, 274, 505, 84, TC.konum, 0.14, 2.6); m(ctx, e(0.05, 0.2), "Fizik; madde, enerji ve aralarındaki", 292, 302, TC.konum, "center"); m(ctx, e(0.05, 0.2), "etkileşimleri inceleyen bilimdir.", 292, 332, TC.konum, "center"); } else m(ctx, e(0.88, 1), "Her olayda madde var, enerji aktarılıyor.", 292, 312, TC.cizgi, "center");
}
