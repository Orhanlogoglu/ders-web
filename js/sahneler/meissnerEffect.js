// `meissnerEffect` (12. sınıf Madde ve Doğası, Maarif: Meissner olayı; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "ilik", duration: 6 }, { name: "soguk", duration: 7 }, { name: "asili", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "asili") { const y = 178 + 4 * Math.sin(sn * 2.2), a = 34 * Math.cos(sn * 1.6); kutucuk(ctx, 90, 250, 180, 34, TC.hiz, 0.45, 3); m(ctx, 1, "süper iletken", 180, 304, TC.hiz, "center", 16); kutucuk(ctx, 180 - 40, y - 14, 40, 28, TC.kuvvet, 0.6, 2.6); kutucuk(ctx, 180, y - 14, 40, 28, MAV, 0.6, 2.6); yazi(ctx, "N", 160, y, { hiza: "center", boyut: 16, ag: 700 }); yazi(ctx, "S", 200, y, { hiza: "center", boyut: 16, ag: 700 }); ok(ctx, 180, y - 16, 180, y - 64, YESIL, 4); ok(ctx, 180, y + 16, 180, y + 62, TC.kuvvet, 4); m(ctx, 1, "itme", 192, y - 52, YESIL, "left", 16); m(ctx, 1, "ağırlık", 192, y + 50, TC.kuvvet, "left", 16); for (let i = 0; i < 5; i++) { const q = (sn * 0.3 + i / 5) % 1; saydam(ctx, 0.5 * (1 - q), () => disk(ctx, 90 + 45 * i, 246 - 26 * q, 8, TC.cizgi)); } }
  else { const z = f === "soguk" ? e(0.1, 0.5) : 0, R = 58; for (let i = -4; i <= 4; i++) { const x0 = 180 + 30 * i, s = i === 0 ? 0 : Math.sign(i); kalem(ctx, Array.from({ length: 41 }, (_, k) => { const y = 330 - 6.2 * k, d = Math.abs(y - 205) / R, it = z * s * Math.max(0, (R + 12 + 5 * Math.abs(i)) - Math.abs(30 * i)) * Math.exp(-d * d * 0.75); return [x0 + it, y]; }), i === 0 ? alfaRenk(TC.konum, 1 - z) : TC.konum, 2.6); } ctx.beginPath(); ctx.arc(180, 205, R, 0, 7); ctx.fillStyle = alfaRenk(z > 0.5 ? TC.hiz : TUR, 0.35); ctx.fill(); daire(ctx, 180, 205, R, z > 0.5 ? TC.hiz : TUR, 3.4); m(ctx, 1, z > 0.5 ? "soğuk" : "ılık", 180, 205, TC.cizgi, "center", 17); }
  satir(ctx, e, { ilik: [["Kritik sıcaklığın", TUR, 0], ["üstünde manyetik alan", TUR, 0], ["maddenin içinden", 0, 0], ["geçer.", 0, 0]], soguk: [["Kritik sıcaklığın altında", TC.hiz, 0], ["alan içeri giremez.", TC.hiz, 0], ["Çizgiler çevresinden", 0, 2.5], ["dolanır.", 0, 2.5], ["Meissner olayı", YESIL, 4]], asili: [["Süper iletken mıknatısı", TC.hiz, 0], ["iter.", TC.hiz, 0], ["İtme ağırlığı dengeler:", YESIL, 2.5], ["mıknatıs havada", YESIL, 2.5], ["asılı kalır.", YESIL, 2.5]] }[f], 352, 110);
}
