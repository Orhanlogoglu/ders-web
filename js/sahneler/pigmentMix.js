// `pigmentMix` (12. sınıf Dalgalar, Maarif: boya karışımı ışık karışımından farklıdır; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "boya", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const z = e(0.15, 0.5), u = 1.3 - 0.4 * z, A = [[180, 150], [130, 236], [230, 236]], C = ["#FFE500", "#00C8F0", "#F03CC8"]; ctx.save(); ctx.beginPath(); ctx.rect(30, 66, 300, 274); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.clip(); ctx.globalCompositeOperation = "multiply"; A.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(180 + (x - 180) * u, 206 + (y - 206) * u, 62, 0, 7); ctx.fillStyle = C[i]; ctx.fill(); }); ctx.restore();
  satir(ctx, e, [["Boya ışık vermez,", 0, 0], ["bazı renkleri soğurur.", 0, 0], ["Ana boyalar: sarı,", TC.konum, 2], ["cam göbeği, macenta", TC.konum, 2], ["Karıştıkça koyulaşır:", 0, 4], ["üçü birden siyah.", 0, 4]], 356, 104);
}
