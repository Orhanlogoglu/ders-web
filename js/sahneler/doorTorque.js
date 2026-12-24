// `doorTorque` (12. sınıf Kuvvet ve Hareket, Maarif: kapıyı nereden itmeli; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { anahtar, cubuk, destek, merkez, agirlik, duvar } from "./_tork.js";
export const fazlar = [{ name: "kol", duration: 7 }, { name: "yakin", duration: 7 }, { name: "mentese", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const i = { kol: 0, yakin: 1, mentese: 2 }[f], q = [1.05, 0.22, 0][i] * e(0.15, 0.85), O = [56, 270], D = [225, 62, 225][i], P = (d) => [O[0] + d * Math.cos(q), O[1] - d * Math.sin(q)], n = [-Math.sin(q), -Math.cos(q)], u = [Math.cos(q), -Math.sin(q)];
  kalem(ctx, [[14, 270], [40, 270]], TC.ivme, 9); kalem(ctx, [[298, 270], [340, 270]], TC.ivme, 9); kalem(ctx, [O, [292, 270]], alfaRenk(TC.cizgi, 0.35), 2, { kesik: [6, 6] }); kalem(ctx, elips(...O, 232, 232, 0, 1.2), alfaRenk(TC.cizgi, 0.25), 1.6, { kesik: [4, 6] });
  kalem(ctx, [O, P(232)], TC.cizgi, 9); disk(ctx, ...O, 8, TC.konum); m(ctx, 1, "menteşe", O[0] + 6, 312, TC.konum, "center", 16); m(ctx, 1, "üstten görünüş", 40, 76, TC.soluk, "left", 15);
  const A = P(D); if (i < 2) { ok(ctx, A[0] - 78 * n[0], A[1] - 78 * n[1], A[0] - 8 * n[0], A[1] - 8 * n[1], TC.kuvvet, 5); m(ctx, 1, "*F*", A[0] - 60 * n[0] + 20, A[1] - 60 * n[1], TC.kuvvet, "center", 20); } else { ok(ctx, 372 - 30, 250, 262, 250, TC.kuvvet, 5); m(ctx, 1, "*F*", 318, 228, TC.kuvvet, "center", 20); }
  satir(ctx, e, [[["Koldan it:", TC.konum, 0], ["Kapı kolayca açılır.", 0, 2]], [["Menteşeye yakın it:", TC.konum, 0], ["Kuvvet aynı ama", 0, 1], ["kapı güçlükle döner.", 0, 1]], [["Menteşeye doğru it:", TC.konum, 0], ["Ne kadar büyük olsa", 0, 1], ["da döndürmez.", 0, 1]]][i], 366, 130);
}
