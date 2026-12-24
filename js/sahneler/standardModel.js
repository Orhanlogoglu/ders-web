// `standardModel` (12. sınıf Madde ve Doğası, Maarif: standart modelin parçacıkları; web'e özel, 2026-12-25).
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
export const fazlar = [{ name: "kuark", duration: 7 }, { name: "lepton", duration: 7 }, { name: "bozon", duration: 7 }, { name: "higgs", duration: 5 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = ["kuark", "lepton", "bozon", "higgs"].indexOf(f), H = (x, y, s, c, on) => saydam(ctx, on ? 1 : 0.22, () => { kutucuk(ctx, x, y, 56, 46, c, on ? 0.45 : 0.2, 2.6); yazi(ctx, s, x + 28, y + 24, { hiza: "center", boyut: 20, ag: 700 }); }); [["u", "c", "t"], ["d", "s", "b"]].forEach((R, j) => R.forEach((s, i) => H(24 + 62 * i, 92 + 52 * j, s, TC.kuvvet, K === 0))); [["*e*", "*μ*", "*τ*"], ["*ν*ₑ", "*ν*", "*ν*"]].forEach((R, j) => R.forEach((s, i) => H(24 + 62 * i, 206 + 52 * j, s, YES, K === 1))); ["g", "*γ*", "Z", "W"].forEach((s, i) => H(222, 92 + (i < 2 ? 52 * i : 114 + 52 * (i - 2)), s, MAV, K === 2)); H(284, 176, "H", GUNES, K === 3); m(ctx, K === 0 ? 1 : 0.3, "kuarklar", 24, 76, TC.kuvvet, "left", 16); m(ctx, K === 1 ? 1 : 0.3, "leptonlar", 24, 326, YES, "left", 16); m(ctx, K === 2 ? 1 : 0.3, "bozonlar", 222, 76, MAV, "left", 16);
  satir(ctx, e, { kuark: [["6 kuark", TC.kuvvet, 0], ["Proton ve nötron", 0, 1], ["u (yukarı) ve d (aşağı)", 0, 1], ["kuarklarından oluşur.", 0, 1], ["Tek başına görülmez.", 0, 3.5]], lepton: [["6 lepton", YES, 0], ["Elektron, müon, tau", 0, 1], ["ve üç nötrino.", 0, 1], ["Güçlü kuvvetten", 0, 3], ["etkilenmez.", 0, 3]], bozon: [["Kuvvet taşıyıcılar", MAV, 0], ["g: gluon, güçlü", 0, 1], ["*γ*: foton, elektrik ve", 0, 2.2], ["manyetik kuvvet", 0, 2.2], ["W, Z: zayıf", 0, 3.4]], higgs: [["Higgs bozonu", GUNES, 0], ["Temel parçacıklara", 0, 1], ["kütle kazandıran alanın", 0, 1], ["parçacığı.", 0, 1], ["2012'de CERN'de", YESIL, 3], ["gözlendi.", YESIL, 3]] }[f], 356, 110);
}
