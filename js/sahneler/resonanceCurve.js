// `resonanceCurve` (10. sınıf Rezonans ve Deprem: zorlayan etkinin frekansı ve genlik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "tara", duration: 10 }, { name: "sonuc", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const R = (x) => { const r = x / 4; return 12 / 6.25 / Math.sqrt((1 - r * r) ** 2 + (0.16 * r) ** 2); }, S = f === "sonuc", fq = S ? 4 : 0.5 + 6.5 * p, G = grafik(ctx, { x: 200, y: 76, w: 340, h: 180 }, { x: [0, 7.4], y: [0, 13.5], xs: [1, 2, 3, 4, 5, 6, 7], ys: [4, 8, 12], yAd: "genlik (cm)", xAd: "*f* (Hz)", renk: TC.konum }); kalem(ctx, Array.from({ length: 161 }, (_, i) => { const x = 0.2 + (S ? 6.8 : fq - 0.2) * i / 160; return [G.X(x), G.Y(R(x))]; }), TC.konum, 3.4); G.nokta(fq, R(fq), TC.kuvvet, 7); const y = 170 + 3.6 * R(fq) * Math.sin(PI2 * (S ? 8 * p : 0.5 * p * 10 + 3.25 * p * p * 10)); tavan(ctx, 60, 140, 56); yay(ctx, 100, 56, y, {}); kutle(ctx, 100, y, 15); if (S) { kalem(ctx, [[G.X(4), G.Y(0)], [G.X(4), G.Y(12)]], alfaRenk(TC.kuvvet, 0.7), 1.8, { kesik: [6, 6] }); m(ctx, e(0.05, 0.2), "Tepe 4 Hz'te: cismin doğal frekansı *f*₀ = 4 Hz", 292, 304, TC.konum, "center"); m(ctx, e(0.4, 0.55), "*f* = *f*₀ olunca genlik en büyük: rezonans", 292, 338, TC.kuvvet, "center"); } else { m(ctx, 1, `zorlayan etki: *f* = ${ond(fq, 1)} Hz`, 292, 304, TC.kuvvet, "center"); m(ctx, e(0.1, 0.2), "Frekans yavaşça artırılıyor, genlik ölçülüyor", 292, 338, TC.cizgi, "center"); }
}
