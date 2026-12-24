// `radarSweep` (12. sınıf Dalgalar, Maarif: radar; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "uzaklik", duration: 8 }, { name: "hiz", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  toprak(ctx, 14, 346, 330); kalem(ctx, [[60, 330], [60, 280]], TC.cizgi, 4); yayC(ctx, 74, 262, 26, 2, 4.6, TC.cizgi, 4); const P = f === "hiz" ? [300 - 12 * sn, 130] : [290, 130], U = [[-28, 0], [22, 0], [30, -5], [22, -9], [-20, -9], [-30, -20], [-34, -20], [-28, 0]].map(([a, c]) => [P[0] - a, P[1] + c]); dolu(ctx, U, TC.konum, 0.4); kalem(ctx, U, TC.konum, 2.6); kalem(ctx, [[P[0] + 6, P[1]], [P[0] + 20, P[1] + 14], [P[0] - 6, P[1]]], TC.konum, 2.4); const a = Math.atan2(P[1] - 262, P[0] - 74), L = Math.hypot(P[1] - 262, P[0] - 74) - 34, z = (sn * 0.4) % 1, G = z < 0.5, d = G ? 2 * z * L : (2 - 2 * z) * L; for (let i = 0; i < 4; i++) { const r = d - (G ? 1 : -1) * 13 * i; if (r > 10 && r < L + 8) yayC(ctx, G ? 74 : P[0], G ? 262 : P[1], G ? r + 14 : L - r + 14, (G ? a : a + Math.PI) - 0.28, (G ? a : a + Math.PI) + 0.28, G ? TC.hiz : TC.kuvvet, 3); }
  satir(ctx, e, f === "uzaklik" ? [["Radar mikrodalga", TC.hiz, 0], ["gönderir.", TC.hiz, 0], ["Uçaktan yansıyan dalga", TC.kuvvet, 2], ["geri döner.", TC.kuvvet, 2], ["Dönüş süresi uzaklığı", YESIL, 4], ["verir.", YESIL, 4]] : [["Uçak yaklaşıyorsa dönen", TC.kuvvet, 0], ["dalganın frekansı artar", TC.kuvvet, 0], ["(Doppler).", TC.kuvvet, 0], ["Hız bu farktan bulunur.", YESIL, 3], ["Yağmur ve trafik radarı", 0, 4.5], ["da böyle çalışır.", 0, 4.5]], 352, 104);
}
