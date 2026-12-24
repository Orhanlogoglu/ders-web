// `circleProjection` (12. sınıf Madde ve Doğası, Maarif: çembersel hareketin izdüşümü; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "izdusum", duration: 8 }, { name: "grafik", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const w0 = 1.5, a = w0 * sn; if (f === "izdusum") { const R = 84, O = [180, 180], x = O[0] + R * Math.cos(a), y = O[1] - R * Math.sin(a); daire(ctx, ...O, R, TC.hiz, 2.8); kalem(ctx, [O, [x, y]], TC.soluk, 2); disk(ctx, x, y, 10, TC.konum); kalem(ctx, [[x, y], [x, 306]], TC.konum, 2, { kesik: [6, 6] }); kalem(ctx, [[O[0] - R, 306], [O[0] + R, 306]], TC.cizgi, 3); disk(ctx, x, 306, 11, YESIL); yazi(ctx, "−*A*", O[0] - R, 332, { hiza: "center", boyut: 16, ag: 700 }); yazi(ctx, "O", O[0], 332, { hiza: "center", boyut: 16, ag: 700 }); yazi(ctx, "+*A*", O[0] + R, 332, { hiza: "center", boyut: 16, ag: 700 }); }
  else { const R = 60, y0 = 190, X = (t) => 130 + 24 * t; daire(ctx, 66, y0, R - 14, TC.hiz, 2.6); const q = R - 14, y = y0 - q * Math.sin(a); disk(ctx, 66 + q * Math.cos(a), y, 8, TC.konum); ok(ctx, 130, y0, 346, y0, TC.cizgi, 2); ok(ctx, 130, 290, 130, 96, TC.cizgi, 2); yazi(ctx, "*x*", 142, 92, { renk: YESIL, boyut: 18, ag: 700 }); yazi(ctx, "*t*", 340, y0 + 18, { boyut: 18, ag: 700, hiza: "center" }); kalem(ctx, Array.from({ length: 80 }, (_, i) => { const t = (Math.min(sn, 8.6) * i) / 79; return [X(t), y0 - q * Math.sin(w0 * t)]; }), YESIL, 3.6); kalem(ctx, [[66 + q * Math.cos(a), y], [X(Math.min(sn, 8.6)), y]], TC.konum, 1.6, { kesik: [5, 5] }); }
  satir(ctx, e, f === "izdusum" ? [["Nokta çemberde sabit", TC.konum, 0], ["süratle döner.", TC.konum, 0], ["Çap üzerindeki gölgesi", YESIL, 2], ["gidip gelir: basit", YESIL, 2], ["harmonik hareket.", YESIL, 2], ["Yarıçap = genlik *A*", 0, 5]] : [["Gölgenin konumu", YESIL, 0], ["zamana göre çizilirse", YESIL, 0], ["dalgalı bir eğri çıkar.", YESIL, 0], ["Bir tur = bir periyot", TC.konum, 4]], 358, 110);
}
