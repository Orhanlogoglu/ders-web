// `transistorTap` (12. sınıf Madde ve Doğası, Maarif: transistör; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "kapali", duration: 6 }, { name: "acik", duration: 7 }, { name: "yukselt", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const g = f === "kapali" ? 0 : f === "acik" ? e(0.1, 0.35) : 0.55 + 0.45 * Math.sin(sn * 2.6); kutucuk(ctx, 150, 140, 60, 110, YES, 0.25, 3); m(ctx, 1, "transistör", 236, 196, YES, "left", 16); kalem(ctx, [[180, 70], [180, 140]], TC.cizgi, 5); kalem(ctx, [[180, 250], [180, 330]], TC.cizgi, 5); kalem(ctx, [[40, 195], [150, 195]], TC.cizgi, 3); if (g > 0.02) { for (let i = 0; i < 3; i++) disk(ctx, 44 + ((sn * 40 + 36 * i) % 104), 195, 4, TC.hiz); const n = 9; for (let i = 0; i < n; i++) { const q = (sn * 70 + (i * 260) / n) % 260; disk(ctx, 180 + 7 * g * Math.sin(i * 4), 70 + q, 3 + 5 * g, TC.konum); } } m(ctx, 1, "küçük akım", 24, 168, TC.hiz, "left", 16); m(ctx, 1, "büyük akım", 196, 84, TC.konum, "left", 16);
  satir(ctx, e, { kapali: [["Küçük akım yoksa", TC.hiz, 0], ["büyük akım da geçmez.", TC.konum, 0], ["Anahtar kapalı: 0", 0, 2.5]], acik: [["Küçük bir akım", TC.hiz, 0], ["büyük akımın yolunu", TC.konum, 1.5], ["açar.", TC.konum, 1.5], ["Anahtar açık: 1", YESIL, 3], ["Bilgisayar bu iki", 0, 4.5], ["durumla hesap yapar.", 0, 4.5]], yukselt: [["Küçük akım değişirse", TC.hiz, 0], ["büyük akım da aynı", TC.konum, 1.5], ["biçimde değişir:", TC.konum, 1.5], ["yükselteç.", YESIL, 3], ["Mikrofonun zayıf sinyali", 0, 5], ["hoparlörü sürer.", 0, 5]] }[f], 356, 104);
}
