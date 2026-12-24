// `equalAreas` (12. sınıf Çembersel Hareket: ikinci kanun: eşit alanlar; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "alan", duration: 10 }, { name: "surat", duration: 8 }, { name: "tork", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = 128, d = 0.55, F = [190 + A * d - 14, 200], P = (M) => yorungede(...F, A, d, M); yorungeCiz(ctx, ...F, A, d); const dilim = (a, b1, c, al = 0.4) => { if (b1 - a < 0.02) return; const L = Array.from({ length: 25 }, (_, i) => P(a + (b1 - a) * i / 24)); dolu(ctx, [F, ...L], c, al); kalem(ctx, [F, ...L, F], c, 2.4); };
  if (f === "alan") { const q = e(0.05, 0.4), z = e(0.5, 0.85); dilim(-0.4, -0.4 + 0.8 * q, TC.ivme); dilim(Math.PI - 0.4, Math.PI - 0.4 + 0.8 * z, TC.hiz); kure(ctx, ...P(p < 0.47 ? -0.4 + 0.8 * q : Math.PI - 0.4 + 0.8 * z), 9, YER, 0.9); gunes(ctx, ...F, 12); m(ctx, e(0.4, 0.5), "30 gün", 304, 322, TC.ivme, "center", 17); m(ctx, e(0.85, 0.95), "30 gün", 58, 84, TC.hiz, "center", 17); satir(ctx, e, [["Güneş–gezegen doğrusu", 0, 0], ["eşit sürede eşit alan", TC.konum, 0], ["tarar.", TC.konum, 0], ["Yakında uzun yay,", TC.ivme, 4], ["uzakta kısa yay.", TC.hiz, 5]], 352, 130); return; }
  const M = f === "surat" ? 0.8 * t : 0.8 + 0.55 * t, Q = P(M), Z = P(M + 0.02), v = [(Z[0] - Q[0]) * 22, (Z[1] - Q[1]) * 22]; if (f === "surat") ok(ctx, ...Q, Q[0] + v[0], Q[1] + v[1], TC.hiz, 4.4); else { const L = Math.hypot(F[0] - Q[0], F[1] - Q[1]); kalem(ctx, [Q, F], alfaRenk(TC.cizgi, 0.5), 1.8, { kesik: [6, 5] }); const k = Math.min(46, L - 18); ok(ctx, ...Q, Q[0] + (F[0] - Q[0]) / L * k, Q[1] + (F[1] - Q[1]) / L * k, TC.kuvvet, 4.4); } kure(ctx, ...Q, 9, YER, 0.9); gunes(ctx, ...F, 12);
  satir(ctx, e, f === "surat" ? [["Günberide en hızlı,", TC.ivme, 0], ["günötede en yavaş.", TC.hiz, 0], ["*v*₁·*r*₁ = *v*₂·*r*₂", TC.konum, 3], ["*r* küçükken *v* büyük.", 0, 5]] : [["Çekim hep Güneş'e", TC.kuvvet, 0], ["doğru: Güneş'e göre", TC.kuvvet, 0], ["torku sıfır.", TC.kuvvet, 0], ["Bu yüzden *L* korunur:", YESIL, 3], ["*L* = *m*·*v*·*r* sabit.", YESIL, 3], ["Alanlar bu yüzden eşit.", 0, 5]], 346, 120);
}
