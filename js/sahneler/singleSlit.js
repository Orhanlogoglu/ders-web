// `singleSlit` (12. sınıf Dalgalar, Maarif: tek yarıkta kırınım; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "desen", duration: 7 }, { name: "dar", duration: 7 }, { name: "renk", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "desen" ? 44 : f === "dar" ? 44 + 34 * e(0.1, 0.5) : 78, c = f === "renk" && p > 0.35 ? MAV : KIR, D2 = c === MAV ? 50 : D, F = tek(D2), P = Array.from({ length: 107 }, (_, i) => [20 + 3 * i, 236 - 150 * Math.min(1, (() => { const q = Math.PI * (3 * i - 160) / D2; return Math.abs(q) < 1e-6 ? 1 : (Math.sin(q) / q) ** 2; })())]); kalem(ctx, P, c, 3.4); kalem(ctx, [[20, 236], [340, 236]], TC.soluk, 1.8); serit(ctx, 20, 262, 320, 52, F, c); olcuYatay(ctx, 334, 180 - D2, 180 + D2, TC.konum); m(ctx, 1, "parlaklık", 24, 84, TC.soluk, "left", 16);
  satir(ctx, e, { desen: [["Ortadaki saçak", KIR, 0], ["en geniş ve en parlak.", KIR, 0], ["Yanlara gidildikçe", 0, 2.5], ["saçaklar sönükleşir.", 0, 2.5], ["Merkez, yanların", TC.konum, 4], ["2 katı genişliktedir.", TC.konum, 4]], dar: [["Yarık daralınca", TC.konum, 0], ["ışık daha çok yayılır:", 0, 2], ["saçaklar genişler.", 0, 2]], renk: [["Mavi ışıkta", MAV, 2.5], ["dalga boyu kısadır:", MAV, 2.5], ["saçaklar daralır.", 0, 4]] }[f], 358, 116);
}
