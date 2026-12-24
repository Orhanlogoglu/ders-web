// `dopingTypes` (12. sınıf Madde ve Doğası, Maarif: katkılama; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "saf", duration: 5 }, { name: "n", duration: 7 }, { name: "p", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
const sn = p * SURE[f]; 
  const K = f; for (let i = 0; i < 9; i++) { const x = 80 + 100 * (i % 3), y = 110 + 90 * Math.floor(i / 3), o = i === 4 && K !== "saf"; for (const [a, c] of [[1, 0], [0, 1]]) { if (x + 100 * a < 300 && y + 90 * c < 320) for (const q of [-5, 5]) { const X = x + 50 * a + (c ? q : 0), Y = y + 45 * c + (a ? q : 0), bos = K === "p" && i === 4 && a && q > 0; if (bos) daire(ctx, X, Y, 6, TC.kuvvet, 2.6); else disk(ctx, X, Y, 4, TC.soluk); } } top(ctx, x, y, 19, o ? (K === "n" ? TC.konum : TC.kuvvet) : YES, o ? (K === "n" ? "P" : "B") : "Si", 17); } if (K === "n") { const u = sn * 1.1; disk(ctx, 196 + 60 * Math.sin(u), 152 + 34 * Math.sin(1.7 * u), 7, TC.hiz); }
  satir(ctx, e, { saf: [["Saf silisyum", YES, 0], ["Her atom komşularıyla", 0, 1], ["bağ kurar; serbest", 0, 1], ["elektron azdır.", 0, 1]], n: [["Fosfor katılırsa", TC.konum, 0], ["bir elektron artar,", TC.hiz, 1.5], ["serbest dolaşır.", TC.hiz, 1.5], ["n tipi yarı iletken", TC.hiz, 3.5]], p: [["Bor katılırsa", TC.kuvvet, 0], ["bir bağ eksik kalır:", TC.kuvvet, 1.5], ["boşluk.", TC.kuvvet, 1.5], ["Boşluk pozitif yük", 0, 3], ["gibi davranır.", 0, 3], ["p tipi yarı iletken", TC.kuvvet, 4.5]] }[f], 356, 108);
}
