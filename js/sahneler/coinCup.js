// `coinCup` (11. sınıf Optik; web'e özel, 2026-12-24): kupadaki görünmeyen para, su dökülünce görünür (n = 1,33).
import { TC, saydam, evre, kalem, karistir } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, goz, DER } from "./_optik.js";
import { kir, ortamAlani, yuzey } from "./_kirilma.js";
import { para } from "./apparentDepth.js";
export const fazlar = [{ name: "bos", duration: 5 }, { name: "dolu", duration: 7 }, { name: "neden", duration: 5 }];
const K = [250, 170], G = [430, 66], T = 306, TAN = (G[0] - K[0]) / (K[1] - G[1]), YS = 188;
const dip = (Y) => { const x = K[0] - (Y - K[1]) * TAN; return [x, x - (T - Y) * Math.tan(kir(Math.atan(TAN) / DER, 1, 1.33) * DER)]; };
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); const P = [dip(YS)[1], T], Y = f === "bos" ? T : f === "dolu" ? karistir(T, YS, e(0.05, 0.55)) : YS;
  if (Y < T - 2) { ortamAlani(ctx, 82, Y, 166, T + 6 - Y, TC.hiz, 0.2); yuzey(ctx, 82, 248, Y); } kalem(ctx, [[80, K[1]], [80, T + 8], [K[0], T + 8], K], TC.cizgi, 4); para(ctx, ...P); goz(ctx, G[0] + 16, G[1] - 9, -1, 1.4);
  const yaz2 = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 330, y, { renk, ag: 700 }));
  if (f === "bos") { kalem(ctx, [G, [82, K[1] + (K[0] - 82) / TAN]], TC.soluk, 1.8, { kesik: [7, 6], oran: e(0, 0.35) }); const v = [K[0] - P[0], K[1] + 40 - P[1]]; isin(ctx, [P, [248, P[1] + v[1] * (248 - P[0]) / v[0]]], e(0.35, 0.6)); yaz2(e(0.4, 0.55), "Boş kupa: kenar", 200); yaz2(e(0.4, 0.55), "paranın ışığını keser", 228); yaz2(e(0.65, 0.8), "Göz parayı göremez", 278, TC.konum); }
  if (f === "dolu") { const [x] = dip(YS); isin(ctx, [P, [x, YS], G], e(0.55, 0.85)); yaz2(1, "Su dökülüyor,", 200); yaz2(1, "göz kıpırdamıyor", 228); yaz2(e(0.8, 0.92), "Para görünüyor!", 278, TC.konum); }
  if (f === "neden") { const [x] = dip(YS), I = [K[0] - 118, YS + (x - (K[0] - 118)) / TAN]; isin(ctx, [P, [x, YS], G]); kalem(ctx, [[x, YS], I], TC.hiz, 1.9, { kesik: [6, 5], oran: e(0, 0.35) }); para(ctx, ...I, TC.hiz, 0.85 * e(0.35, 0.5)); yaz2(e(0.1, 0.25), "Işın yüzeyde kırılıp", 200); yaz2(e(0.1, 0.25), "kenarın üstünden geçer", 228); yaz2(e(0.45, 0.6), "Para yükselmiş görünür", 278, TC.hiz); }
}
