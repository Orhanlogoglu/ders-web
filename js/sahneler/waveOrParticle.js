// `waveOrParticle` (12. sınıf Dalgalar, Maarif: tanecik mi dalga mı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, dikPerde, cift, tek } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 3) => { if (x1 > x0 + 2) kalem(ctx, Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return [x, y - A * Math.sin(PI2 * ((x - x0) / lam - faz))]; }), renk, kal); };
const kutuY = (ctx, x, y, en, boy, renk, ad) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: 16, ag: 700 }); };
export const fazlar = [{ name: "tanecik", duration: 7 }, { name: "dalga", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const T = f === "tanecik"; for (const [a, c] of [[60, 160], [172, 218], [230, 330]]) kalem(ctx, [[130, a], [130, c]], TC.cizgi, 6); if (T) { for (let i = 0; i < 16; i++) { const y = i % 2 ? 224 : 166, x = 20 + ((sn * 90 + i * 34) % 270); disk(ctx, x, y + 3 * Math.sin(i * 9), 4, TC.konum); } dikPerde(ctx, 296, 60, 330, (u) => (Math.abs(Math.abs(u) - 29) < 9 ? 0.9 : 0), TC.konum, 26); } else { const lam = 20; kirp(ctx, 132, 60, 160, 270, () => { for (const s of [-1, 1]) for (let r = lam * ((sn * 1.2) % 1); r < 240; r += lam) yayC(ctx, 130, 195 + 29 * s, r, -1.3, 1.3, alfaRenk(YES, 0.6), 1.8); }); dikPerde(ctx, 296, 60, 330, cift(40), YES, 26); }
  satir(ctx, e, T ? [["Işık yalnızca tanecik", 0, 0], ["olsaydı perdede", 0, 0], ["iki şerit görülürdü.", TC.konum, 2], ["Deneyde böyle olmaz.", TC.kuvvet, 4]] : [["Deneyde çok sayıda", 0, 0], ["saçak görülür.", YES, 0], ["Karanlık saçakta iki", 0, 2.5], ["ışık birbirini söndürür.", 0, 2.5], ["Işık dalga gibi davranır.", YESIL, 4.5]], 346, 116);
}
