// `toolsTorque` (12. sınıf Kuvvet ve Hareket, Maarif: uzun kollu anahtar ve pedal; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "anahtar", duration: 9 }, { name: "pedal", duration: 10 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "anahtar") { for (const [y, L, F, u, g] of [[130, 100, 60, "0,2 m", 1], [260, 200, 30, "0,4 m", e(0.35, 0.5)]]) saydam(ctx, g, () => { const P = anahtar(ctx, 60, y, L, 0); ok(ctx, ...P, P[0], P[1] + F * 1.25, TC.kuvvet, 5); yazi(ctx, `${F} N`, P[0] + 14, P[1] + F * 0.8, { renk: TC.kuvvet, boyut: 18, ag: 700 }); olcuYatay(ctx, y - 32, 60, P[0], TC.konum); yazi(ctx, u, (60 + P[0]) / 2, y - 48, { hiza: "center", renk: TC.konum, boyut: 17, ag: 700 }); }); satir(ctx, e, [["Aynı somun:", 0, 0], ["12 N·m gerekiyor.", TC.ivme, 0], ["Kısa kol: 60 N", TC.kuvvet, 1], ["Uzun kol: 30 N", TC.kuvvet, 4], ["Kol 2 kat uzunsa", 0, 5], ["kuvvet yarıya iner.", 0, 5]], 366, 96); return; }
  const C = [170, 190], a = -Math.PI / 2 + PI2 * e(0.02, 0.98), R = 100, P = [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)], T = 40 * Math.cos(a); daire(ctx, ...C, R, alfaRenk(TC.cizgi, 0.35), 1.6, { kesik: [5, 6] }); teker(ctx, ...C, 42, a, { n: 5, im: null }); kalem(ctx, [C, P], TC.cizgi, 8); kutucuk(ctx, P[0] - 20, P[1] - 5, 40, 10, TC.konum, 0.6); ok(ctx, P[0], P[1] - 62, P[0], P[1] - 8, TC.kuvvet, 5); m(ctx, 1, "200 N", P[0] + 12, P[1] - 48, TC.kuvvet, "left", 16);
  if (Math.abs(P[0] - C[0]) > 6) { kalem(ctx, [[C[0], 330], [P[0], 330]], TC.konum, 5); kalem(ctx, [P, [P[0], 330]], TC.soluk, 1.4, { kesik: [4, 5] }); kalem(ctx, [C, [C[0], 330]], TC.soluk, 1.4, { kesik: [4, 5] }); } m(ctx, 1, "kuvvet kolu", C[0], 352, TC.konum, "center", 16);
  m(ctx, 1, `*τ* = ${ond(T, 0)} N·m`, 366, 92, TC.ivme, "left", 22); satir(ctx, e, [["Kol 0,2 m, kuvvet", 0, 0], ["hep aşağı doğru.", 0, 0], ["Kol yataydayken en", TC.konum, 2], ["büyük: 40 N·m", TC.konum, 2], ["Kol düşeyken sıfır.", 0, 4]], 366, 136);
}
