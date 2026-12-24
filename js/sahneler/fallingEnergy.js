// `fallingEnergy` (10. sınıf Mekanik Enerji; web'e özel, 2026-12-24): 5 m'den bırakılan 0,4 kg ve 0,8 kg top; ikisi de 10 m/s ile yere ulaşır.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember, insan, canak, canakCiz, kizak, yigin, EN } from "./_enerjiMavi.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "dus", duration: 8 }, { name: "kutle", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = sinirla(p / 0.65), H = 5 * (1 - t * t), Y = 330, K = 50, iki = f === "kutle"; arka(ctx, w, h, kare, ortam); kalem(ctx, [[20, Y], [230, Y]], TC.cizgi, 2.8); for (let m = 0; m <= 5; m++) { kalem(ctx, [[40, Y - K * m - 9], [48, Y - K * m - 9]], TC.cizgi, 1.6); yazi(ctx, `${m}${m === 5 ? " m" : ""}`, 34, Y - K * m - (m === 5 ? 26 : 9), { hiza: m === 5 ? "center" : "right", boyut: 15, renk: TC.soluk }); }
  const T = iki ? [[96, 9, 0.4, TC.konum], [170, 13, 0.8, TC.ivme]] : [[120, 10, 0.4, TC.konum]]; for (const [x, r, m, c] of T) { kalem(ctx, [[x, Y - 9 - K * 5], [x, Y - 9 - K * H]], TC.soluk, 1.6, { kesik: [5, 5] }); if (t > 0.05) ok(ctx, x + 22, Y - 9 - K * H, x + 22, Y - 9 - K * H + 44 * t, TC.hiz, 2.8); disk(ctx, x, Y - (r - 9) - 9 - K * H, r, c); yazi(ctx, `${ond(m, 1)} kg`, x, 36, { hiza: "center", renk: c, ag: 700 }); }
  if (!iki) cubuklar(ctx, { x: 256, y: Y, w: 38, ara: 22, h: 210, cok: 20, birim: " J" }, [["*E*ₚ", 4 * H, EN.potansiyel], ["*E*ₖ", 20 - 4 * H, EN.kinetik]]); else cubuklar(ctx, { x: 256, y: Y, w: 38, ara: 22, h: 210, cok: 40, birim: " J" }, [["0,4 kg", 20 - 4 * H, TC.konum], ["0,8 kg", 40 - 8 * H, TC.ivme]]);
  const s = (g, m, yy, r = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 386, yy, { renk: r, ag: 700 })); s(1, `*v* = ${ond(10 * t, 1)} m/s`, 90, TC.hiz); if (!iki) { s(1, "Başta *E*ₚ = *mgh*", 140, EN.potansiyel); s(1, "0,4·10·5 = 20 J", 168, EN.potansiyel); s(e(0.68, 0.8), "½·0,4·*v*² = 20", 222, EN.kinetik); s(e(0.76, 0.88), "*v* = 10 m/s", 250, EN.kinetik); } else { s(e(0.68, 0.8), "Enerji 2 katı", 150, TC.ivme); s(e(0.68, 0.8), "ama hız aynı!", 178, TC.hiz); s(e(0.8, 0.92), "*mgh* = ½·*m*·*v*²", 232); s(e(0.8, 0.92), "Kütle sadeleşir", 260); }
}
