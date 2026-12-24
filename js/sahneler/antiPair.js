// `antiPair` (12. sınıf Madde ve Doğası, Maarif: madde ve antimadde; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "cift", duration: 6 }, { name: "yok", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "cift") [["elektron", "−", TC.konum, 110], ["pozitron", "+", TC.kuvvet, 250]].forEach(([a, s, c, x], i) => { const z = e(0.05 + 0.25 * i, 0.3 + 0.25 * i); saydam(ctx, z, () => { top(ctx, x, 190, 36, c, s, 34); yazi(ctx, a, x, 254, { hiza: "center", renk: c, boyut: 18, ag: 700 }); yazi(ctx, i ? "yükü +*e*" : "yükü −*e*", x, 282, { hiza: "center", boyut: 16, ag: 700 }); }); });
  else { const u = Math.min(1, p / 0.4); if (u < 1) { top(ctx, 40 + 122 * u, 200, 18, TC.konum, "−", 22); top(ctx, 320 - 122 * u, 200, 18, TC.kuvvet, "+", 20); } else { const k = (p - 0.4) / 0.6; for (const s of [-1, 1]) sin(ctx, 180 + s * (20 + 90 * k) - 34, 180 + s * (20 + 90 * k) + 34, 200, 12, 17, sn * 2, MOR, 3.4); for (let i = 0; i < 10; i++) { const a = (PI2 * i) / 10; kalem(ctx, [[180 + 14 * Math.cos(a), 200 + 14 * Math.sin(a)], [180 + (20 + 30 * k) * Math.cos(a), 200 + (20 + 30 * k) * Math.sin(a)]], alfaRenk(GUNES, 1 - k), 3); } m(ctx, 1, "gama", 90, 240, MOR, "center", 16); m(ctx, 1, "gama", 270, 240, MOR, "center", 16); } }
  satir(ctx, e, f === "cift" ? [["Her parçacığın bir", 0, 0], ["karşıt parçacığı vardır.", 0, 0], ["Kütleleri aynı,", YESIL, 2.5], ["yükleri zıttır.", YESIL, 2.5]] : [["Karşılaşınca ikisi de", TC.konum, 0], ["yok olur.", TC.konum, 0], ["Kütleleri iki gama", MOR, 3], ["fotonunun enerjisine", MOR, 3], ["dönüşür.", MOR, 3]], 352, 116);
}
