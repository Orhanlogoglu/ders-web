// `apparentDepth` (11. sınıf Optik; web'e özel, 2026-12-24): suyun dibindeki para; görünür derinlik, derinlik ve sıvının etkisi.
import { TC, saydam, evre, kalem, karistir, olcuDusey, disk, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, goz } from "./_optik.js";
import { yuzeyGoruntusu, ortamAlani, yuzey } from "./_kirilma.js";
export const fazlar = [{ name: "isinlar", duration: 6 }, { name: "uzanti", duration: 6 }, { name: "derin", duration: 6 }, { name: "sivi", duration: 6 }];
export const para = (ctx, x, y, renk = TC.konum, a = 1) => saydam(ctx, a, () => { ctx.beginPath(); ctx.ellipse(x, y, 15, 5, 0, 0, 7); ctx.fillStyle = alfaRenk(renk, a < 1 ? 0.35 : 0.9); ctx.fill(); kalem(ctx, Array.from({ length: 25 }, (_, i) => [x + 15 * Math.cos(i * Math.PI / 12), y + 5 * Math.sin(i * Math.PI / 12)]), renk, 1.8); });
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const n = f === "sivi" ? karistir(1.33, 1.6, e(0.1, 0.6)) : 1.33, Y = f === "derin" ? karistir(200, 140, e(0.1, 0.6)) : f === "sivi" ? 140 : 200, S = [120, 312], k = (S[1] - Y), xs = [S[0] + 0.2 * k, S[0] + 0.32 * k], { d, I } = yuzeyGoruntusu(S, Y, xs, n, 1);
  kalem(ctx, [[34, 110], [34, 320], [312, 320], [312, 110]], TC.cizgi, 3); ortamAlani(ctx, 36, Y, 274, 318 - Y, f === "sivi" ? TC.konum : TC.hiz, f === "sivi" ? 0.1 + 0.1 * e(0.1, 0.6) : 0.18); yuzey(ctx, 34, 312, Y); para(ctx, ...S);
  const g = f === "isinlar" ? e(0, 0.6) : 1, u = f === "isinlar" ? 0 : f === "uzanti" ? e(0, 0.4) : 1, H = Y - 62; xs.forEach((x, i) => { isin(ctx, [S, [x, Y], [x + d[i][0] / -d[i][1] * (Y - H), H]], g); if (u > 0) kalem(ctx, [[x, Y], I], TC.hiz, 1.8, { kesik: [6, 5], oran: u }); });
  const xg = xs.map((x, i) => x + d[i][0] / -d[i][1] * (Y - H + 16)); goz(ctx, (xg[0] + xg[1]) / 2 + 2, H - 16, -1, 1.3); const v = f === "isinlar" ? 0 : f === "uzanti" ? e(0.4, 0.55) : 1; if (v > 0) para(ctx, ...I, TC.hiz, 0.85 * v);
  if (v > 0) saydam(ctx, v, () => { olcuDusey(ctx, 262, Y, S[1], TC.konum); etik(ctx, "gerçek", 262, (Y + S[1]) / 2 + 24, { renk: TC.konum }); olcuDusey(ctx, 62, Y, I[1], TC.hiz); etik(ctx, "görünür", 78, (Y + I[1]) / 2, { renk: TC.hiz }); });
  const sag = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 340, y, { renk, ag: 700 }));
  if (f === "isinlar") { sag(1, "Dipteki para", 120); sag(e(0.4, 0.55), "Işınlar yüzeyde", 170); sag(e(0.4, 0.55), "normalden uzaklaşır", 198, TC.konum); }
  if (f === "uzanti") { sag(1, "Göz ışınları düz uzatır", 120); sag(e(0.45, 0.6), "Uzantılar yukarıda", 170); sag(e(0.45, 0.6), "kesişir: sanal görüntü", 198, TC.hiz); }
  if (f === "derin") { sag(1, "Su ekleniyor", 120); sag(e(0.6, 0.75), "Gerçek derinlik artınca", 170, TC.konum); sag(e(0.6, 0.75), "görünür de artar", 198, TC.hiz); }
  if (f === "sivi") { sag(1, `Sıvı: *n* = ${n.toFixed(2).replace(".", ",")}`, 120, TC.konum); sag(e(0.6, 0.75), "*n* büyüdükçe para", 170); sag(e(0.6, 0.75), "daha sığda görünür", 198, TC.hiz); }
}
