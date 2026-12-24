// `leakPath` (10. sınıf Topraklamanın Önemi: topraklanmamış cihazda kaçak; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "saglam", duration: 6 }, { name: "kacak", duration: 7 }, { name: "dokun", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = f !== "saglam", D = f === "dokun", k = f === "kacak" ? e(0.1, 0.25) : K ? 1 : 0, c = k > 0.5 ? TC.kuvvet : TC.cizgi; toprak(ctx, 20, 350, 320); kutucuk(ctx, 90, 306, 14, 12, TC.soluk, 0.5); kutucuk(ctx, 158, 306, 14, 12, TC.soluk, 0.5); if (k > 0) saydam(ctx, k * (0.35 + 0.15 * Math.sin(20 * p)), () => kutucuk(ctx, 76, 180, 110, 130, TC.kuvvet, 0.25, 8)); makine(ctx, 84, 188, 94, 118, c);
  hat(ctx, [30, 90], [30, 200], [], DR.volt); hat(ctx, [30, 200], [84, 200], [], DR.volt); hat(ctx, [84, 200], [130, 200], [], DR.volt); yazi(ctx, "faz 220 V", 30, 70, { renk: DR.volt, ag: 700 }); if (k > 0) { saydam(ctx, k, () => { kalem(ctx, [[108, 200], [108, 188]], TC.kuvvet, 4); yildirim(ctx, 108, 168, 0.9); }); m(ctx, k, "kaçak", 124, 160, TC.kuvvet); }
  if (D) { insan(ctx, 276, 318, { s: 2.1, yon: -1, el: [180, 226], renk: TC.kuvvet }); yukler(ctx, [[30, 95], [30, 200], [108, 200], [108, 188], [178, 188], [180, 226], [230, 222], [276, 220], [276, 268], [290, 292], [303, 318]], 2.2 * p, 26, TC.ivme, 4); }
  satir(ctx, e, D ? [["Kaçak 99 Ω ve insan", DR.direnc, 0], ["1100 Ω seri:", DR.direnc, 0], ["99 + 1100 = 1199 Ω", DR.direnc, 1], ["220 / 1199 ≈ 0,18 A", DR.akim, 2], ["= 180 mA", DR.akim, 2], ["Ölümcül olabilir!", TC.kuvvet, 4]] : K ? [["Kablonun yalıtkanı", 0, 0], ["aşındı, gövdeye değdi.", TC.kuvvet, 0], ["Gövde: 220 V", DR.volt, 2], ["Akacak yol yok:", 0, 3], ["sigorta atmaz,", 0, 3], ["tehlike görünmez!", TC.kuvvet, 4]] : [["Sağlam cihaz:", 0, 0], ["kablolar yalıtkanla", 0, 1], ["kaplı.", 0, 1], ["Gövde: 0 V", TC.konum, 2], ["Dokunmak güvenli.", TC.konum, 3]]);
}
