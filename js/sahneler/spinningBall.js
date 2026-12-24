// `spinningBall` (9. sınıf Bernoulli İlkesi: falsolu top; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { SU, YAG, TUZ, kap, dinamo, tanecik, akis, bas } from "./_sivi.js";
export const fazlar = [{ name: "duz", duration: 7 }, { name: "falso", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "falso", C = [185, 200], R = 44, w0 = D ? 9 * p : 0; for (const s of [-1, 1]) for (const d of [0, 1, 2]) { const k = D ? (s < 0 ? 0.7 : 1.25) : 1; akis(ctx, (x) => C[1] + s * (10 + 22 * d * k + (R * k * (1 - 0.15 * d)) * Math.exp(-(((x - C[0]) / 62) ** 2))) + (D && x > C[0] ? 0.0011 * (x - C[0]) ** 2 : 0), 24, 350, 6 * p, { hiz: D ? (s < 0 ? 150 : 60) : 100, renk: D && s > 0 ? TC.konum : SU }); } disk(ctx, ...C, R - 6, TC.ivme); kalem(ctx, [[C[0] - 34 * Math.cos(w0), C[1] - 34 * Math.sin(w0)], [C[0] + 34 * Math.cos(w0), C[1] + 34 * Math.sin(w0)]], TC.cizgi, 3); if (D) { const L = Array.from({ length: 13 }, (_, i) => { const a = -2.5 + 1.7 * i / 12; return [C[0] + 24 * Math.cos(a), C[1] + 24 * Math.sin(a)]; }); kalem(ctx, L, TC.konum, 3); ok(ctx, ...L[11], ...L[12], TC.konum, 3); ok(ctx, C[0], C[1] - R - 48, C[0], C[1] - R - 48 - 44 * e(0.3, 0.55), TC.kuvvet, 8); } satir(ctx, e, D ? [["Dönen top havayı", 0, 0], ["sürükler: üstte hava", SU, 0], ["hızlı, basınç küçük.", SU, 0], ["Altta yavaş, basınç", TC.konum, 3], ["büyük.", TC.konum, 3], ["Top üste doğru kıvrılır.", TC.kuvvet, 5]] : [["Dönmeyen topun iki", 0, 0], ["yanında hava aynı", 0, 0], ["süratle akar.", 0, 0], ["Basınçlar eşit:", TC.konum, 3], ["top kıvrılmaz.", TC.konum, 3]], 364, 120);
}
