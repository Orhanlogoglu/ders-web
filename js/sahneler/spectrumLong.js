// `spectrumLong` (12. sınıf Dalgalar, Maarif: spektrumun uzun dalgaları; web'e özel, 2026-12-25).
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
const sinD = (ctx, x0, x1, y, sn, renk = TC.konum, lam = 24) => { kalem(ctx, Array.from({ length: 61 }, (_, i) => { const x = x0 + (x1 - x0) * i / 60; return [x, y - 6 * Math.sin(PI2 * ((x - x0) / lam - sn))]; }), renk, 2.6); };
const gunesD = (ctx, x, y) => gunes(ctx, x, y, 20);
const AD = ["radyo", "mikro", "kızıl", "ışık", "mor", "X", "gama"], RK = [TC.cizgi, TC.cizgi, "#FF7468", "#7BE495", "#C39BFF", "#6FE3FF", "#FFE27A"];
const tayf = (ctx, s, sn) => { AD.forEach((a, i) => { const x = 18 + 47 * i, v = i === s; kutucuk(ctx, x, 70, 45, 40, RK[i], v ? 0.65 : 0.14, v ? 3.2 : 1.6); yazi(ctx, a, x + 22.5, 90, { hiza: "center", boyut: 14, ag: 700, renk: v ? TC.cizgi : TC.soluk }); }); const lam = [150, 100, 66, 44, 30, 18, 10][s]; kirp(ctx, 18, 120, 330, 80, () => kalem(ctx, Array.from({ length: 331 }, (_, i) => [18 + i, 160 - 28 * Math.sin(PI2 * (i / lam - sn * 0.6))]), RK[s], 2.8)); };
export const fazlar = [{ name: "radyo", duration: 8 }, { name: "mikro", duration: 8 }, { name: "kizil", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; const V = {radyo: 0,mikro: 1,kizil: 2}[f]; tayf(ctx, V, sn);
  if (f === "radyo") { kalem(ctx, [[70, 330], [90, 230], [110, 330]], TC.cizgi, 3); for (let i = 1; i < 4; i++) for (const s of [0, Math.PI]) yayC(ctx, 90, 230, 14 * i + 8 * (sn % 1), s - 0.6, s + 0.6, TC.konum, 2.6); kutuY(ctx, 230, 270, 80, 50, TC.hiz, "radyo"); }
  if (f === "mikro") { kutuY(ctx, 60, 240, 130, 84, TC.cizgi, ""); kutucuk(ctx, 70, 250, 84, 64, TC.konum, 0.2, 2); for (let i = 0; i < 3; i++) sinD(ctx, 82, 146, 264 + 18 * i, sn); kalem(ctx, [[250, 330], [270, 250], [290, 330]], TC.cizgi, 3); yayC(ctx, 270, 250, 16, -0.8, 0.8, TC.konum, 3); yayC(ctx, 270, 250, 28, -0.8, 0.8, TC.konum, 3); }
  if (f === "kizil") { insan(ctx, 90, 330, { renk: KIR, s: 1.3 }); for (let i = 0; i < 3; i++) sinD(ctx, 124, 200, 262 + 22 * i, sn, KIR); kutuY(ctx, 212, 250, 90, 60, TC.cizgi, "kamera"); }
  satir(ctx, e, {radyo: [["Radyo dalgaları", TC.konum, 0], ["Dalga boyu metreler,", 0, 1], ["kilometreler", 0, 1], ["Radyo, televizyon,", TC.hiz, 2.5], ["telsiz, MR", TC.hiz, 2.5], ["Kaynak: anten", 0, 4]], mikro: [["Mikrodalgalar", TC.konum, 0], ["1 mm – 30 cm arası", 0, 1], ["Fırında su molekülleri", TC.hiz, 2.5], ["döner, yemek ısınır.", TC.hiz, 2.5], ["Telefon, kablosuz ağ,", 0, 4], ["uydu, radar", 0, 4]], kizil: [["Kızılötesi", KIR, 0], ["Sıcak cisimler yayar.", 0, 1], ["Termal kamera,", TC.hiz, 2.5], ["kumanda, ısıtıcı", TC.hiz, 2.5], ["William Herschel", 0, 4], ["1800'de buldu.", 0, 4]]}[f], 362, 90);
}
