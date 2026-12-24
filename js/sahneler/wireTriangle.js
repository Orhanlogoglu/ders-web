// `wireTriangle` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): aynı düzlemde kesişen (değmeyen) düz teller: üçgenin ve dikdörtgenin ortasındaki bileşke alan. B = 20·I/d (μT, cm).
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "ucgen", duration: 8 }, { name: "ters", duration: 6 }, { name: "dikdortgen", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = f === "dikdortgen", P = D ? [185, 200] : [175, 215], T = D ? [[90, 60, -1, 1.5], [-90, 60, 1, 1.5], [180, 90, -1, 1], [0, 90, -1, 1]] : [[30, 68, 1, 1], [150, 68, 1, 1], [-90, 68, f === "ters" ? 1 - 2 * e(0.08, 0.2) : 1, 1]];
  T.forEach(([n, d, y, g], i) => { const a = n * Math.PI / 180, N = [Math.cos(a), -Math.sin(a)], t = [-Math.sin(a), -Math.cos(a)], C = [P[0] + d * N[0], P[1] + d * N[1]], L = D ? (i < 2 ? 135 : 105) : 152, q = (s) => [C[0] + t[0] * s, C[1] + t[1] * s], v = f === "ters" ? 1 : e(0.02 + 0.06 * i, 0.12 + 0.06 * i); saydam(ctx, v, () => { ctx.save(); ctx.strokeStyle = TC.alt; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(...q(-L)); ctx.lineTo(...q(L)); ctx.stroke(); ctx.restore(); kalem(ctx, [q(-L), q(L)], TC.cizgi, 3.4); if (Math.abs(y) > 0.1) ok(ctx, ...q(-24 * y), ...q(24 * y), AKIM, 5); yazi(ctx, D ? "3 A" : "2 A", C[0] + N[0] * (D ? 26 : 28), C[1] + N[1] * (D && i > 1 ? 34 : 24), { hiza: "center", renk: AKIM, ag: 700, boyut: 17 }); });
    const k = f === "ters" ? 1 : e(0.3 + 0.1 * i, 0.4 + 0.1 * i); saydam(ctx, k, () => { kalem(ctx, [P, C], alfaRenk(TC.cizgi, 0.45), 1.4, { kesik: [5, 5] }); const s = D ? [-1, 1, -1, -1][i] : y > 0 ? 1 : -1; sayfaSimge(ctx, P[0] + N[0] * d * 0.6, P[1] + N[1] * d * 0.6, s, { r: 9 * g ** 0.5 + 1, dolgu: true }); }); });
  disk(ctx, ...P, 4.5, TC.cizgi); const s = e(0.72, 0.84); if (s > 0) saydam(ctx, s, () => sayfaSimge(ctx, ...P, D ? -1 : 1, { r: f === "ucgen" ? 20 : D ? 17 : 12, renk: KUVVET, dolgu: true }));
  satir(ctx, p, f === "ucgen" ? [["Üç tel, aynı akım", AKIM, 0], ["Uzaklıklar 2 cm", 0, 1], ["20 · 2 / 2 = 20 μT", ALAN, 2], ["Üçü de ⊙:", 0, 4], ["20 + 20 + 20", ALAN, 5], ["= 60 μT ⊙", KUVVET, 5]] : f === "ters" ? [["Alttaki tel ters", AKIM, 0], ["çevrildi: alanı ⊗", AKIM, 0], ["20 + 20 − 20", ALAN, 4], ["= 20 μT ⊙", KUVVET, 5]] : [["Üst: 2 cm, 30 μT ⊗", ALAN, 2], ["Alt: 2 cm, 30 μT ⊙", ALAN, 3], ["Bu ikisi götürür.", 0, 3], ["Sol: 3 cm, 20 μT ⊗", ALAN, 4], ["Sağ: 3 cm, 20 μT ⊗", ALAN, 5], ["*B* = 40 μT ⊗", KUVVET, 6]], 372, 84); m(ctx, 1, "Teller kesişir ama değmez", 175, 374, TC.soluk, "center", 16);
}
