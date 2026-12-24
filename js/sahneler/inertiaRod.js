// `inertiaRod` (12. sınıf Çembersel Hareket: eylemsizlik momenti ve kütlenin dağılımı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "yaris", duration: 9 }, { name: "eksen", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const cub = (x, y, a, L, M, c, o = 0) => { const P = (q) => [x + q * Math.cos(a), y + q * Math.sin(a)]; kalem(ctx, [P(-L + o), P(L + o)], TC.cizgi, 6); for (const q of M) kure(ctx, ...P(q), 13, c, 0.75); disk(ctx, x, y, 6, TC.kuvvet); };
  const q = e(0, 1) * 0 + p * p;
  if (f === "yaris") { cub(180, 118, 0.3 + 22 * q, 78, [-28, 28], TC.konum); cub(180, 290, 0.3 + 3.4 * q, 78, [-70, 70], TC.ivme); kivrik(ctx, 180, 118, 90, -2.6, -1.9, YESIL); kivrik(ctx, 180, 290, 90, -2.6, -1.9, YESIL); satir(ctx, e, [["Çubuk, kütle ve tork", 0, 0], ["ikisinde de aynı.", 0, 0], ["Kütle eksene yakın:", TC.konum, 2.5], ["*I* küçük, çabuk hızlanır.", TC.konum, 2.5], ["Kütle uzakta:", TC.ivme, 4.5], ["*I* büyük, zor döner.", TC.ivme, 4.5]], 350, 115); return; }
  cub(180, 118, 0.3 + 16 * q, 70, [], TC.konum); cub(110, 290, -0.5 + 4 * q * 0.3, 70, [], TC.ivme, 70); kivrik(ctx, 180, 118, 84, -2.6, -1.9, YESIL); kivrik(ctx, 110, 290, 46, -2.4, -1.4, YESIL); satir(ctx, e, [["Aynı çubuk:", 0, 0], ["Eksen ortada:", TC.konum, 1.5], ["*I* küçük.", TC.konum, 1.5], ["Eksen uçta:", TC.ivme, 4], ["kütle eksenden uzak,", TC.ivme, 4], ["*I* büyük.", TC.ivme, 4]], 366, 115);
}
