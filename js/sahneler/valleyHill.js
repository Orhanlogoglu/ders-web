// `valleyHill` sahnesi (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-24): çukurun dibinde ve tepenin üstünde normal kuvvet.
// 1000 kg'lık araç, r = 40 m, g = 10. v = 10 m/s: m·v²/r = 2500 N → çukurda N = 12 500, tepede 7500 N. v = 20 m/s: tepede N = 0; araç yoldan ayrılır.
import { TC, ok, kalem, saydam, evre, alfaRenk, kutu, disk, tebesirCiz, karistir } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "duz", duration: 4 }, { name: "cukur", duration: 7 }, { name: "tepe", duration: 7 }, { name: "sinir", duration: 7 }, { name: "ozet", duration: 5 }];
export const normal = (v, yon, r = 40, m = 1000, g = 10) => m * g + yon * m * v * v / r; // yon: çukur +1, tepe −1
const CX = 166, R = 200, U = 45 * Math.PI / 180, YK = 0.0062, CUK = 96, TEP = 380;
/** Yol: yon +1 çukur, −1 tepe; o ölçek, (x0, merkez y). a: düşeyden açı. */
const nokta = (yon, a, x = CX, o = 1) => [x + R * o * Math.sin(a), (yon > 0 ? CUK : TEP) + yon * R * o * Math.cos(a)];
function yol(ctx, yon) { kalem(ctx, Array.from({ length: 41 }, (_, i) => nokta(yon, -U + U * i / 20)), TC.cizgi, 3); kalem(ctx, Array.from({ length: 41 }, (_, i) => { const a = -U + U * i / 20, q = R + yon * 9; return [CX + q * Math.sin(a), (yon > 0 ? CUK : TEP) + yon * q * Math.cos(a)]; }), TC.soluk, 1.3); }
export function araba(ctx, x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); kutu(ctx, -26, -26, 52, 17, { r: 5, dolgu: TC.alt }); kutu(ctx, -15, -39, 30, 14, { r: 5, dolgu: TC.alt }); for (const k of [-15, 15]) { disk(ctx, k, -7, 7, TC.alt); ctx.beginPath(); ctx.arc(k, -7, 7, 0, 7); tebesirCiz(ctx, TC.cizgi, 2); } ctx.restore(); }
function kuvvetler(ctx, x, y, N, g) { if (g < 0.03) return; ok(ctx, x - 38, y - 20, x - 38, y - 20 + YK * 1e4 * g, TC.kuvvet, 4.6); if (N > 200) ok(ctx, x + 38, y - 4, x + 38, y - 4 - YK * N * g, TC.hiz, 4.6); saydam(ctx, g, () => { etik(ctx, "*m*·*g*", x - 66, y + 14, { renk: TC.kuvvet }); etik(ctx, N > 200 ? "*N*" : "*N* = 0", x + (N > 200 ? 56 : 66), y - 46, { renk: TC.hiz }); }); }
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 344, y, { renk, ag: 700 }));
  const yaricap = (yon) => { const c = yon > 0 ? CUK : TEP; kalem(ctx, [[CX, c], nokta(yon, 0)], alfaRenk(TC.konum, 0.6), 1.4, { kesik: [6, 6] }); disk(ctx, CX, c, 4, TC.konum); };
  if (f === "duz") {
    const x = karistir(60, CX, e(0, 0.6)); kalem(ctx, [[20, 240], [320, 240]], TC.cizgi, 3); araba(ctx, x, 240, 0); kuvvetler(ctx, x, 240, 1e4, 1);
    sag(1, "1000 kg,  *v* = 10 m/s", 110); sag(e(0.3, 0.5), "Düz yolda ivme yok:", 170); sag(e(0.45, 0.65), "*N* = *m*·*g* = 10 000 N", 206, TC.hiz);
  } else if (f === "cukur" || f === "tepe") {
    const yon = f === "cukur" ? 1 : -1, a = -U * (1 - Math.min(p / 0.35, 1)), [x, y] = nokta(yon, a), g = e(0.36, 0.46), N = normal(10, yon); yol(ctx, yon); yaricap(yon); araba(ctx, x, y, -yon * a); kuvvetler(ctx, x, y, N, g);
    saydam(ctx, g, () => { ok(ctx, 300, yon > 0 ? 200 : 250, 300, yon > 0 ? 140 : 310, TC.ivme, 4); etik(ctx, "*a*ₘ", 318, yon > 0 ? 166 : 284, { renk: TC.ivme }); });
    sag(1, "*r* = 40 m,  *v* = 10 m/s", 104); sag(e(0.38, 0.48), yon > 0 ? "Merkez yukarıda" : "Merkez aşağıda", 150, TC.ivme); sag(e(0.5, 0.6), yon > 0 ? "*N* − *m*·*g* = *m*·*v*² / *r*" : "*m*·*g* − *N* = *m*·*v*² / *r*", 196); sag(e(0.62, 0.72), "*m*·*v*² / *r* = 2500 N", 232); sag(e(0.74, 0.84), yon > 0 ? "*N* = 12 500 N" : "*N* = 7500 N", 278, TC.hiz); sag(e(0.86, 0.95), yon > 0 ? "ağırlıktan büyük" : "ağırlıktan küçük", 312, TC.hiz);
  } else if (f === "sinir") {
    yol(ctx, -1); yaricap(-1); const s = 92 * e(0.6, 0.95), [x0, y0] = nokta(-1, 0), x = x0 + s, y = y0 + s * s / (2 * R); if (s > 2) kalem(ctx, Array.from({ length: 21 }, (_, i) => { const q = s * i / 20; return [x0 + q, y0 + q * q / (2 * R) - 7]; }), alfaRenk(TC.konum, 0.7), 1.8, { kesik: [6, 5] });
    araba(ctx, x, y, Math.atan(s / R)); if (s < 2) kuvvetler(ctx, x, y, 0, e(0.05, 0.2)); ok(ctx, x + 30, y - 18, x + 84, y - 18 + 54 * s / R, TC.hiz, 4);
    sag(1, "Tepede *N* = 0 olursa", 104, TC.hiz); sag(e(0.15, 0.27), "*m*·*g* = *m*·*v*² / *r*", 150); sag(e(0.3, 0.42), "*v*² = *g*·*r* = 400", 186); sag(e(0.44, 0.55), "*v* = 20 m/s", 222, TC.hiz); sag(e(0.62, 0.74), "Temas biter: araç", 276, TC.konum); sag(e(0.62, 0.74), "atılan cisim gibi gider.", 306, TC.konum);
  } else {
    [["çukur", 1, 12500, 96], ["düz yol", 0, 10000, 292], ["tepe", -1, 7500, 488]].forEach(([ad, yon, N, x], i) => { const g = e(0.05 + 0.25 * i, 0.25 + 0.25 * i), Y = 230; saydam(ctx, g, () => { kalem(ctx, Array.from({ length: 21 }, (_, k) => { const q = -80 + 8 * k; return [x + q, Y - yon * q * q / 130]; }), TC.cizgi, 3); araba(ctx, x, Y, 0); yazi(ctx, ad, x, 112, { hiza: "center", ag: 800 }); yazi(ctx, `*N* = ${N === 7500 ? "7500" : N === 1e4 ? "10 000" : "12 500"} N`, x, 330, { hiza: "center", ag: 700, renk: TC.hiz }); }); kuvvetler(ctx, x, Y, N, g); });
  }
  yazi(ctx, { duz: "Düz yol", cukur: "Çukurun dibi", tepe: "Tepenin üstü", sinir: "Daha hızlı: sınır sürat", ozet: "Aynı araç, aynı sürat" }[f], f === "ozet" ? 16 : 344, f === "ozet" ? 34 : 52, { ag: 800, boyut: 20 });
}
export const model = { normal };
