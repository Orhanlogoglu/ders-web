// `beltGears` (12. sınıf Çembersel Hareket: kayışla ve aynı milde dönen tekerler; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "kayis", duration: 9 }, { name: "mil", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "kayis") { const A = [110, 200], B = [280, 200], R = 72, r = 36, s = 95 * t, g = Math.asin((R - r) / 170); teker(ctx, ...A, R, s / R); teker(ctx, ...B, r, s / r, { n: 4, im: TC.ivme }); for (const y of [-1, 1]) kalem(ctx, [[A[0] + R * Math.sin(g), A[1] + y * R * Math.cos(g)], [B[0] + r * Math.sin(g), B[1] + y * r * Math.cos(g)]], TC.hiz, 4); ok(ctx, 160, 112, 226, 126, TC.hiz, 4); m(ctx, 1, "*v*", 200, 98, TC.hiz, "center", 19); m(ctx, 1, "2*r*", A[0], 296, TC.konum, "center"); m(ctx, 1, "*r*", B[0], 262, TC.ivme, "center"); satir(ctx, e, [["Kayış kaymıyorsa", 0, 0], ["süratler eşit:", TC.hiz, 0], ["*v* = *ω*·*r*", TC.hiz, 1.5], ["Yarıçapı küçük olan", TC.ivme, 3.5], ["2 kat hızlı döner.", TC.ivme, 3.5]], 366, 120); return; }
  const C = [180, 205], a = 1.4 * t; teker(ctx, ...C, 120, a, { dolgu: 0.06 }); teker(ctx, ...C, 60, a, { n: 0, im: TC.ivme, dolgu: 0.2 }); for (const [R, L, c] of [[120, 84, TC.konum], [60, 42, TC.ivme]]) { const x = C[0] + R * Math.cos(a), y = C[1] + R * Math.sin(a); ok(ctx, x, y, x - L * Math.sin(a), y + L * Math.cos(a), TC.hiz, 4); disk(ctx, x, y, 7, c); } satir(ctx, e, [["Aynı mile bağlı:", 0, 0], ["açısal hızlar eşit.", TC.konum, 0], ["Merkezden 2 kat uzak", 0, 3], ["nokta 2 kat süratli:", 0, 3], ["*v* = *ω*·*r*", TC.hiz, 4.5]], 366, 120);
}
