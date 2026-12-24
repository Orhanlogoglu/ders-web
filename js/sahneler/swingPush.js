// `swingPush` (10. sınıf Rezonans ve Deprem: salıncakta rezonans; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
export const fazlar = [{ name: "uyumsuz", duration: 9 }, { name: "uyumlu", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const U = f === "uyumlu", X = 190, Y = 52, L = 200, n = 5, A = (q) => (U ? 0.07 + 0.46 * q : 0.05 + 0.1 * Math.abs(Math.sin(PI2 * 1.3 * q))), a = -A(p) * Math.cos(PI2 * n * p), x = X + L * Math.sin(a), y = Y + L * Math.cos(a), it = U ? (n * p) % 1 < 0.2 && p < 0.99 : [0.04, 0.17, 0.39, 0.52, 0.8].some((q) => p > q && p < q + 0.04); kalem(ctx, [[110, 300], [X - 30, 44], [X + 30, 44], [270, 300]], TC.soluk, 3); kalem(ctx, [[X, Y], [x, y]], TC.cizgi, 2.4); kalem(ctx, [[x - 18 * Math.cos(a), y + 18 * Math.sin(a)], [x + 18 * Math.cos(a), y - 18 * Math.sin(a)]], TC.ivme, 5); disk(ctx, x - 40 * Math.sin(a), y - 40 * Math.cos(a), 10, TC.konum); kalem(ctx, [[x, y], [x - 30 * Math.sin(a), y - 30 * Math.cos(a)]], TC.konum, 4); toprak(ctx, 20, 350, 300); insan(ctx, 46, 300, { renk: TC.hiz, yon: 1 }); if (it) ok(ctx, 62, 236, 104, 236, TC.kuvvet, 4); const G = grafik(ctx, { x: 390, y: 236, w: 160, h: 80 }, { x: [0, 1], y: [0, 0.6], xs: [], ys: [], yAd: "genlik", xAd: "zaman", renk: TC.kuvvet }); G.egri(A, 0, Math.max(p, 0.01), TC.kuvvet, 3); satir(ctx, e, U ? [["Her dönüşte itiliyor:", TC.kuvvet, 0], ["*f* = *f*₀", TC.konum, 2], ["Küçük itişler", 0, 4], ["birikir: rezonans.", 0, 4]] : [["Rastgele itişler,", TC.kuvvet, 0], ["*f* ≠ *f*₀", TC.konum, 2], ["Bazısı hızlandırır,", 0, 4], ["bazısı yavaşlatır.", 0, 4]]);
}
