// `siSeven` (9. sınıf Temel ve Türetilmiş Nicelikler: yedi temel nicelik; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "dort", duration: 9 }, { name: "uc", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const L = [["cetvel", "uzunluk", "metre (m)"], ["terazi", "kütle", "kilogram (kg)"], ["saat", "zaman", "saniye (s)"], ["termometre", "sıcaklık", "kelvin (K)"], ["devre", "elektrik akımı", "amper (A)"], ["mol", "madde miktarı", "mol (mol)"], ["mum", "ışık şiddeti", "kandela (cd)"]], U = f === "uc"; L.forEach(([r, ad, br], i) => { const b1 = i > 3; if (b1 && !U) return; const n = b1 ? i - 4 : i, X = b1 ? 112 + 180 * n : 78 + 143 * n, Y = b1 ? 246 : 84, g = b1 === U ? e(0.2 * n, 0.2 * n + 0.14) : 1; saydam(ctx, g, () => resim(ctx, r, X, Y, 7 * p, 0.66)); m(ctx, g, ad, X, Y + 52, TC.konum, "center", 17); m(ctx, g, br, X, Y + 76, TC.hiz, "center", 16); }); m(ctx, U ? e(0.75, 0.9) : 0, "Öbür bütün birimler bu yedisinden kurulur", 292, 356, TC.cizgi, "center");
}
