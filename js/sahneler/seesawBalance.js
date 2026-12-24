// `seesawBalance` (12. sınıf Kuvvet ve Hareket, Maarif: tahterevallide denge; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "egik", duration: 7 }, { name: "yaklas", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const x = f === "egik" ? 1 : 1 + e(0.1, 0.7), T = 600 - 300 * x, a = -0.17 * sinirla(T / 300) * (f === "egik" ? e(0.05, 0.35) : 1), C = [190, 235], P = cubuk(ctx, ...C, 158, a, TC.cizgi, 5); destek(ctx, C[0], C[1] + 5, 1.7); toprak(ctx, 14, 350, 296);
  const cocuk = (q, s, kg, F, c) => { const A = P(q, -6); insan(ctx, ...A, { renk: c, s }); m(ctx, 1, kg, A[0], A[1] - 74 * s, c, "center", 17); const B = P(q, 6); ok(ctx, ...B, B[0], B[1] + F * 0.1 + 12, TC.kuvvet, 4.5); }; cocuk(-105, 1.1, "40 kg", 400, TC.konum); cocuk(70 * x, 0.95, "30 kg", 300, TC.hiz);
  m(ctx, 1, "1,5 m", 130, 330, TC.konum, "center"); m(ctx, 1, `${ond(x, 1)} m`, 190 + 35 * x + 10, 330, TC.hiz, "center"); m(ctx, 1, "400 · 1,5 = 600 N·m", 366, 110, TC.konum); m(ctx, 1, `300 · ${ond(x, 1)} = ${ond(300 * x)} N·m`, 366, 142, TC.hiz);
  satir(ctx, e, f === "egik" ? [["Torklar eşit değil:", 0, 3], ["40 kg olan taraf iner.", 0, 3]] : [["Uzağa gidince", 0, 1], ["torklar eşitlenir:", 0, 5], ["denge!", YESIL, 5.6]], 366, 200);
}
