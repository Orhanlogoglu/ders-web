// `solarCell` (12. sınıf Madde ve Doğası, Maarif: güneş pili; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "uret", duration: 8 }, { name: "panel", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "uret") { gunes(ctx, 50, 76, 16); kutucuk(ctx, 60, 150, 210, 40, TC.hiz, 0.25, 3); kutucuk(ctx, 60, 190, 210, 60, TC.kuvvet, 0.2, 3); m(ctx, 1, "n", 76, 170, TC.hiz, "center", 18); m(ctx, 1, "p", 76, 220, TC.kuvvet, "center", 18); for (let i = 0; i < 3; i++) { const x = 120 + 54 * i, k = (sn * 0.45 + i / 3) % 1; if (k < 0.5) sin(ctx, x - 44 + 40 * Math.max(0, 2 * k - 0.5), x - 44 + 88 * k, 92 + 90 * Math.max(0, 2 * k - 0.5), 5, 14, sn * 2, GUNES, 2.6, 92 + 196 * k); else { const u = 2 * k - 1; disk(ctx, x, 190 - 26 * u, 6, TC.konum); daire(ctx, x, 192 + 34 * u, 6, TC.kuvvet, 2.6); } } kalem(ctx, [[270, 164], [320, 164], [320, 182]], TC.cizgi, 2.8); kalem(ctx, [[320, 218], [320, 236], [270, 236]], TC.cizgi, 2.8); ampulC(ctx, 320, 200, e(0.3, 0.6)); }
  else { const n = 1 + Math.floor(e(0.05, 0.6) * 5.99); for (let i = 0; i < 6; i++) { const x = 30 + 50 * i; saydam(ctx, i < n ? 1 : 0.15, () => { kutucuk(ctx, x, 150, 42, 60, MAV, 0.4, 2.6); for (const q of [14, 28]) kalem(ctx, [[x + q, 150], [x + q, 210]], TC.cizgi, 1.6); yazi(ctx, "0,5 V", x + 21, 232, { hiza: "center", boyut: 14, ag: 700 }); }); if (i && i < n) kalem(ctx, [[x - 8, 180], [x, 180]], TC.konum, 4); } m(ctx, 1, `toplam: ${ond(0.5 * n, 1)} V`, 180, 290, TC.konum, "center", 22); }
  satir(ctx, e, f === "uret" ? [["Foton, bağdaki", GUNES, 0], ["elektronu serbest bırakır.", GUNES, 0], ["Elektron n tarafına,", TC.konum, 2.5], ["boşluk p tarafına gider.", TC.kuvvet, 2.5], ["Dış devreden akım geçer.", YESIL, 4.5]] : [["Bir hücre yaklaşık", 0, 0], ["0,5 V verir.", 0, 0], ["Hücreler seri bağlanır:", TC.konum, 2], ["gerilimler toplanır.", TC.konum, 2]], 352, 110);
}
