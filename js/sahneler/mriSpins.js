// `mriSpins` (12. sınıf Dalgalar, Maarif: MR görüntüleme; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "hizala", duration: 7 }, { name: "radyo", duration: 7 }, { name: "sinyal", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const A = f === "hizala" ? e(0.25, 0.6) : 1, R = f === "radyo" ? e(0.2, 0.6) : f === "sinyal" ? 1 - e(0.1, 0.6) : 0; kutucuk(ctx, 20, 62, 320, 36, TC.kuvvet, 0.35, 2.6); kutucuk(ctx, 20, 296, 320, 36, TC.hiz, 0.35, 2.6); m(ctx, 1, "N", 180, 81, TC.cizgi, "center"); m(ctx, 1, "S", 180, 315, TC.cizgi, "center"); for (let i = 0; i < 8; i++) { const x = 66 + 76 * (i % 4), y = 154 + 84 * Math.floor(i / 4), a0 = i * 2.1 + 0.5, a = a0 * (1 - A) + (Math.PI / 2) * A - R * 1.5, dx = 21 * Math.cos(a), dy = 21 * Math.sin(a); ok(ctx, x - dx, y - dy, x + dx, y + dy, R > 0.3 ? TC.konum : TC.cizgi, 4); disk(ctx, x, y, 8, TC.kuvvet); } if (f === "radyo") for (const y of [130, 196, 260]) sin(ctx, 20, 340, y, 5, 40, sn, alfaRenk(TC.konum, 0.6), 2.2); if (f === "sinyal") for (let r = (sn * 40) % 30; r < 110; r += 30) yayC(ctx, 180, 196, r, 0, 7, alfaRenk(YESIL, 0.8 - r / 150), 2.6);
  satir(ctx, e, { hizala: [["Vücuttaki hidrojen", 0, 0], ["çekirdekleri küçük", 0, 0], ["mıknatıs gibidir.", 0, 0], ["Güçlü alan onları", TC.kuvvet, 2.5], ["hizalar.", TC.kuvvet, 2.5]], radyo: [["Radyo dalgası", TC.konum, 0], ["çekirdeklere enerji", 0, 1], ["verir, yönlerini", 0, 1], ["değiştirir.", 0, 1]], sinyal: [["Dalga kesilince eski", 0, 0], ["hâllerine dönerler,", 0, 0], ["radyo sinyali yayarlar.", YESIL, 1.5], ["Bilgisayar yumuşak", 0, 3.5], ["dokuyu görüntüler.", 0, 3.5], ["İyonlaştırmaz.", YESIL, 4.5]] }[f], 356, 104);
}
