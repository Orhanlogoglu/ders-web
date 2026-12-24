// `potentialWell` (12. sınıf Çembersel Hareket: çekim potansiyel enerjisi ve kurtulma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "egri", duration: 9 }, { name: "kurtul", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const G = grafik(ctx, { x: 62, y: 96, w: 280, h: 214 }, { x: [0, 5.2], y: [-70, 12], xs: [1, 2, 3, 4, 5], ys: [-64, -32, -16], yAd: "*E* (GJ)", xAd: "*r* (*R*)", renk: TC.konum, boyut: 15 }); G.alan([[0, -70], [1, -70], [1, 0], [0, 0]], YER, 0.18); const s = f === "egri" ? 1 + 4 * e(0.02, 0.7) : 5; G.egri((x) => -64 / x, 1, s, TC.konum, 4.5);
  if (f === "egri") { G.nokta(s, -64 / s, TC.cizgi, 7); satir(ctx, e, [["*E*ₚ = −*G*·*M*·*m* / *r*", TC.konum, 0], ["1000 kg'lık sonda,", TC.soluk, 1], ["yüzeyde −64 GJ.", 0, 1], ["Uzaklaştıkça artar,", 0, 4], ["sıfıra yaklaşır.", 0, 4], ["Sıfır: sonsuz uzaklık.", TC.soluk, 6]], 364, 145); return; }
  const q = e(0.05, 0.42), z = e(0.5, 0.95); { const r = 1 + 1 * Math.sin(Math.PI * sinirla(p / 0.45)); if (p < 0.47) { G.cizgi([[1, -32], [2, -32]], TC.kuvvet, 3, { kesik: [6, 5] }); G.nokta(r, -64 / r, TC.kuvvet, 8); } else { const x = 1 + 4 * z; G.cizgi([[1, 0], [5, 0]], YESIL, 3.4, { kesik: [6, 5] }); G.nokta(x, -64 / x, YESIL, 8); kalem(ctx, [[G.X(x), G.Y(-64 / x)], [G.X(x), G.Y(0)]], YESIL, 4); } } satir(ctx, e, [["*E*ₖ = 32 GJ ile atılırsa", TC.kuvvet, 0], ["2*R*'ye çıkar, geri döner.", TC.kuvvet, 0], ["*E*ₖ = 64 GJ ise bir daha", YESIL, 4], ["dönmez (kurtulma).", YESIL, 4], ["Dünya'da ≈ 11,2 km/s", 0, 6]], 356, 150);
}
