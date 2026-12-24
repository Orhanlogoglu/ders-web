// `persistentCurrent` (12. sınıf Madde ve Doğası, Maarif: kalıcı akım; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "metal", duration: 6 }, { name: "super", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const S = f === "super", hz = S ? 1 : Math.max(0, 1 - p * 1.6), R = 88, O = [180, 200], yol = S ? sn : (p < 0.625 ? p - 0.8 * p * p : 0.3125) * SURE[f]; daire(ctx, ...O, R + 14, S ? TC.hiz : TUR, 3); daire(ctx, ...O, R - 14, S ? TC.hiz : TUR, 3); for (let i = 0; i < 10; i++) { const a = (PI2 * i) / 10 + yol * 1.3; disk(ctx, O[0] + R * Math.cos(a), O[1] + R * Math.sin(a), 7, TC.konum); if (!S && hz > 0.1) kalem(ctx, [[O[0] + (R + 22) * Math.cos(a), O[1] + (R + 22) * Math.sin(a)], [O[0] + (R + 32) * Math.cos(a), O[1] + (R + 32) * Math.sin(a)]], TC.kuvvet, 3); } m(ctx, 1, S ? "akım sürüyor" : hz > 0.05 ? "akım azalıyor" : "akım bitti", 180, 200, S ? YESIL : TC.kuvvet, "center", 17); m(ctx, 1, S ? "süper iletken halka" : "bakır halka", 180, 336, S ? TC.hiz : TUR, "center", 17);
  satir(ctx, e, S ? [["Direnç sıfırdır:", TC.hiz, 0], ["ısı kaybı olmaz.", TC.hiz, 0], ["Pil olmadan akım", YESIL, 2.5], ["yıllarca dolaşabilir.", YESIL, 2.5]] : [["Pil çıkarılınca bakır", TUR, 0], ["halkadaki akım hemen", TUR, 0], ["biter.", TUR, 0], ["Enerji ısıya dönüşür.", TC.kuvvet, 2.5]], 358, 120);
}
