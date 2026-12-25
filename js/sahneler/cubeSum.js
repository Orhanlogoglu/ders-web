// `cubeSum` (Matematik, 9. sınıf Sayılar: iki terimin toplamının küpü; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "kup", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = 92, B = 44, g = 30 * e(0.1, 0.4), P = (x, y, z) => [70 + x + 0.45 * z, 330 - y - 0.36 * z], kut = (x, y, z, a, b, c, r) => { const q = (i, j, l) => P(x + a * i, y + b * j, z + c * l); for (const Y of [[q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0)], [q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)], [q(1, 0, 0), q(1, 0, 1), q(1, 1, 1), q(1, 1, 0)]]) { dolu(ctx, Y, TC.alt, 1); dolu(ctx, Y, r, 0.4); kalem(ctx, [...Y, Y[0]], r, 2.2); } };
  const D = [[0, A], [A + g, B]]; for (const c of [1, 0]) for (const b of [0, 1]) for (const a of [0, 1]) { const n = a + b + c; kut(D[a][0], D[b][0], D[c][0], D[a][1], D[b][1], D[c][1], [TC.hiz, TC.ivme, MOR, TC.konum][n]); }
  satir(ctx, e, [["Küp 8 parçaya ayrılır:", 0, 0], ["1 tane *a*³", TC.hiz, 2], ["3 tane *a*²*b*", TC.ivme, 3], ["3 tane *ab*²", MOR, 4], ["1 tane *b*³", TC.konum, 5]], 340, 100); m(ctx, e(0.78, 0.9), "(*a* + *b*)³ =", 340, 285, TC.konum, "left", 20); m(ctx, e(0.78, 0.9), "*a*³ + 3*a*²*b* + 3*ab*² + *b*³", 340, 316, TC.konum, "left", 20);
}
