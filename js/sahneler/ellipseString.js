// `ellipseString` (12. sınıf Çembersel Hareket: birinci kanun: elips ve odaklar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "ip", duration: 9 }, { name: "odak", duration: 9 }, { name: "basik", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [180, 200]; if (f === "ip") { const A = 128, d = 0.6, B = A * Math.sqrt(1 - d * d), q = PI2 * e(0.02, 0.8), P = [C[0] + A * Math.cos(q), C[1] - B * Math.sin(q)]; kalem(ctx, elips(...C, A, B, 0, Math.max(q, 0.02)), TC.konum, 4); for (const s of [-1, 1]) { kalem(ctx, [[C[0] + s * A * d, C[1]], P], TC.cizgi, 2.4); disk(ctx, C[0] + s * A * d, C[1], 7, TC.kuvvet); } kalem(ctx, [P, [P[0] + 14, P[1] - 34]], TC.ivme, 6); satir(ctx, e, [["İki raptiye, bir ip.", TC.kuvvet, 0], ["Kalem ipi gergin tutar:", 0, 1], ["iki uzaklığın toplamı", 0, 1], ["hep aynı kalır.", 0, 1], ["Çizilen eğri: elips.", TC.konum, 5]], 356, 130); return; }
  if (f === "odak") { const A = 128, d = 0.55, F = [C[0] + A * d, C[1]]; yorungeCiz(ctx, ...F, A, d); gunes(ctx, ...F, 14); disk(ctx, C[0] - A * d, C[1], 5, TC.soluk); const P = yorungede(...F, A, d, 0.75 * t); kure(ctx, ...P, 9, YER, 0.9); m(ctx, 1, "günberi", C[0] + A - 12, C[1] + 42, TC.ivme, "right", 16); disk(ctx, C[0] + A, C[1], 4, TC.ivme); m(ctx, 1, "günöte", C[0] - A + 12, C[1] + 20, TC.hiz, "left", 16); disk(ctx, C[0] - A, C[1], 4, TC.hiz); m(ctx, 1, "boş odak", C[0] - A * d, C[1] - 18, TC.soluk, "center", 15); olcuYatay(ctx, 330, C[0], C[0] + A, TC.konum, e(0.4, 0.7)); m(ctx, e(0.5, 0.8), "yarı büyük eksen *r*", C[0] + 64, 352, TC.konum, "center", 16); satir(ctx, e, [["Güneş, odaklardan", GUNES, 0], ["birindedir.", GUNES, 0], ["En yakın: günberi", TC.ivme, 3], ["En uzak: günöte", TC.hiz, 3]], 366, 140); return; }
  const d = 0.75 * (1 - e(0.1, 0.8)) + 0.02, A = 118, B = A * Math.sqrt(1 - d * d); kalem(ctx, elips(...C, A, B), TC.konum, 4); for (const s of [-1, 1]) disk(ctx, C[0] + s * A * d, C[1], 7, s > 0 ? GUNES : TC.soluk); satir(ctx, e, [["Odaklar yaklaştıkça elips", 0, 0], ["çembere benzer.", TC.konum, 0], ["Dünya'nın yörüngesi de", YER, 4], ["çembere çok yakındır.", YER, 4]], 346, 150);
}
