// `approxFence` (Matematik, 9. sınıf Sayılar: yaklaşık değer ve hata payı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "kenar", duration: 7 }, { name: "tel", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 60, Y = 100, s = 210, T = f === "tel"; dolu(ctx, [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]], YESIL, 0.25); const P = [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s], [X, Y]]; kalem(ctx, P, TC.soluk, 2); for (let i = 0; i < 20; i++) { const q = (i % 5) / 5, [A, B] = [P[Math.floor(i / 5)], P[Math.floor(i / 5) + 1]]; disk(ctx, A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q, 4, TC.ivme); } if (T) kalem(ctx, P, TC.konum, 4, { oran: e(0.05, 0.5) }); m(ctx, 1, "1000 m²", X + s / 2, Y + s / 2, TC.cizgi, "center", 26); olcuYatay(ctx, 334, X, X + s, TC.konum); m(ctx, 1, T || p > 0.5 ? "√1000 ≈ 31,62 m" : "√1000 m", X + s / 2, 360, TC.konum, "center", 21);
  satir(ctx, e, T ? [["Dört kenar:", 0, 0], ["4 · 31,62 ≈ 126,5 m", TC.konum, 1], ["31'e yuvarlarsak 124 m:", TC.kuvvet, 3], ["tel yetmez.", TC.kuvvet, 3], ["32'ye yuvarlarsak 128 m:", YESIL, 5], ["yeter, az artar.", YESIL, 5]] : [["1 dönüm kare tarla", 0, 0], ["telle çevrilecek.", 0, 0], ["Kenarı √1000 m", TC.konum, 2], ["31² = 961", TC.hiz, 3], ["32² = 1024", TC.hiz, 4], ["Kenar 31 ile 32 arasında.", TC.konum, 5]], 325, 120);
}
