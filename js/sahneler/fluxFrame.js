// `fluxFrame` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): manyetik akı Φ = B·A·N; çerçevenin alana göre duruşu; B = 0,5 T, A = 0,04 m².
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "dik", duration: 6 }, { name: "egik", duration: 6 }, { name: "paralel", duration: 6 }, { name: "sarim", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = { dik: [90, 90], egik: [90, 30], paralel: [30, 0], sarim: [0, 90] }[f], b1 = (D[0] + (D[1] - D[0]) * e(0.05, 0.35)) * Math.PI / 180, C = [180, 200], u = [92 * Math.cos(b1), -92 * Math.sin(b1)], d = [28, 26], Q = (s, t, k = 0) => [C[0] + s * u[0] + t * d[0] + k, C[1] + s * u[1] + t * d[1]], P = [Q(-1, -1), Q(1, -1), Q(1, 1), Q(-1, 1)], n = f === "sarim" ? 1 + Math.round(4 * e(0.4, 0.6)) : 1;
  for (let i = 0; i < 10; i++) { const y = 74 + 28 * i, g = Math.abs(y - C[1]) < 92 * Math.sin(b1) - 4; if (g) { ok(ctx, 24, y, 336, y, ALAN, 2.4); } else ok(ctx, 24, y, 336, y, alfaRenk(ALAN, 0.28), 1.5); } for (let k = n - 1; k >= 0; k--) { const Z = P.map(([x, y]) => [x + 7 * k, y]); ctx.save(); ctx.fillStyle = alfaRenk(TC.hiz, 0.16); ctx.beginPath(); Z.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.fill(); ctx.restore(); kalem(ctx, kapali(Z), TC.hiz, 3.4); }
  yazi(ctx, "*B*", 344, 60, { renk: ALAN, ag: 700 }); satir(ctx, p, f === "dik" ? [["Çerçeve alana dik:", 0, 1], ["en çok çizgi geçer.", ALAN, 1], ["*Φ* = *B*·*A*", TC.hiz, 3], ["0,5 · 0,04", 0, 4], ["= 0,02 Wb", TC.hiz, 4]] : f === "egik" ? [["Çerçeve eğildi:", 0, 2], ["daha az çizgi geçer.", ALAN, 2], ["Normal ile alan arası", 0, 3], ["*θ* = 60°", TC.konum, 3], ["0,02 · cos 60°", 0, 5], ["= 0,01 Wb", TC.hiz, 5]] : f === "paralel" ? [["Alana paralel:", 0, 2], ["hiç çizgi geçmez.", ALAN, 2], ["*θ* = 90°", TC.konum, 3], ["*Φ* = 0", TC.hiz, 4]] : [["*N* sarımlı bobin:", 0, 2], ["her sarımdan aynı akı.", 0, 2], ["*Φ* = *B*·*A*·*N*", TC.hiz, 4], ["*N* = 50 için", 0, 5], ["50 · 0,02 = 1 Wb", TC.hiz, 5]], 358);
}
