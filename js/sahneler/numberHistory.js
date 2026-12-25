// `numberHistory` (Matematik, 9. sınıf Sayılar: sayı kümelerinin ortaya çıkışı; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "say", duration: 6 }, { name: "borc", duration: 6 }, { name: "payla", duration: 6 }, { name: "kosegen", duration: 7 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "say") { for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) { const a = e(0.05 + 0.06 * (5 * j + i), 0.1 + 0.06 * (5 * j + i)), x = 60 + 130 * j; kalem(ctx, i < 4 ? [[x + 20 * i, 150], [x + 20 * i, 220]] : [[x - 12, 212], [x + 72, 158]], TC.konum, 4.5, { oran: a }); } m(ctx, e(0.7, 0.8), "10 koyun", 165, 262, TC.cizgi, "center", 22); }
  if (f === "borc") { const y = (v) => 215 - 20 * v, T = 4 - 9 * e(0.15, 0.6); kalem(ctx, [[150, 95], [150, 330]], TC.cizgi, 2.4); for (let v = -5; v <= 5; v++) { kalem(ctx, [[144, y(v)], [156, y(v)]], TC.cizgi, 1.8); if (v % 5 === 0) m(ctx, 1, String(v).replace("-", "−"), 132, y(v), v ? TC.soluk : TC.konum, "right", 18); } kalem(ctx, [[174, 330], [174, y(T)]], T < 0 ? TC.hiz : TC.kuvvet, 9); m(ctx, 1, String(Math.round(T)).replace("-", "−") + " °C", 200, y(T), T < 0 ? TC.hiz : TC.kuvvet, "left", 22); }
  if (f === "payla") { const k = e(0.1, 0.5); for (let i = 0; i < 4; i++) { const a0 = -PI2 / 4 + (i * PI2) / 4, d = i === 3 ? 26 * k : 0, cx = 160 + d * Math.cos(a0 + PI2 / 8), cy = 215 + d * Math.sin(a0 + PI2 / 8); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 84, a0, a0 + PI2 / 4); ctx.closePath(); ctx.fillStyle = alfaRenk(i === 3 ? TC.soluk : TC.ivme, i === 3 ? 0.12 : 0.4); ctx.fill(); kalem(ctx, [[cx, cy], ...Array.from({ length: 13 }, (_, j) => [cx + 84 * Math.cos(a0 + (j * PI2) / 48), cy + 84 * Math.sin(a0 + (j * PI2) / 48)]), [cx, cy]], TC.ivme, 2.8); } kes(ctx, e(0.5, 0.65), "3", "4", 290, 215, TC.konum, 30); }
  if (f === "kosegen") { const k = e(0.15, 0.5); kutucuk(ctx, 80, 130, 150, 150, TC.hiz, 0.18, 3); kalem(ctx, [[80, 280], [230, 130]], TC.konum, 4, { oran: k }); m(ctx, 1, "1", 155, 300, TC.cizgi, "center", 21); m(ctx, 1, "1", 248, 205, TC.cizgi, "center", 21); if (k > 0.9) etiket(ctx, "√2", 155, 205, TC.konum); }
  satir(ctx, e, { say: [["Saymak için:", 0, 0], ["ℕ = {0, 1, 2, 3, …}", TC.konum, 3], ["doğal sayılar", TC.konum, 3]], borc: [["Sıfırın altı, borç:", 0, 0], ["ℤ = {…, −2, −1, 0, 1, 2, …}", TC.konum, 3], ["tam sayılar", TC.konum, 3]], payla: [["Paylaşmak, ölçmek:", 0, 0], ["*a* / *b* biçimi (*b* ≠ 0)", TC.konum, 3], ["rasyonel sayılar: ℚ", TC.konum, 3]], kosegen: [["Karenin köşegeni hiçbir", 0, 0], ["kesirle tam yazılamaz.", 0, 0], ["√2, √5, π: irrasyonel, ℚ′", TC.kuvvet, 3], ["ℚ ve ℚ′ birlikte ℝ:", TC.konum, 5], ["gerçek sayılar", TC.konum, 5]] }[f], f === "say" ? 350 : 335, 140);
}
