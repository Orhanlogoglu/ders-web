// `skaterRamp` (10. sınıf Mekanik Enerji; web'e özel, 2026-12-24): 50 kg kaykaycı, 3,2 m, 6 m/s → dipte 10 m/s.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember, insan, canak, canakCiz, kizak, yigin, EN } from "./_enerjiMavi.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "in", duration: 8 }, { name: "durgun", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), hizli = f === "in", v0 = hizli ? 6 : 0, q = sinirla(p / 0.65) ** (hizli ? 1.3 : 1.8), Y = 280, H = 150, R = (u) => [40 + 300 * u, u < 0.12 ? Y - H : u > 0.8 ? Y : Y - H * (1 + Math.cos(Math.PI * (u - 0.12) / 0.68)) / 2], u = 0.04 + 0.9 * q, [x, y] = R(u), hh = 3.2 * (Y - y) / H, Ep = 500 * hh, T = 1600 + 25 * v0 * v0, Ek = T - Ep, v = Math.sqrt(Ek / 25); arka(ctx, w, h, kare, ortam); kalem(ctx, Array.from({ length: 41 }, (_, i) => R(i / 40)), TC.cizgi, 3);
  const k = (Y - R(u + 0.01)[1] - (Y - y)) / 3, a = Math.atan2(-k * 3, 3); kalem(ctx, [[x - 14 * Math.cos(a), y - 6 - 14 * Math.sin(a)], [x + 14 * Math.cos(a), y - 6 + 14 * Math.sin(a)]], TC.konum, 3.4); insan(ctx, x, y - 8, { renk: TC.konum, s: 0.9 }); if (v > 0.5) ok(ctx, x + 18, y - 40, x + 18 + 7 * v, y - 40, TC.hiz, 3.2); yazi(ctx, "3,2 m", 30, Y - H + 24, { renk: TC.soluk, ag: 700 }); yazi(ctx, `*v* = ${ond(v, 1)} m/s`, 190, 60, { hiza: "center", renk: TC.hiz, ag: 700 });
  cubuklar(ctx, { x: 384, y: Y, w: 44, ara: 26, h: 180, cok: 2500, birim: " J" }, [["*E*ₚ", Ep, EN.potansiyel], ["*E*ₖ", Ek, EN.kinetik], ["toplam", T, TC.cizgi]]); saydam(ctx, e(0.68, 0.8), () => yazi(ctx, hizli ? "1600 J + 900 J = 2500 J = ½·50·*v*²" : "1600 J = ½·50·*v*²", 292, 334, { hiza: "center", ag: 700 })); saydam(ctx, e(0.8, 0.92), () => yazi(ctx, hizli ? "*v* = 10 m/s" : "*v* = 8 m/s: 6 + 8 değil, enerjiler toplanır!", 292, 364, { hiza: "center", ag: 700, renk: TC.hiz }));
}
