// `cathodeRay` (12. sınıf Madde ve Doğası, Maarif: Thomson deneyi; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "duz", duration: 5 }, { name: "sap", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const S = f === "sap", z = S ? e(0.1, 0.5) : 0; kalem(ctx, [[20, 170], [60, 150], [220, 150], [330, 100], [330, 300], [220, 250], [60, 250], [20, 230], [20, 170]], TC.cizgi, 3); kalem(ctx, [[40, 180], [40, 220]], TC.hiz, 7); m(ctx, 1, "katot", 44, 276, TC.hiz, "center", 16); kalem(ctx, [[120, 164], [200, 164]], S ? TC.kuvvet : TC.soluk, 6); kalem(ctx, [[120, 236], [200, 236]], S ? TC.hiz : TC.soluk, 6); if (S) { m(ctx, 1, "+", 160, 132, TC.kuvvet, "center", 22); m(ctx, 1, "−", 160, 268, TC.hiz, "center", 22); } const Y = (x) => 200 - z * (x < 120 ? 0 : x < 200 ? 0.0032 * (x - 120) ** 2 : 20.5 + 0.51 * (x - 200)); kalem(ctx, Array.from({ length: 58 }, (_, i) => [44 + 5 * i, Y(44 + 5 * i)]), YESIL, 3.6); for (let i = 0; i < 5; i++) { const x = 44 + ((sn * 90 + 57 * i) % 284); disk(ctx, x, Y(x), 5, TC.konum); } disk(ctx, 328, Y(328), 9, YESIL);
  satir(ctx, e, S ? [["Işın artı levhaya sapar:", TC.kuvvet, 0], ["demek ki eksi yüklü", TC.konum, 2], ["taneciklerdir.", TC.konum, 2], ["Bunlar elektrondur", YESIL, 4], ["ve her atomda vardır.", YESIL, 4]] : [["Havası boşaltılmış tüpte", 0, 0], ["katottan ışın çıkar.", 0, 0], ["Ekranda parlak bir", YESIL, 2], ["nokta görülür.", YESIL, 2]], 352, 116);
}
