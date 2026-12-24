// `shortCircuit` (10. sınıf Dirençlerin Bağlanması: kısa devre, 12 V, iki 3 Ω lamba; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left", boyut = 18) => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, boyut, ag: 700 }));
const satir = (ctx, e, L, x = 352, y0 = 84) => L.forEach(([t, r, s], i) => m(ctx, e(0.08 + 0.13 * (s ?? i), 0.22 + 0.13 * (s ?? i)), t, x, y0 + 30 * i, r || TC.cizgi));
export const fazlar = [{ name: "once", duration: 5 }, { name: "tel", duration: 7 }, { name: "uretec", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const u = f === "uretec", k = f === "tel" ? e(0.12, 0.3) : 0, X0 = 60, X1 = 330, Y0 = 100, Y1 = 270; hat(ctx, [X0, Y0], [X0, Y1], [[85, 7]]); pil(ctx, X0, 185, { dik: true }); yazi(ctx, "12 V", 88, 185, { renk: DR.volt, ag: 700 }); hat(ctx, [X0, Y0], [X1, Y0], [[80, 15], [195, 15]]); hat(ctx, [X1, Y0], [X1, Y1]); hat(ctx, [X0, Y1], [X1, Y1], u ? [] : [[135, 16]]);
  const s = u ? e(0.12, 0.3) : 0; lamba(ctx, 140, Y0, u ? 0.5 * (1 - s) : 0.5 + 0.5 * k, { ad: "K", adYer: [0, -34] }); lamba(ctx, 255, Y0, u ? 0 : 0.5 * (1 - k), { ad: "L", adYer: [0, -34] });
  if (!u) olcer(ctx, 195, Y1, "A", { deger: k > 0.5 ? "4 A" : "2 A" });
  if (k > 0) { saydam(ctx, k, () => { kalem(ctx, [[215, Y0], [215, 160], [295, 160], [295, Y0]], TC.kuvvet, 3.4); disk(ctx, 215, Y0, 4.5, TC.kuvvet); disk(ctx, 295, Y0, 4.5, TC.kuvvet); }); m(ctx, k, "dirençsiz tel", 255, 182, TC.kuvvet, "center"); }
  if (s > 0) { saydam(ctx, s, () => { kalem(ctx, [[X0, 128], [170, 128], [170, 242], [X0, 242]], TC.kuvvet, 5); disk(ctx, X0, 128, 4.5, TC.kuvvet); disk(ctx, X0, 242, 4.5, TC.kuvvet); }); m(ctx, s, "tel kızarır", 182, 185, TC.kuvvet); yukler(ctx, [[X0, 128], [170, 128], [170, 242], [X0, 242], [X0, 128]], -2.4 * p, 14, TC.ivme); }
  else yukler(ctx, k > 0.5 ? [[X0, Y0], [215, Y0], [215, 160], [295, 160], [295, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]] : cevre(X0, Y0, X1, Y1), -(k > 0.5 ? 0.9 : 0.45) * p, 18);
  satir(ctx, e, f === "once" ? [["İki lamba seri:", 0, 0], ["3 + 3 = 6 Ω", DR.direnc, 1], ["12 / 6 = 2 A", DR.akim, 2]] : f === "tel" ? [["Akım telden geçer:", TC.kuvvet, 1], ["L söner.", 0, 2], ["Direnç 3 Ω'a iner.", DR.direnc, 3], ["12 / 3 = 4 A:", DR.akim, 4], ["K daha parlak.", 0, 5]] : [["Pilin uçları doğrudan", TC.kuvvet, 1], ["birleşti.", TC.kuvvet, 1], ["Lambalar söner.", 0, 2], ["Çok büyük akım", 0, 3], ["teli ve pili ısıtır:", 0, 3], ["yangın tehlikesi!", TC.kuvvet, 4]]);
}
