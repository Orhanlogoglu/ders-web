// `rheostatLamp` (10. sınıf Ohm Yasası; web'e özel, 2026-12-24): 12 V; reosta 6 Ω → 3 Ω: 2 A → 4 A.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "azalt", duration: 8 }, { name: "artir", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), g = e(0.2, 0.65), R = f === "azalt" ? 6 - 3 * g : 3 + 9 * g, I = 12 / R; arka(ctx, w, h, kare, ortam);
  const X0 = 50, Y0 = 220, S0 = 110, S1 = 326, sx = S0 + 216 * R / 12, Y = 110; for (let i = 0; i < 24; i++) { const x = S0 + 9 * i, ic = x < sx; kalem(ctx, [[x, Y - 16], [x + 5, Y + 16], [x + 9, Y - 16]], ic ? DR.direnc : alfaRenk(TC.cizgi, 0.3), 2.4); } kalem(ctx, [[S0 - 6, Y - 34], [S1 + 8, Y - 34]], TC.cizgi, 3); kalem(ctx, [[sx, Y - 34], [sx, Y - 18]], TC.ivme, 4); kutucuk(ctx, sx - 10, Y - 44, 20, 14, TC.ivme, 0.7); yazi(ctx, "sürgü", sx, Y - 60, { hiza: "center", renk: TC.ivme, ag: 700 });
  const DY = 290, yo = [[X0, Y], [S0, Y], [sx, Y], [sx, Y - 34], [S1 + 30, Y - 34], [S1 + 30, DY], [X0, DY], [X0, Y]]; hat(ctx, [X0, Y], [S0, Y]); kalem(ctx, [[S1 + 8, Y - 34], [S1 + 30, Y - 34], [S1 + 30, DY]], TC.cizgi, 2.6); hat(ctx, [X0, DY], [S1 + 30, DY], [[150, 16]]); hat(ctx, [X0, Y], [X0, DY], [[90, 7]]); pil(ctx, X0, 200, { dik: true }); yazi(ctx, "12 V", X0 + 28, 200, { renk: DR.volt, ag: 700 }); let s = 0; const N = 24, q = p; for (let i = 0; i < N; i++) { const z = q * (i + 0.5) / N, gg = evre(z, 0.2, 0.65), r = f === "azalt" ? 6 - 3 * gg : 3 + 9 * gg; s += 12 / r / N * q; } yukler(ctx, yo, -0.16 * s, 18); olcer(ctx, 200, DY, "A", { deger: `${ond(I, 1)} A`, yer: [0, -32] }); yazi(ctx, `${ond(R, 1)} Ω`, (S0 + sx) / 2, Y + 36, { hiza: "center", renk: DR.direnc, ag: 700 });
  const a = f === "azalt"; m(ctx, 1, a ? "Sürgü sola kayar:" : "Sürgü sağa kayar:", 384, 110, TC.ivme); m(ctx, 1, a ? "tel boyu kısalır" : "tel boyu uzar", 384, 138); m(ctx, e(0.45, 0.6), a ? "Direnç azalır," : "Direnç artar,", 384, 196, DR.direnc); m(ctx, e(0.45, 0.6), a ? "akım artar" : "akım azalır", 384, 224, DR.akim); m(ctx, e(0.7, 0.85), a ? "12 V / 3 Ω = 4 A" : "12 V / 12 Ω = 1 A", 384, 282, DR.akim);
}
