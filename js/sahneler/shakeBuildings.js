// `shakeBuildings` (10. sınıf Rezonans ve Deprem: sarsma masasında üç bina; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "hizli", duration: 8 }, { name: "orta", duration: 8 }, { name: "yavas", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const N = { hizli: 0, orta: 1, yavas: 2 }[f], F = [3, 1.5, 0.75][N], t = 8 * p, w0 = PI2 * F * 0.5, z = 5 * Math.sin(w0 * t); [[80, 3, "A", 3], [180, 6, "B", 1.5], [290, 12, "C", 0.75]].forEach(([x, n, ad, f0], i) => { const r = F / f0, R = i === N, a = R ? 9 + 27 * sinirla(p / 0.7) : 5 / Math.max(Math.abs(1 - r * r), 0.5), h1 = 17, K = (j) => [x + z + a * Math.pow(j / n, 1.4) * Math.sin(w0 * t - (R ? 1.57 : 0)), 292 - h1 * j], c = R ? TC.kuvvet : TC.cizgi; kalem(ctx, Array.from({ length: n + 1 }, (_, j) => { const [q, y] = K(j); return [q - 22, y]; }), c, 3); kalem(ctx, Array.from({ length: n + 1 }, (_, j) => { const [q, y] = K(j); return [q + 22, y]; }), c, 3); for (let j = 1; j <= n; j++) { const [q, y] = K(j); kalem(ctx, [[q - 22, y], [q + 22, y]], c, 2.4); } m(ctx, 1, `${ad}: ${ond(f0, 2)} Hz`, x, 334, c, "center", 15); }); kutucuk(ctx, 34 + z, 292, 306, 14, TC.ivme, 0.5); satir(ctx, e, [["Masanın sarsıntısı:", TC.ivme, 0], [`*f* = ${ond(F, 2)} Hz`, TC.ivme, 0], [`${"ABC"[N]} binasının doğal`, TC.kuvvet, 3], ["frekansına eşit:", TC.kuvvet, 3], [`en çok ${"ABC"[N]} sallanır.`, TC.kuvvet, 4.4], [N === 0 ? "Alçak bina hızlı" : N === 1 ? "Aynı sarsıntı, farklı" : "Yüksek bina yavaş", 0, 6], [N === 1 ? "binalar, farklı sonuç" : "salınır.", 0, 6]], 376);
}
