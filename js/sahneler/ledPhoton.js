// `ledPhoton` (12. sınıf Madde ve Doğası, Maarif: LED; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "led", duration: 7 }, { name: "renk", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "led") { kutucuk(ctx, 40, 150, 140, 90, TC.kuvvet, 0.18, 3); kutucuk(ctx, 180, 150, 140, 90, TC.hiz, 0.18, 3); m(ctx, 1, "p", 62, 172, TC.kuvvet, "center", 20); m(ctx, 1, "n", 298, 172, TC.hiz, "center", 20); for (let i = 0; i < 4; i++) { const k = (sn * 0.4 + i / 4) % 1, y = 168 + 18 * i; if (k < 0.8) { daire(ctx, 60 + 150 * k, y, 6, TC.kuvvet, 2.6); disk(ctx, 300 - 150 * k, y, 6, TC.konum); } else sin(ctx, 180, 180 + 0.1 + 60 * (k - 0.8) * 5, 150, 6, 14, sn * 2, YES, 3, 150 - 80 * (k - 0.8) * 5); } }
  else [[KIR, "kırmızı", 2.0], [YES, "yeşil", 2.4], [MAV, "mavi", 2.8]].forEach(([c, a, E], i) => { const x = 70 + 110 * i; ctx.beginPath(); ctx.arc(x, 180, 48, 0, 7); ctx.fillStyle = alfaRenk(c, 0.22 * e(0.1 + 0.2 * i, 0.2 + 0.2 * i)); ctx.fill(); kalem(ctx, [[x - 20, 210], [x - 20, 176], ...elips(x, 176, 20, 24, Math.PI, 0), [x + 20, 210], [x - 20, 210]], c, 3.2); kalem(ctx, [[x - 8, 210], [x - 8, 262]], TC.cizgi, 2.6); kalem(ctx, [[x + 8, 210], [x + 8, 250]], TC.cizgi, 2.6); yazi(ctx, a, x, 290, { hiza: "center", renk: c, boyut: 17, ag: 700 }); });
  satir(ctx, e, f === "led" ? [["Elektron ile boşluk", TC.konum, 0], ["eklemde birleşir.", TC.konum, 0], ["Aradaki enerji", YES, 2.5], ["foton olarak çıkar:", YES, 2.5], ["LED ışık verir.", YES, 2.5]] : [["Rengi, yarı iletkenin", 0, 0], ["cinsi belirler;", 0, 0], ["plastik kılıf değil.", 0, 0], ["Üçü birlikte beyaz", TC.konum, 3.5], ["ışık verir: ekranlar.", TC.konum, 3.5]], 356, 116);
}
