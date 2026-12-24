// `forceScales` (9. sınıf Doğadaki Temel Kuvvetler: hangi ölçekte hangisi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "cekirdek", duration: 6 }, { name: "atom", duration: 6 }, { name: "gunluk", duration: 7 }, { name: "gezegen", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = ["cekirdek", "atom", "gunluk", "gezegen"].indexOf(f); saydam(ctx, e(0, 0.12), () => { if (i < 2) resim(ctx, f, 185, 180, 7 * p, 2.2); else if (i === 2) { kalem(ctx, [[50, 280], [320, 280]], TC.cizgi, 3); insan(ctx, 120, 280, { renk: TC.konum, s: 2.2 }); kutucuk(ctx, 210, 200, 90, 8, TC.ivme, 0.7); for (const x of [218, 292]) kalem(ctx, [[x, 208], [x, 280]], TC.ivme, 4); kutucuk(ctx, 230, 180, 50, 18, TC.hiz, 0.6); } else resim(ctx, "uydu", 185, 180, 7 * p, 2.4); }); satir(ctx, e, [[["Çekirdekte", TC.konum, 0], ["10⁻¹⁵ m", TC.soluk, 0], ["baskın:", 0, 1.6], ["güçlü nükleer", TC.hiz, 1.6]], [["Atom ve molekülde", TC.konum, 0], ["10⁻¹⁰ m", TC.soluk, 0], ["baskın:", 0, 1.6], ["elektromanyetik", TC.hiz, 1.6]], [["Günlük hayatta", TC.konum, 0], ["1 m", TC.soluk, 0], ["dokunma, sürtünme:", 0, 1.6], ["elektromanyetik", TC.hiz, 1.6], ["ağırlık:", 0, 3.4], ["kütle çekim", TC.hiz, 3.4]], [["Gezegen ve yıldızda", TC.konum, 0], ["10⁷ m ve ötesi", TC.soluk, 0], ["baskın:", 0, 1.6], ["kütle çekim", TC.hiz, 1.6]]][i], 366, 110); kalem(ctx, [[60, 346], [320, 346]], TC.soluk, 2); for (let j = 0; j < 4; j++) disk(ctx, 60 + 86.6 * j, 346, j === i ? 9 : 4, j === i ? TC.konum : TC.soluk);
}
