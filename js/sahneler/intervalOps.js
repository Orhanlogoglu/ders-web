// `intervalOps` (Matematik, 9. sınıf Sayılar: aralıklarla işlemler; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "iki", duration: 6 }, { name: "kesisim", duration: 5 }, { name: "birlesim", duration: 5 }, { name: "fark", duration: 5 }, { name: "tumleme", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const S = ["iki", "kesisim", "birlesim", "fark", "tumleme"], i = S.indexOf(f), X = dogru(ctx, 60, 525, 340, -4, 8), r = (j, k0 = 0.05) => (i > j ? 1 : i === j ? e(k0, k0 + 0.35) : 0);
  const L = [[-2, 5, true, false, TC.hiz, "*A* = [−2, 5)", r(0)], [1, 7, false, true, TC.kuvvet, "*B* = (1, 7]", r(0, 0.45)], ...[[1, 5, false, false, TC.konum, "*A* ∩ *B* = (1, 5)", 1], [-2, 7, true, true, YESIL, "*A* ∪ *B* = [−2, 7]", 2], [-2, 1, true, true, MOR, "*A* \\ *B* = [−2, 1]", 3]].map((q) => [...q.slice(0, 6), r(q[6])])];
  L.forEach(([a, b, ka, kb, c, t, k], j) => { const y = 74 + 48 * j; if (k > 0.02) { for (const v of [a, b]) kalem(ctx, [[X(v), y], [X(v), 334]], alfaRenk(c, 0.25), 1.2, { kesik: [4, 5] }); aralik(ctx, X, y, a, b, ka, kb, c, k); m(ctx, k, t, (X(a) + X(b)) / 2, y - 18, c, "center", 18); } });
  if (i === 4) { const k = e(0.05, 0.4), y = 314; aralik(ctx, X, y, null, -2, false, false, TC.ivme, k, { L: 30 }); aralik(ctx, X, y, 5, null, true, false, TC.ivme, k, { R: 556 }); etiket(ctx, "*A*′ = (−∞, −2) ∪ [5, ∞)", X(1.5), y - 2, TC.ivme); }
}
