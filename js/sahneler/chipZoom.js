// `chipZoom` (12. sınıf Madde ve Doğası, Maarif: bütünleşik devre; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "cip", duration: 6 }, { name: "icerik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const z = f === "icerik" ? e(0.05, 0.4) : 0; if (z < 0.5) { kutucuk(ctx, 100, 120, 160, 160, "#0B2347", 0.8, 3.4); for (let i = 0; i < 6; i++) for (const s of [0, 1]) { kalem(ctx, [[s ? 260 : 100, 138 + 25 * i], [s ? 286 : 74, 138 + 25 * i]], TC.konum, 4); kalem(ctx, [[118 + 25 * i, s ? 280 : 120], [118 + 25 * i, s ? 306 : 94]], TC.konum, 4); } m(ctx, 1, "çip", 180, 200, TC.cizgi, "center", 24); } else { kutucuk(ctx, 30, 80, 300, 250, "#0B2347", 0.6, 3); for (let i = 0; i < 20; i++) { const x = 60 + 60 * (i % 5), y = 112 + 60 * Math.floor(i / 5), v = Math.sin(i * 7.3 + Math.floor(sn * 4) * 2.1) > 0; kutucuk(ctx, x - 14, y - 14, 28, 28, v ? YESIL : TC.soluk, v ? 0.6 : 0.15, 2); yazi(ctx, v ? "1" : "0", x, y + 1, { hiza: "center", boyut: 16, ag: 700 }); if (i % 5 < 4) kalem(ctx, [[x + 14, y], [x + 46, y]], TC.konum, 1.8); if (i < 15) kalem(ctx, [[x, y + 14], [x, y + 46]], TC.konum, 1.8); } }
  satir(ctx, e, z >= 0.5 || f === "icerik" ? [["Her kutu bir transistör:", 0, 1], ["açık (1) ya da", YESIL, 1], ["kapalı (0).", TC.soluk, 1], ["Tırnak büyüklüğünde", TC.konum, 4], ["bir çipte milyarlarca", TC.konum, 4], ["transistör vardır.", TC.konum, 4]] : [["Bütünleşik (entegre)", TC.konum, 0], ["devre: transistör, diyot", 0, 1], ["ve dirençler tek bir", 0, 1], ["silisyum parçasında.", 0, 1]], 354, 104);
}
