// `slitCompare` (12. sınıf Dalgalar, Maarif: tek ve çift yarık desenleri; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "kars", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  m(ctx, 1, "tek yarık", 20, 76, KIR, "left", 18); serit(ctx, 20, 92, 320, 64, tek(52), KIR); const z = e(0.3, 0.5); saydam(ctx, z, () => { yazi(ctx, "çift yarık", 20, 216, { renk: KIR, boyut: 18, ag: 700 }); serit(ctx, 20, 232, 320, 64, cift(30), KIR); }); m(ctx, 1, "kırınım", 340, 76, TC.soluk, "right", 16); m(ctx, z, "girişim", 340, 216, TC.soluk, "right", 16);
  satir(ctx, e, [["Tek yarık:", TC.konum, 0], ["ortası geniş ve parlak,", 0, 0.5], ["yanlar dar ve sönük.", 0, 0.5], ["Çift yarık:", TC.konum, 3.5], ["saçaklar eşit genişlikte,", 0, 4], ["parlaklıkları yakın.", 0, 4]], 354, 104);
}
