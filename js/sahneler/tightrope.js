// `tightrope` (12. sınıf Çembersel Hareket: günlük hayatta eylemsizlik momenti; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "cambaz", duration: 8 }, { name: "bacak", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "cambaz") { kalem(ctx, [[14, 262], [345, 262]], TC.cizgi, 3.4); for (const [x, L, G, c] of [[90, 0, 0.36, TC.kuvvet], [235, 100, 0.1, YESIL]]) { const a = G * Math.sin(1.6 * t) * (L ? 1 : 1), P = (u, v) => [x + u * Math.cos(a) + v * Math.sin(a), 262 + u * Math.sin(a) - v * Math.cos(a)]; kalem(ctx, [P(0, 0), P(0, 34), P(0, 66)], c, 4); kure(ctx, ...P(0, 78), 11, c, 0.3); if (L) { kalem(ctx, [P(-L, 40), P(0, 48), P(L, 40)], TC.konum, 5); kalem(ctx, [P(0, 60), P(-20, 47)], c, 3); kalem(ctx, [P(0, 60), P(20, 47)], c, 3); } else for (const s of [-1, 1]) kalem(ctx, [P(0, 60), P(26 * s, 52)], c, 3); } satir(ctx, e, [["Uzun sopa *I*'yı büyütür.", TC.konum, 0], ["Cambaz daha yavaş", YESIL, 2], ["devrilir, düzelmeye", YESIL, 2], ["zaman bulur.", YESIL, 2]], 366, 140); return; }
  for (const [x, B, w1, ad, c] of [[100, 0, 2.2, "düz bacak", TC.kuvvet], [255, 1.9, 4.2, "bükülü bacak", YESIL]]) { const a = 0.6 * Math.sin(w1 * t), H = [x, 150], K = [H[0] + 66 * Math.sin(a), H[1] + 66 * Math.cos(a)], A = [K[0] + 62 * Math.sin(a - B), K[1] + 62 * Math.cos(a - B)]; kalem(ctx, [[x, 150], [x, 96]], TC.cizgi, 5); kure(ctx, x, 80, 14, TC.cizgi, 0.2); disk(ctx, ...H, 6, TC.kuvvet); kalem(ctx, [H, K, A], c, 7); kalem(ctx, [A, [A[0] + 16, A[1] + 2]], c, 5); m(ctx, 1, ad, x, 318, c, "center", 17); } satir(ctx, e, [["Koşucu bacağını büker:", 0, 0], ["kütle kalçaya yaklaşır,", 0, 1], ["*I* küçülür.", YESIL, 2], ["Bacak daha kolay", YESIL, 4], ["öne gelir.", YESIL, 4]], 352, 130);
}
