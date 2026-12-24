// `fringeFactors` (12. sınıf Dalgalar, Maarif: saçak aralığını değiştiren etmenler; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "renk", duration: 7 }, { name: "aralik", duration: 7 }, { name: "perde", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.1, 0.4), S = { renk: ["mavi ışık", "kırmızı ışık", MAV, KIR, 26, 42], aralik: ["yarıklar uzak", "yarıklar yakın", YES, YES, 24, 48], perde: ["perde yakın", "perde uzak", YES, YES, 24, 44] }[f]; m(ctx, 1, S[0], 20, 80, S[2], "left", 18); serit(ctx, 20, 98, 320, 60, cift(S[4]), S[2]); saydam(ctx, z, () => { yazi(ctx, S[1], 20, 218, { renk: S[3], boyut: 18, ag: 700 }); serit(ctx, 20, 236, 320, 60, cift(S[5]), S[3]); olcuYatay(ctx, 316, 180, 180 + S[5], TC.konum); }); olcuYatay(ctx, 176, 180, 180 + S[4], TC.konum);
  satir(ctx, e, { renk: [["Dalga boyu", 0, 0], ["Kırmızının dalga boyu", KIR, 1], ["maviden uzundur.", KIR, 1], ["Saçak aralığı büyür.", TC.konum, 3]], aralik: [["Yarıklar arası uzaklık", 0, 0], ["Yarıklar yaklaşınca", YES, 1], ["saçak aralığı büyür.", TC.konum, 3]], perde: [["Perdenin uzaklığı", 0, 0], ["Perde uzaklaşınca", YES, 1], ["saçak aralığı büyür.", TC.konum, 3]] }[f], 358, 130);
}
