// `relativeSpeed` (10. sınıf Sabit Hızlı Hareket, ek bilgi; web'e özel, 2026-12-24): bağıl hız; aynı yön, zıt yön, yürüyen bant.
import { TC, saydam, evre, kalem, ok } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { araba, kosucu } from "./_yol.js";
import { altYazi } from "./_ozelIsinSahnesi.js";
export const fazlar = [{ name: "ayni", duration: 9 }, { name: "zit", duration: 9 }, { name: "bant", duration: 9 }];
const agac = (ctx, x, y) => { kalem(ctx, [[x, y], [x, y - 26]], TC.soluk, 2.4); kalem(ctx, Array.from({ length: 17 }, (_, i) => [x + 11 * Math.cos(i * Math.PI / 8), y - 36 + 12 * Math.sin(i * Math.PI / 8)]), TC.soluk, 1.8); };
const hizOku = (ctx, x, y, v, renk, m) => { if (v) ok(ctx, x, y, x + 3 * v, y, renk, 3); yazi(ctx, m, x + (v > 0 ? -8 : 8), y, { hiza: v > 0 ? "right" : "left", renk, ag: 700 }); };
const mod = (x, L) => ((x % L) + L) % L;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); const kes = (y0, y1, c) => { ctx.save(); ctx.beginPath(); ctx.rect(14, y0, 557, y1 - y0); ctx.clip(); c(); ctx.restore(); };
  if (f === "bant") {
    [[1, "Bant durgun yolcuyu taşır", 0, 120], [1.5, "Bantla aynı yönde yürürse", 1.5, 215], [-1, "Banta karşı aynı süratte yürürse", -1, 310]].forEach(([, m, u, y], i) => saydam(ctx, e(0.02 + 0.25 * i, 0.12 + 0.25 * i), () => { const v = 1 + u, x = u < 0 ? 290 : 60 + v * 130 * Math.min(p / 0.95, 1); kalem(ctx, [[30, y], [555, y]], TC.cizgi, 2.4); for (let k = 0; k < 18; k++) { const q = 30 + mod(k * 30 + 130 * p, 525); kalem(ctx, [[q, y + 3], [q - 6, y + 10]], TC.soluk, 1.6); } kosucu(ctx, x, y, { yon: u < 0 ? -1 : 1, adim: u ? (p * 9) % 1 : null, renk: TC.konum, s: 0.95 }); yazi(ctx, m, 30, y - 60, { ag: 700 }); yazi(ctx, u ? `1 ${u > 0 ? "+ 1,5 = 2,5" : "− 1 = 0"} m/s` : "1 m/s", 555, y - 60, { hiza: "right", renk: TC.hiz, ag: 700 }); }));
    return;
  }
  const zit = f === "zit", vA = 20, vB = zit ? -15 : 15, bag = vA - vB, K = zit ? 6 : 9, T = p * 4.4; yazi(ctx, "Yerden bakınca", 24, 32, { ag: 700 }); yazi(ctx, "B'nin içinden bakınca", 24, 196, { ag: 700, renk: TC.konum });
  kes(46, 160, () => { kalem(ctx, [[14, 140], [571, 140]], TC.cizgi, 2.4); [90, 270, 450].forEach((x) => agac(ctx, x, 140)); const xA = zit ? 40 + K * vA * T * 0.5 : 50 + K * vA * T * 0.55, xB = zit ? 545 + K * vB * T * 0.5 : 130 + K * vB * T * 0.55; araba(ctx, xB, 140, { renk: TC.konum, yon: Math.sign(vB) }); araba(ctx, xA, 140); hizOku(ctx, xA, 84, vA, TC.hiz, "A: 20"); hizOku(ctx, xB, 62, vB, TC.konum, "B: 15"); });
  kes(210, 322, () => { kalem(ctx, [[14, 304], [571, 304]], TC.cizgi, 2.4); const o = K * vB * T * 0.5; for (let k = 0; k < 4; k++) agac(ctx, mod(90 + 180 * k - o, 720) - 60, 304); const xB = zit ? 470 : 300, xA = xB + (zit ? -430 : -217) + K * bag * T * (zit ? 0.42 : 1.5); araba(ctx, xB, 304, { renk: TC.konum, yon: Math.sign(vB) }); araba(ctx, xA, 304); hizOku(ctx, xA, 246, bag, TC.hiz, `A: ${bag}`); yazi(ctx, "B: 0", xB, 262, { hiza: "center", renk: TC.konum, ag: 700 }); });
  altYazi(ctx, e(0.35, 0.5), zit ? "Zıt yönde hızlar toplanır: 20 + 15 = 35 m/s" : "Aynı yönde hızlar çıkarılır: 20 − 15 = 5 m/s", TC.hiz);
}
