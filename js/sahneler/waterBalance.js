// `waterBalance` (9. sınıf Fizik Bilimine Yön Verenler: Hazini'nin terazisi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "hava", duration: 7 }, { name: "su", duration: 8 }, { name: "hesap", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const W = f !== "hava", g = f === "su" ? sinirla(p / 0.35) : 1, v = W ? 270 - 100 * g : 270, X = 190; kalem(ctx, [[X - 70, 52], [X + 70, 52]], TC.cizgi, 5); kalem(ctx, [[X, 52], [X, 70]], TC.cizgi, 3); kutucuk(ctx, X - 46, 70, 92, 44, TC.konum, 0.2, 3); m(ctx, 1, `${ond(v, 0)} g`, X, 92, TC.konum, "center"); const y = W ? 170 + 62 * g : 170; kalem(ctx, [[X, 114], [X, y]], TC.cizgi, 2.4); if (W) { kalem(ctx, [[X - 90, 170], [X - 90, 326], [X + 90, 326], [X + 90, 170]], TC.cizgi, 3); dolu(ctx, [[X - 90, 200 - 8 * g], [X + 90, 200 - 8 * g], [X + 90, 326], [X - 90, 326]], TC.hiz, 0.3); } dolu(ctx, [[X - 28, y + 6], [X - 8, y], [X + 24, y + 8], [X + 32, y + 32], [X + 8, y + 50], [X - 26, y + 42]], TC.ivme, 0.85); if (W && g >= 1) ok(ctx, X + 46, y + 50, X + 46, y + 6, TC.hiz, 4); satir(ctx, e, f === "hava" ? [["Taş havada tartılır:", 0, 0], ["270 g", TC.konum, 1.6], ["Hazini binlerce tartım", TC.hiz, 3.6], ["için çok duyarlı bir", TC.hiz, 3.6], ["terazi geliştirdi.", TC.hiz, 3.6]] : f === "su" ? [["Taş suda tartılır:", 0, 0], ["170 g", TC.konum, 3], ["Su, taşı yukarı iter.", TC.hiz, 4.4], ["Fark: 100 g", TC.ivme, 5.8]] : [["Fark, taşan suyun", TC.ivme, 0], ["kütlesidir: 100 g", TC.ivme, 0], ["Hacim: 100 cm³", TC.hiz, 2.4], ["Özkütle:", TC.konum, 4.4], ["270 / 100 = 2,7 g/cm³", TC.konum, 4.4], ["(örnek sayılar)", TC.soluk, 6]], 362);
}
