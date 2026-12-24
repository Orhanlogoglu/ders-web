// `screenPixels` (12. sınıf Dalgalar, Maarif: ekran pikselleri; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "piksel", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const r = Math.floor(p * 4.99), D = [[1, 0, 0], [1, 1, 0], [0, 1, 1], [1, 1, 1], [1, 0.55, 0]][r], AD = ["kırmızı", "sarı", "cam göbeği", "beyaz", "turuncu"][r], C = ["#FF3B30", "#30D158", "#2F6BFF"]; C.forEach((c, i) => { kutucuk(ctx, 40 + 62 * i, 110, 48, 170, c, 0.08 + 0.9 * D[i], 2.6); }); ctx.fillStyle = `rgb(${D.map((v) => Math.round(255 * v)).join(",")})`; ctx.fillRect(254, 150, 80, 80); kalem(ctx, [[254, 150], [334, 150], [334, 230], [254, 230], [254, 150]], TC.cizgi, 2.4); m(ctx, 1, AD, 294, 256, TC.cizgi, "center", 17); m(ctx, 1, "bir piksel", 126, 306, TC.soluk, "center", 16); m(ctx, 1, "gördüğümüz", 294, 126, TC.soluk, "center", 16);
  satir(ctx, e, [["Ekranda her piksel", 0, 0], ["üç küçük ışıktan oluşur.", 0, 0], ["Göz bunları ayrı", TC.konum, 2.5], ["göremez; karışımı", TC.konum, 2.5], ["görür.", TC.konum, 2.5]], 366, 130);
}
