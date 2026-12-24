// `tuningForks` (10. sınıf Rezonans ve Deprem: iki diyapozon; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "ayni", duration: 9 }, { name: "farkli", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = f === "ayni", t = 40 * p, V = (x, g, ad, r) => { const z = 7 * g * Math.sin(t * 6); kutucuk(ctx, x - 54, 262, 108, 46, r, 0.25); kalem(ctx, [[x, 262], [x, 216]], r, 6); kalem(ctx, [[x - 22 - z, 92], [x - 22 - z * 0.4, 170], [x - 20, 200], [x, 216], [x + 20, 200], [x + 22 + z * 0.4, 170], [x + 22 + z, 92]], r, 6); m(ctx, 1, ad, x, 330, r, "center"); }, g1 = p < 0.1 ? 0 : p < 0.7 ? 1 : 1 - e(0.7, 0.74), g2 = A ? e(0.25, 0.6) : 0; if (p < 0.1) { disk(ctx, 48 + 260 * p, 104, 10, TC.ivme); kalem(ctx, [[20 + 260 * p, 60], [48 + 260 * p, 104]], TC.ivme, 4); } V(105, g1, "440 Hz", TC.konum); V(285, g2, A ? "440 Hz" : "512 Hz", TC.hiz); for (let i = 0; i < 4; i++) { const r = 34 + ((24 * i + 60 * p * 6) % 96); if (g1 > 0.1) kalem(ctx, Array.from({ length: 9 }, (_, j) => { const u = -0.5 + 0.125 * j; return [105 + r * Math.cos(u), 140 + r * Math.sin(u)]; }), alfaRenk(TC.konum, g1 * (1 - r / 150)), 2.6); } if (p > 0.72) m(ctx, 1, "susturuldu", 105, 66, TC.ivme, "center", 16); satir(ctx, e, A ? [["Soldakine vuruldu.", TC.konum, 0.8], ["Frekansları aynı:", 0, 2.4], ["sağdaki de titreşmeye", TC.hiz, 3], ["başlar.", TC.hiz, 3], ["Soldaki susturulunca", 0, 6.6], ["sağdakinin sesi", TC.hiz, 6.6], ["duyulur: rezonans.", TC.hiz, 6.6]] : [["Bu kez frekanslar", 0, 0.8], ["farklı.", 0, 0.8], ["Ses ulaşır ama", TC.hiz, 3], ["sağdaki titreşmez:", TC.hiz, 3], ["*f* ≠ *f*₀", TC.kuvvet, 5]], 376);
}
