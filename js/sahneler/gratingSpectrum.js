// `gratingSpectrum` (12. sınıf Dalgalar, Maarif: kırınım ağı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "lazer", duration: 7 }, { name: "beyaz", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.1, 0.5), O = [120, 200], u = f === "beyaz"; kalem(ctx, [[14, 200], [112, 200]], u ? TC.cizgi : KIR, 5); for (let i = 0; i < 13; i++) kalem(ctx, [[120, 128 + 12 * i], [120, 134 + 12 * i]], TC.cizgi, 5); kalem(ctx, [[320, 60], [320, 340]], TC.cizgi, 3); const I = (yy, c, k = 4) => { kalem(ctx, [O, [320, yy]], alfaRenk(c, 0.75), 2.4, { oran: z }); if (z > 0.95) kalem(ctx, [[327, yy - k], [327, yy + k]], c, 7); }; I(200, u ? TC.cizgi : KIR, 6); if (!u) for (const q of [-120, -60, 60, 120]) I(200 + q, KIR, 5); else for (const s of [-1, 1]) [MRR, MAV, YES, SAR, KIR].forEach((c, i) => I(200 + s * (58 + 13 * i), c)); m(ctx, 1, "kırınım ağı", 120, 304, TC.cizgi, "center", 16);
  satir(ctx, e, u ? [["Beyaz ışık:", 0, 0], ["ortası beyaz,", 0, 1], ["yanlarda tayf oluşur.", TC.konum, 2.5], ["Kırmızı en dışta:", KIR, 3.5], ["dalga boyu en uzun.", KIR, 3.5]] : [["Milimetrede yüzlerce", 0, 0], ["yarık bulunur.", 0, 0], ["Tek renkli ışık", KIR, 2], ["keskin ve parlak", KIR, 2], ["noktalara ayrılır.", KIR, 2]], 352, 110);
}
