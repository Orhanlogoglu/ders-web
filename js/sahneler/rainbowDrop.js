// `rainbowDrop` (12. sınıf Dalgalar, Maarif: gökkuşağının oluşumu; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "damla", duration: 8 }, { name: "yay", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.6); if (f === "damla") { const O = [220, 180], R = 84; kure(ctx, ...O, R, TC.hiz, 0.14, 2.8); const A = [O[0] - 58, O[1] - 61]; kalem(ctx, [[14, A[1]], A], TC.cizgi, 5); [[KIR, 300, 0], [YES, 302, 8], [MRR, 304, 16]].forEach(([c, x, d], i) => { const B1 = [O[0] + R * Math.cos(-0.06 + 0.09 * i), O[1] + R * Math.sin(-0.06 + 0.09 * i)], C1 = [O[0] - 40 - 9 * i, O[1] + 74 - 4.5 * i]; kalem(ctx, [A, B1, C1, [i === 0 ? 70 : i === 1 ? 44 : 20, 336 - 24 * i]], c, 3.6, { oran: z }); }); m(ctx, 1, "Güneş ışığı", 16, 98, TC.cizgi, "left", 16); m(ctx, 1, "su damlası", 220, 290, TC.hiz, "center", 16); }
  else { GOKK.forEach((c, i) => { const r = 150 - 10 * i, u = Math.PI * (1 + z); if (z > 0.01) yayC(ctx, 190, 320, r, Math.PI, u, c, 9); }); toprak(ctx, 14, 350, 322); insan(ctx, 190, 320, { renk: TC.cizgi }); gunes(ctx, 40, 90, 16); }
  satir(ctx, e, f === "damla" ? [["1. Işık damlaya", 0, 0], ["girerken kırılır.", 0, 0], ["2. Arka yüzeyde", 0, 2], ["yansır.", 0, 2], ["3. Çıkarken yine kırılır:", 0, 4], ["renkler ayrılır.", TC.konum, 4]] : [["Güneş arkada,", GUNES, 0], ["yağmur öndeyse", TC.hiz, 0], ["gökkuşağı görülür.", 0, 0], ["Dışta kırmızı,", KIR, 3], ["içte mor vardır.", MRR, 3]], 358, 104);
}
