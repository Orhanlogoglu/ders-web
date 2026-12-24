// `steeringCouple` (12. sınıf Kuvvet ve Hareket, Maarif: kuvvet çifti; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "tek", duration: 7 }, { name: "cift", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const iki = f === "cift", k = e(0.2, 0.95), a = -(iki ? 1.5 : 0.75) * k, C = [180, 205], r = 104; daire(ctx, ...C, r, TC.cizgi, 6); daire(ctx, ...C, r - 14, TC.cizgi, 2); for (const u of [0, Math.PI, Math.PI / 2]) kalem(ctx, [C, [C[0] + (r - 14) * Math.cos(a + u), C[1] + (r - 14) * Math.sin(a + u)]], TC.cizgi, 6); kure(ctx, ...C, 20, TC.cizgi, 0.3); for (const [u, on] of [[0, 1], [Math.PI, iki]]) if (on) { const q = a + u, A = [C[0] + r * Math.cos(q), C[1] + r * Math.sin(q)], n = [Math.sin(q), -Math.cos(q)]; ok(ctx, ...A, A[0] + 62 * n[0], A[1] + 62 * n[1], TC.kuvvet, 5); disk(ctx, ...A, 8, TC.konum); m(ctx, 1, "15 N", A[0] + 78 * n[0], A[1] + 78 * n[1] - 4, TC.kuvvet, "center", 16); } kivrik(ctx, ...C, 48, -0.6, -2.4, TC.ivme);
  satir(ctx, e, iki ? [["İki el, zıt yönlü eşit", TC.kuvvet, 0], ["kuvvet: kuvvet çifti", TC.kuvvet, 0], ["Net kuvvet: 0", 0, 2], ["*τ* = 2 · 15 · 0,2", 0, 3], ["= 6 N·m", TC.ivme, 4], ["Yalnızca döndürür.", TC.konum, 5]] : [["Yarıçap 0,2 m", 0, 0], ["Tek el: 15 N", TC.kuvvet, 0], ["*τ* = 15 · 0,2", 0, 2], ["= 3 N·m", TC.ivme, 3]], 366, 96);
}
