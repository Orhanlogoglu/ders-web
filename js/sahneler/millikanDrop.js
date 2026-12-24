// `millikanDrop` (12. sınıf Madde ve Doğası, Maarif: Millikan deneyi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "dus", duration: 5 }, { name: "asili", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const A = f === "asili"; kalem(ctx, [[60, 110], [300, 110]], A ? TC.kuvvet : TC.soluk, 7); kalem(ctx, [[60, 300], [300, 300]], A ? TC.hiz : TC.soluk, 7); if (A) { m(ctx, 1, "+", 40, 110, TC.kuvvet, "center", 22); m(ctx, 1, "−", 40, 300, TC.hiz, "center", 22); for (let i = 0; i < 6; i++) ok(ctx, 80 + 40 * i, 122, 80 + 40 * i, 288, alfaRenk(TC.ivme, 0.35), 1.8); } const y = A ? 204 : 130 + ((sn * 34) % 150); top(ctx, 180, y, 14, SAR, "−", 18); ok(ctx, 180, y + 16, 180, y + 62, TC.kuvvet, 4); m(ctx, 1, "*m*·*g*", 192, y + 48, TC.kuvvet, "left", 17); if (A) { ok(ctx, 180, y - 16, 180, y - 62, YESIL, 4); m(ctx, 1, "*q*·*E*", 192, y - 48, YESIL, "left", 17); } for (let i = 0; i < 5; i++) if (!A) disk(ctx, 90 + 46 * i + (i > 1 ? 20 : 0), 120 + ((sn * (20 + 6 * i) + 40 * i) % 170), 4, alfaRenk(SAR, 0.6));
  satir(ctx, e, A ? [["Gerilim ayarlanınca", YESIL, 0], ["damla havada kalır:", YESIL, 0], ["*q*·*E* = *m*·*g*", YESIL, 1.2], ["Bulunan bütün yükler", TC.konum, 3.5], ["1,6·10⁻¹⁹ C'un katıdır:", TC.konum, 3.5], ["temel yük *e*.", TC.konum, 3.5]] : [["Yüklü yağ damlası", SAR, 0], ["levhaların arasında", 0, 0], ["ağırlığıyla düşer.", 0, 0]], 352, 110);
}
