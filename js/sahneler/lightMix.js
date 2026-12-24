// `lightMix` (12. sınıf Dalgalar, Maarif: ışık renklerinin karışımı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ana", duration: 6 }, { name: "ara", duration: 8 }, { name: "tamam", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = f === "ana" ? 0 : 1, A = [[180, 150], [130, 236], [230, 236]], C = ["#FF3B30", "#30D158", "#2F6BFF"], u = f === "ana" ? 1.35 : f === "ara" ? 1.35 - 0.45 * e(0.05, 0.35) : 0.9; ctx.save(); ctx.globalCompositeOperation = "screen"; A.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(180 + (x - 180) * u, 206 + (y - 206) * u, f === "ana" ? 48 : 66, 0, 7); ctx.fillStyle = C[i]; ctx.fill(); }); ctx.restore(); const g = f === "ana" ? 0 : f === "ara" ? e(0.4, 0.6) : 1; m(ctx, 1, "kırmızı", 180, u > 1 ? 72 : 70, KIR, "center", 16); m(ctx, 1, "yeşil", 50, 316, YES, "center", 16); m(ctx, 1, "mavi", 312, 316, MAV, "center", 16); if (g) { m(ctx, g, "sarı", 92, 160, SAR, "center", 16); m(ctx, g, "macenta", 288, 160, "#FF8BF0", "center", 16); m(ctx, g, "cam göbeği", 180, 336, TC.hiz, "center", 16); }
  satir(ctx, e, { ana: [["Ana ışık renkleri:", 0, 0], ["kırmızı", KIR, 1], ["yeşil", YES, 1.6], ["mavi", MAV, 2.2]], ara: [["Ara renkler:", 0, 0], ["kırmızı + yeşil = sarı", SAR, 2.5], ["kırmızı + mavi", "#FF8BF0", 3.4], ["= macenta", "#FF8BF0", 3.4], ["yeşil + mavi", TC.hiz, 4.3], ["= cam göbeği", TC.hiz, 4.3]], tamam: [["Üçü birden: beyaz", 0, 0], ["Beyazı veren iki renk", TC.konum, 1.5], ["tamamlayıcıdır:", TC.konum, 1.5], ["sarı + mavi", 0, 3], ["macenta + yeşil", 0, 3.6], ["cam göbeği + kırmızı", 0, 4.2]] }[f], 372, 104);
}
