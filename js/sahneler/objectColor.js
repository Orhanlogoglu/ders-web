// `objectColor` (12. sınıf Dalgalar, Maarif: cisimlerin rengi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "beyaz", duration: 6 }, { name: "kirmizi", duration: 7 }, { name: "siyah", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.05, 0.35), r = e(0.4, 0.7), D = { beyaz: [TC.cizgi, [0, 1, 2]], kirmizi: [KIR, [0]], siyah: ["#0B2347", []] }[f], C = [KIR, YES, MAV]; kutucuk(ctx, 60, 280, 240, 40, D[0], 0.75, 2.8); C.forEach((c, i) => { const x = 60 + 34 * i; ok(ctx, x, 80, x + 70 * z + 1, 80 + 192 * z + 1, c, 4.5); if (D[1].includes(i) && r > 0.02) ok(ctx, x + 78, 272, x + 78 + 70 * r, 272 - 192 * r, c, 4.5); else if (r > 0.5) { kalem(ctx, [[x + 66, 292], [x + 82, 308]], c, 3); kalem(ctx, [[x + 82, 292], [x + 66, 308]], c, 3); } });
  satir(ctx, e, { beyaz: [["Beyaz cisim", 0, 0], ["bütün renkleri yansıtır.", 0, 2.5]], kirmizi: [["Kırmızı cisim", KIR, 0], ["kırmızıyı yansıtır,", KIR, 2.5], ["öteki renkleri soğurur.", 0, 3.5]], siyah: [["Siyah cisim", TC.soluk, 0], ["bütün renkleri soğurur.", 0, 2.5], ["Bu yüzden Güneş'te", TC.ivme, 4], ["daha çabuk ısınır.", TC.ivme, 4]] }[f], 356, 130);
}
