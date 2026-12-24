// `youngSlits` (12. sınıf Dalgalar, Maarif: çift yarıkta girişim; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "gecis", duration: 8 }, { name: "sacak", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const lam = 20, fz = (sn * 1.2) % 1, z = f === "sacak" ? 1 : e(0.4, 0.8); kirp(ctx, 14, 60, 90, 270, () => { for (let q = 100 - lam * (1 - fz); q > 14; q -= lam) kalem(ctx, [[q, 110], [q, 280]], KIR, 2.4); }); kirp(ctx, 106, 60, 174 * z + 1, 270, () => { for (const s of [-1, 1]) for (let r = lam * fz; r < 260; r += lam) yayC(ctx, 104, 195 + s * 22, r, -1.2, 1.2, alfaRenk(KIR, 0.6), 1.8); }); for (const [a, c] of [[60, 168], [178, 212], [222, 330]]) kalem(ctx, [[104, a], [104, c]], TC.cizgi, 6); const D = cift(48); if (z >= 0.95) dikPerde(ctx, 288, 60, 330, D, KIR, 26); else dikPerde(ctx, 288, 60, 330, () => 0, KIR, 26); m(ctx, 1, "çift yarık", 104, 348, TC.cizgi, "center", 16); m(ctx, 1, "perde", 301, 348, TC.cizgi, "center", 16);
  satir(ctx, e, f === "gecis" ? [["Tek renkli ışık", KIR, 0], ["iki dar yarıktan geçer.", 0, 0], ["Her yarık yeni bir", 0, 2], ["dalga kaynağı gibidir.", 0, 2], ["İki dalga perdede", TC.konum, 4], ["üst üste biner.", TC.konum, 4]] : [["Aydınlık saçak:", KIR, 0], ["dalgalar güçlenir.", KIR, 0], ["Karanlık saçak:", TC.soluk, 2], ["dalgalar söner.", TC.soluk, 2], ["Saçaklar eşit aralıklıdır.", YESIL, 4]], 352, 104);
}
