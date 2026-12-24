// `nanoMedicine` (12. sınıf Madde ve Doğası, Maarif: nanoteknolojinin kullanımı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ilac", duration: 7 }, { name: "filtre", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "ilac") { kalem(ctx, [[20, 130], [340, 130]], KIR, 4); kalem(ctx, [[20, 260], [340, 260]], KIR, 4); for (let i = 0; i < 5; i++) kalem(ctx, elips(30 + ((sn * 34 + 70 * i) % 300), 170 + 50 * (i % 2), 15, 8), KIR, 2.6); top(ctx, 296, 292, 26, MOR); m(ctx, 1, "hasta hücre", 230, 330, MOR, "center", 16); for (let i = 0; i < 4; i++) { const k = Math.min(1, Math.max(0, p * 1.5 - 0.12 * i)); disk(ctx, 30 + (250 + 8 * i) * k, 150 + 20 * i + (118 - 14 * i) * k * k * k, 6, YES); } } else { kalem(ctx, [[180, 90], [180, 320]], TC.hiz, 10, { kesik: [12, 7] }); m(ctx, 1, "nano filtre", 180, 74, TC.hiz, "center", 16); for (let i = 0; i < 26; i++) { const kir = i % 3 === 0, y = 102 + ((i * 47) % 210), x0 = (sn * 40 + ((i * 71) % 300)) % 300; if (kir) disk(ctx, 30 + (x0 % 136), y, 8, TUR); else disk(ctx, 30 + x0, y, 3.4, MAV); } }
  satir(ctx, e, f === "ilac" ? [["İlaç taşıyan nano", YES, 0], ["parçacıklar", YES, 0], ["Kanla taşınır, hasta", 0, 1.5], ["hücrede birikir.", 0, 1.5], ["Sağlıklı hücreler daha", YESIL, 3.5], ["az zarar görür.", YESIL, 3.5]] : [["Su arıtma", MAV, 0], ["Su molekülü küçücük", MAV, 1], ["gözeneklerden geçer;", MAV, 1], ["mikrop ve kir takılır.", TUR, 2.5]], 358, 112);
}
