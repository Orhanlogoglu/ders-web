// `careerChain` (9. sınıf Kariyer Keşfi: kurumdan mesleğe; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "tenmak", duration: 7 }, { name: "mta", duration: 7 }, { name: "aselsan", duration: 7 }, { name: "tua", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = { tenmak: ["TENMAK", "nükleer teknoloji, enerji", "nükleer fizik", "nükleer enerji mühendisi", "cekirdek"], mta: ["MTA", "maden, jeotermal arama", "elektromanyetizma, mekanik", "jeofizik mühendisi", "sismik"], aselsan: ["ASELSAN", "radar, haberleşme", "elektromanyetizma", "elektrik-elektronik müh.", "anten"], tua: ["TUA, ESA, NASA", "uydu, uzay araştırması", "mekanik, termodinamik", "uzay mühendisi", "roket"] }[f], R = [TC.konum, TC.hiz, TC.ivme, TC.kuvvet], ad = ["kurum", "çalışma alanı", "alt dal", "meslek"]; for (let i = 0; i < 4; i++) { const y = 56 + 78 * i, g = e(0.17 * i, 0.17 * i + 0.13); saydam(ctx, g, () => { kutucuk(ctx, 40, y, 300, 50, R[i], 0.18, 2.6); if (i) ok(ctx, 190, y - 26, 190, y - 3, TC.cizgi, 3); }); m(ctx, g, L[i], 190, y + 26, R[i], "center", 19); m(ctx, g, ad[i], 352, y + 26, TC.soluk, "left", 14); } resim(ctx, L[4], 500, 190, 7 * p, f === "mta" ? 0.95 : 1.15);
}
