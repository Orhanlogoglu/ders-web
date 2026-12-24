// `fusionJoin` (12. sınıf Madde ve Doğası, Maarif: füzyon; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "birles", duration: 7 }, { name: "gunes", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  if (f === "birles") { const u = Math.min(1, p / 0.4), k = Math.max(0, (p - 0.45) / 0.55), n = (x, y, q) => top(ctx, x, y, 15, q ? TC.kuvvet : TC.soluk, q ? "p" : "n", 15); if (p < 0.45) { const a = 40 + 100 * u, b = 320 - 100 * u; n(a, 190, 1); n(a + 24, 204, 0); n(b, 188, 1); n(b - 22, 204, 0); n(b - 2, 214, 0); m(ctx, 1, "döteryum", a + 12, 250, TC.hiz, "center", 16); m(ctx, 1, "trityum", b - 6, 260, TUR, "center", 16); } else { n(168, 186, 1); n(192, 190, 0); n(170, 210, 0); n(194, 214, 1); top(ctx, 210 + 120 * k, 180 - 80 * k, 12, YES, "n", 13); m(ctx, 1, "helyum", 180, 252, YESIL, "center", 17); m(ctx, 1, "enerji!", 180, 316, GUNES, "center", 20); for (let i = 0; i < 8; i++) { const a = (PI2 * i) / 8; kalem(ctx, [[181 + 40 * Math.cos(a), 200 + 40 * Math.sin(a)], [181 + (44 + 26 * k) * Math.cos(a), 200 + (44 + 26 * k) * Math.sin(a)]], alfaRenk(GUNES, 1 - 0.7 * k), 3); } } }
  else { ctx.beginPath(); ctx.arc(180, 200, 100, 0, 7); ctx.fillStyle = alfaRenk(GUNES, 0.35); ctx.fill(); daire(ctx, 180, 200, 100, GUNES, 4); ctx.beginPath(); ctx.arc(180, 200, 36 + 3 * Math.sin(sn * 4), 0, 7); ctx.fillStyle = alfaRenk(TUR, 0.8); ctx.fill(); m(ctx, 1, "çekirdek", 180, 200, "#0B2347", "center", 14); for (let i = 0; i < 8; i++) { const a = (PI2 * i) / 8, k = (sn * 0.3 + i / 8) % 1, r = 40 + 80 * k; saydam(ctx, 1 - k, () => ok(ctx, 180 + r * Math.cos(a), 200 + r * Math.sin(a), 180 + (r + 18) * Math.cos(a), 200 + (r + 18) * Math.sin(a), GUNES, 3)); } }
  satir(ctx, e, f === "birles" ? [["Hafif çekirdekler", TC.hiz, 0], ["birleşir: helyum oluşur.", YESIL, 0], ["Bunun için çok yüksek", 0, 3], ["sıcaklık gerekir.", 0, 3]] : [["Güneş'in enerjisi", GUNES, 0], ["füzyondan gelir.", GUNES, 0], ["Merkezi 15 milyon °C.", TUR, 2], ["Yeryüzünde füzyon", 0, 4], ["santrali için çalışmalar", 0, 4], ["sürüyor.", 0, 4]], 356, 116);
}
