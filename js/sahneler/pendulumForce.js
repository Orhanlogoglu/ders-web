// `pendulumForce` (12. sınıf Madde ve Doğası, Maarif: basit sarkaçta geri çağırıcı kuvvet; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "bilesen", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const a = 0.5 * Math.cos(sn * 1.8), L = 180, O = [180, 80], B = [O[0] + L * Math.sin(a), O[1] + L * Math.cos(a)], k = 74; kalem(ctx, [[130, 80], [230, 80]], TC.cizgi, 5); kalem(ctx, [O, [180, 290]], TC.soluk, 1.8, { kesik: [6, 6] }); kalem(ctx, elips(180, 80, L, L, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5), alfaRenk(TC.soluk, 0.7), 1.8, { kesik: [5, 6] }); kalem(ctx, [O, B], TC.cizgi, 2.8); disk(ctx, ...B, 14, TC.konum); ok(ctx, B[0], B[1], B[0], B[1] + k, TC.kuvvet, 4); m(ctx, 1, "*m*·*g*", B[0] + (a > 0 ? 10 : -10), B[1] + k - 8, TC.kuvvet, a > 0 ? "left" : "right", 17); const s = -Math.sin(a) * k * 1.6; if (Math.abs(s) > 9) ok(ctx, B[0], B[1], B[0] + s * Math.cos(a), B[1] - s * Math.sin(a), YESIL, 4.6); m(ctx, 1, "O", 180, 306, TC.soluk, "center", 16);
  satir(ctx, e, [["Ağırlığın ipe dik", YESIL, 0], ["bileşeni cismi O'ya", YESIL, 0], ["geri çeker.", YESIL, 0], ["O noktasında bu", 0, 3], ["bileşen sıfırdır.", 0, 3], ["Küçük açılarda geçerli.", TC.soluk, 5]], 352, 116);
}
