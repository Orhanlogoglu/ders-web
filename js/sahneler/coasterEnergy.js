// `coasterEnergy` (12. sınıf Enerji, Maarif: hız treninde enerji; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
export const fazlar = [{ name: "in", duration: 9 }, { name: "tepe", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = (x) => 20 * (x < 0.1 ? 1 : 0) + (x >= 0.1 && x < 0.45 ? 10 + 10 * Math.cos(Math.PI * (x - 0.1) / 0.35) : 0) + (x >= 0.45 && x < 0.75 ? 7.5 - 7.5 * Math.cos(Math.PI * (x - 0.45) / 0.3) : 0) + (x >= 0.75 ? 12.5 + 2.5 * Math.cos(Math.PI * (x - 0.75) / 0.25) : 0), X = (x) => 30 + 320 * x, Yh = (h) => 310 - 11 * h; kalem(ctx, Array.from({ length: 81 }, (_, i) => [X(i / 80), Yh(H(i / 80))]), TC.cizgi, 3.6); for (const q of [0.05, 0.28, 0.6, 0.75, 0.95]) kalem(ctx, [[X(q), Yh(H(q))], [X(q), 316]], alfaRenk(TC.cizgi, 0.35), 2); toprak(ctx, 14, 356, 318);
  const N = 60, sureler = []; let T = 0; for (let i = 0; i <= N; i++) { const x = 0.08 + 0.67 * i / N; sureler.push(T); T += 1 / Math.sqrt(20.6 - H(x)); } const hedef = f === "in" ? sureler[33] * Math.min(p / 0.7, 1) : sureler[33] + (sureler[N] - sureler[33]) * Math.min(p / 0.6, 1); let j = 0; while (j < N && sureler[j + 1] <= hedef) j++; const x = 0.08 + 0.67 * (j + (j < N ? (hedef - sureler[j]) / (sureler[j + 1] - sureler[j]) : 0)) / N, hh = H(x); kutucuk(ctx, X(x) - 15, Yh(hh) - 24, 30, 18, TC.hiz, 0.5, 2.4); m(ctx, 1, `${ond(Math.sqrt(Math.max(0, 20 * (20 - hh))))} m/s`, X(x), Yh(hh) - (hh < 4 ? 60 : 36), TC.hiz, "center", 17); kalem(ctx, [[30, Yh(20)], [350, Yh(20)]], TC.konum, 1.8, { kesik: [6, 6] }); m(ctx, 1, "20 m", 330, Yh(20) - 14, TC.konum, "center", 16); m(ctx, 1, "15 m", X(0.75), Yh(15) - 20 - 44 * (x > 0.6 ? 1 : 0), TC.konum, "center", 16);
  satir(ctx, e, f === "in" ? [["Durgun başladı,", 0, 0], ["sürtünme yok.", 0, 0], ["*m*·*g*·20 = ½·*m*·*v*²", YESIL, 3], ["En altta 20 m/s", TC.hiz, 4.6]] : [["15 m'lik tepede", 0, 0], ["5 m'lik fark hızdır:", 0, 1], ["*v*² = 2 · 10 · 5", TC.hiz, 3.5], ["*v* = 10 m/s", TC.hiz, 4.4], ["20 m'den yükseğe", TC.kuvvet, 5.2], ["asla çıkamaz.", TC.kuvvet, 5.2]], 376, 100);
}
