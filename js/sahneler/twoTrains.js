// `twoTrains` (9. sınıf Hareket ve Hareket Türleri: neye göre hareket; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "peron", duration: 8 }, { name: "tren", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "tren", d = 150 * p, kay = T ? d : 0; const pencere = (x, y, n, r) => { for (let i = 0; i < n; i++) kutucuk(ctx, x + 40 * i, y, 26, 18, r, 0.3, 1.6); }; ctx.save(); ctx.beginPath(); ctx.rect(20, 60, 545, 250); ctx.clip(); const x1 = 60 + d - kay, x2 = 150 - kay; kutucuk(ctx, x1, 86, 330, 56, TC.konum, 0.2, 3); pencere(x1 + 14, 98, 8, TC.konum); kutucuk(ctx, x2, 176, 300, 56, TC.hiz, 0.2, 3); pencere(x2 + 14, 188, 7, TC.hiz); disk(ctx, x2 + 147, 196, 7, TC.kuvvet); kutucuk(ctx, -300 - kay, 270, 1400, 24, TC.soluk, 0.3, 2); for (let i = -6; i < 24; i++) kalem(ctx, [[i * 44 - kay, 270], [i * 44 - kay, 294]], TC.soluk, 1.6); insan(ctx, 470 - kay, 270, { renk: TC.ivme }); ctx.restore(); if (!T) ok(ctx, Math.min(x1 + 336, 500), 114, Math.min(x1 + 382, 546), 114, TC.konum, 5); else { ok(ctx, 100, 204, 54, 204, TC.hiz, 5); ok(ctx, 100, 316, 54, 316, TC.soluk, 5); } m(ctx, 1, T ? "Sarı trenden bakınca: mavi tren ve peron geri gidiyor" : "Perondan bakınca: sarı tren gidiyor, mavi tren duruyor", 292, 344, TC.cizgi, "center");
}
