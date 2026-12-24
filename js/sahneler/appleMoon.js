// `appleMoon` (12. sınıf Çembersel Hareket: elma da Ay da Dünya'ya düşer; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "elma", duration: 7 }, { name: "ay", duration: 9 }, { name: "ayni", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "elma") { const q = e(0.25, 0.6), y = 168 + 122 * q * q; toprak(ctx, 20, 345, 306); kalem(ctx, [[130, 306], [134, 210]], "#C99A6B", 11); for (const [x, Y, r] of [[96, 150, 44], [150, 118, 52], [196, 156, 42], [138, 168, 40]]) kure(ctx, x, Y, r, YESIL, 0.28, 2); kure(ctx, 236, y, 10, TC.kuvvet, 0.8); if (q > 0.02 && q < 0.99) ok(ctx, 236, y + 12, 236, y + 52, TC.kuvvet, 4); satir(ctx, e, [["Elmayı Dünya çeker;", TC.kuvvet, 0], ["elma düşer.", TC.kuvvet, 0], ["Peki Ay neden", 0, 5], ["düşmüyor?", 0, 5]], 366, 150); return; }
  if (f === "ay") { const C = [180, 205], R = 122, a = 0.8 + 0.62 * t, P = [C[0] + R * Math.cos(a), C[1] - R * Math.sin(a)]; daire(ctx, ...C, R, TC.soluk, 1.8, { kesik: [7, 5] }); kure(ctx, ...C, 40, YER); m(ctx, 1, "Dünya", ...C, TC.cizgi, "center", 17); ok(ctx, ...P, P[0] - 58 * Math.cos(a), P[1] + 58 * Math.sin(a), TC.kuvvet, 4.4); ok(ctx, ...P, P[0] - 62 * Math.sin(a), P[1] - 62 * Math.cos(a), TC.hiz, 4.4); kure(ctx, ...P, 13, TC.cizgi, 0.7); satir(ctx, e, [["Ay'ı da Dünya çeker.", TC.kuvvet, 0], ["Yanal sürati büyük:", TC.hiz, 2], ["sürekli düşer ama", 0, 4], ["yere ulaşmaz, dolanır.", 0, 4]], 366, 140); return; }
  const C = [160, 470], R = 230; kalem(ctx, elips(...C, R, R, 0.6, 2.54), YER, 4); const c = e(0.05, 0.6); [[36, YESIL], [84, TC.konum], [118, TC.hiz]].forEach(([v, k], i) => { const L = Array.from({ length: 40 }, (_, j) => { const q = j / 39 * 1.6 * c, x = 160 + v * q, y = 150 + 62 * q * q; return [x, y]; }).filter(([x, y]) => Math.hypot(x - C[0], y - C[1]) > R); kalem(ctx, L, k, 3.4); disk(ctx, ...L[L.length - 1], 6, k); }); kalem(ctx, [[160, 240], [160, 150]], TC.cizgi, 4); satir(ctx, e, [["Newton: ikisi de", 0, 0], ["aynı kuvvet.", TC.konum, 0], ["Yatay sürat arttıkça", TC.hiz, 2.5], ["cisim daha uzağa düşer;", TC.hiz, 2.5], ["yeterince büyükse", 0, 5], ["Dünya'yı dolanır.", 0, 5]], 352, 64);
}
