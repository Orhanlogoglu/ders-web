// `shapesInertia` (12. sınıf Çembersel Hareket: katı cisimlerin eylemsizlik momenti; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "tablo", duration: 10 }, { name: "hesap", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "tablo") { [["halka", "*m*·*R*²", 1, TC.kuvvet], ["küre kabuğu", "(2/3)·*m*·*R*²", 2 / 3, TC.ivme], ["disk", "½·*m*·*R*²", 0.5, TC.konum], ["dolu küre", "(2/5)·*m*·*R*²", 0.4, YESIL]].forEach(([ad, I, k, c], i) => { const x = 78 + 143 * i, q = e(0.05 + 0.15 * i, 0.3 + 0.15 * i); saydam(ctx, q, () => { if (i === 0) { daire(ctx, x, 112, 34, c, 8); } else { kure(ctx, x, 112, 34, c, i === 1 ? 0.08 : 0.5, i === 1 ? 5 : 3); if (i !== 2) kalem(ctx, elips(x, 112, 34, 11), alfaRenk(c, 0.7), 2); else disk(ctx, x, 112, 4, TC.cizgi); } yazi(ctx, ad, x, 168, { hiza: "center", boyut: 18, renk: TC.cizgi, ag: 700 }); yazi(ctx, I, x, 342, { hiza: "center", boyut: 19, renk: c, ag: 700 }); }); kutucuk(ctx, x - 24, 318 - 120 * k * q, 48, 120 * k * q + 0.1, c, 0.5, 2.4); }); m(ctx, 1, "Aynı kütle, aynı yarıçap: kütle eksenden uzaksa *I* büyük", 292, 52, TC.cizgi, "center", 18); return; }
  const C = [146, 190], a = 0.9 * t, P = (r) => [C[0] + r * Math.cos(a), C[1] + r * 0.42 * Math.sin(a)]; kalem(ctx, [[C[0], 80], [C[0], 310]], TC.kuvvet, 3, { kesik: [8, 5] }); kalem(ctx, [P(-60), P(120)], TC.cizgi, 6); kure(ctx, ...P(-60), 18, TC.konum, 0.75); kure(ctx, ...P(120), 13, TC.ivme, 0.75); disk(ctx, ...C, 5, TC.kuvvet); m(ctx, 1, "eksen", C[0], 328, TC.kuvvet, "center", 16); satir(ctx, e, [["*I* = Σ *m*·*r*²", 0, 0], ["2 kg, 0,4 m:", TC.konum, 1.5], ["2 · 0,4² = 0,32", TC.konum, 1.5], ["1 kg, 0,8 m:", TC.ivme, 3], ["1 · 0,8² = 0,64", TC.ivme, 3], ["*I* = 0,96 kg·m²", YESIL, 5]], 366, 110);
}
