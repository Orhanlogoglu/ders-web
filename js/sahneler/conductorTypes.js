// `conductorTypes` (12. sınıf Madde ve Doğası, Maarif: iletken, yalıtkan, yarı iletken; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, gunes } from "./_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC } from "./_isikDalga.js";
import { yigin } from "./_enerjiMavi.js";
const sin = (ctx, x0, x1, y, A, lam, faz, renk, kal = 2.6, y1 = y) => { if (Math.hypot(x1 - x0, y1 - y) > 3) { const L = Math.hypot(x1 - x0, y1 - y), n = [-(y1 - y) / L, (x1 - x0) / L]; kalem(ctx, Array.from({ length: 81 }, (_, i) => { const s = (L * i) / 80, q = -A * Math.sin(PI2 * (s / lam - faz)); return [x0 + ((x1 - x0) * i) / 80 + n[0] * q, y + ((y1 - y) * i) / 80 + n[1] * q]; }), renk, kal); } };
const kutuY = (ctx, x, y, en, boy, renk, ad, bo = 16) => { kutucuk(ctx, x, y, en, boy, renk, 0.25, 2.6); if (ad) yazi(ctx, ad, x + en / 2, y + boy / 2, { hiza: "center", boyut: bo, ag: 700 }); };
const top = (ctx, x, y, r, renk, ad, bo = 16) => { disk(ctx, x, y, r, renk); if (ad) yazi(ctx, ad, x, y + 1, { hiza: "center", boyut: bo, ag: 700, renk: "#0B2347" }); };
const ampulC = (ctx, x, y, a) => { if (a > 0.02) { ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fillStyle = alfaRenk(GUNES, 0.35 * a); ctx.fill(); } daire(ctx, x, y, 18, a > 0.3 ? GUNES : TC.soluk, 3); kalem(ctx, [[x - 6, y + 8], [x - 4, y - 6], [x + 4, y - 6], [x + 6, y + 8]], a > 0.3 ? GUNES : TC.soluk, 2.2); };
export const fazlar = [{ name: "iletken", duration: 6 }, { name: "yalitkan", duration: 5 }, { name: "yari", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const T = f === "yari" ? e(0.35, 0.6) : 0, n = f === "iletken" ? 14 : f === "yalitkan" ? 0 : Math.round(2 + 7 * T), c = { iletken: TC.hiz, yalitkan: TC.soluk, yari: YES }[f]; kutucuk(ctx, 60, 120, 240, 90, c, 0.12, 3); for (let i = 0; i < 18; i++) daire(ctx, 82 + 39 * (i % 6), 138 + 27 * Math.floor(i / 6), 7, alfaRenk(c, 0.8), 2); for (let i = 0; i < n; i++) disk(ctx, 296 - ((i * 53 + sn * 46) % 232), 130 + ((i * 31) % 72), 5, TC.konum); kalem(ctx, [[60, 165], [30, 165], [30, 300], [150, 300]], TC.cizgi, 2.8); kalem(ctx, [[150, 280], [150, 320]], TC.cizgi, 4); kalem(ctx, [[164, 288], [164, 312]], TC.cizgi, 6); kalem(ctx, [[164, 300], [312, 300]], TC.cizgi, 2.8); kalem(ctx, [[330, 282], [330, 165], [300, 165]], TC.cizgi, 2.8); ampulC(ctx, 324, 300, n / 14); if (f === "yari" && T > 0) for (let i = 0; i < 4; i++) sin(ctx, 100 + 50 * i, 100 + 50 * i + 0.2 + 0.1, 238, 5, 16, sn, TUR, 3, 238 - 1); if (T > 0) for (let i = 0; i < 5; i++) kalem(ctx, [[90 + 45 * i, 246], [96 + 45 * i, 232 - 6 * Math.sin(sn * 5 + i)], [102 + 45 * i, 246]], TUR, 3);
  satir(ctx, e, { iletken: [["İletken (bakır)", TC.hiz, 0], ["Serbest elektron çoktur.", TC.konum, 1], ["Akım kolay geçer.", YESIL, 2.5]], yalitkan: [["Yalıtkan (cam)", TC.soluk, 0], ["Serbest elektron", 0, 1], ["yok denecek kadar az.", 0, 1], ["Lamba yanmaz.", TC.kuvvet, 2.5]], yari: [["Yarı iletken (silisyum)", YES, 0], ["Soğukken az elektron", 0, 1.5], ["serbesttir.", 0, 1.5], ["Isınınca ya da ışık", TUR, 4], ["düşünce elektronlar", TUR, 4], ["serbest kalır.", TUR, 4]] }[f], 352, 104);
}
