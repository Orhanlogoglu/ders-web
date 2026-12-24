// `perpetualWheel` (12. sınıf Enerji, Maarif: devridaim makinesi neden çalışmaz; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { yigin } from "./_enerjiMavi.js";
export const fazlar = [{ name: "cark", duration: 11 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [180, 190], a = 7 * (1 - Math.exp(-3.4 * p)); daire(ctx, ...C, 112, TC.cizgi, 3.4); disk(ctx, ...C, 7, TC.cizgi); for (let i = 0; i < 8; i++) { const u = a + PI2 * i / 8, sag = Math.cos(u) > 0, r = sag ? 96 : 62; kalem(ctx, [C, [C[0] + 112 * Math.cos(u), C[1] + 112 * Math.sin(u)]], TC.soluk, 2); kure(ctx, C[0] + r * Math.cos(u), C[1] + r * Math.sin(u), 11, TC.konum, 0.6); } const E = Math.exp(-6.8 * p); yigin(ctx, 50, 340, 260, 24, 1, [[E, TC.hiz], [1 - E, TC.ivme]]); m(ctx, 1, "hareket", 50, 324, TC.hiz, "left", 16); m(ctx, 1, "ısı", 310, 324, TC.ivme, "right", 16);
  satir(ctx, e, [["\"Kendi kendine", 0, 0], ["sonsuza dek döner\"", 0, 0], ["Mil ve hava enerjiyi", TC.ivme, 2.5], ["ısıya dönüştürür.", TC.ivme, 2.5], ["Yavaşlar ve durur.", TC.kuvvet, 4.2], ["Yoktan enerji çıkmaz.", YESIL, 5.4]], 350, 100);
}
