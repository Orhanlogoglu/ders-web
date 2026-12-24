// `curvedReflect` (10. sınıf Su Dalgalarında Yansıma ve Kırılma: çukur ve tümsek engel; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle, cepheYansi, cepheKir } from "./_dalga.js";
export const fazlar = [{ name: "cukur", duration: 9 }, { name: "tumsek", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = f === "cukur", F = 90, X = C ? 300 : 250, Y = 190, o = C ? -1 : 1, P = (q) => X + o * q * q / (4 * F), O = [X + o * F, Y], A = 104, w0 = 620 * p; kalem(ctx, egri((q) => q, -A - 12, A + 12, 40).map(([q]) => [P(q), Y + q]), TC.cizgi, 5); for (let i = 0; i < 22; i++) { const s = w0 - 34 * i; if (s < 0) break; const N = Array.from({ length: 27 }, (_, j) => { const q = A * (j / 13 - 1), h = P(q) - 40; if (s <= h) return [40 + s, Y + q]; const r = s - h, u = C ? [O[0] - P(q), -q] : [P(q) - O[0], q], n = Math.hypot(...u); return [P(q) + u[0] / n * r, Y + q + u[1] / n * r]; }); if (N.some(([x, y]) => x < 24 || y < 44 || y > 336)) continue; kalem(ctx, N, s > X - 40 ? TC.konum : TC.hiz, 2.6); } disk(ctx, ...O, 7, TC.kuvvet); yazi(ctx, "F", O[0], Y + 24, { hiza: "center", ag: 700, renk: TC.kuvvet });
  satir(ctx, e, C ? [["Çukur engel:", TC.konum, 3], ["düz dalgalar odakta", 0, 4], ["(F) toplanır.", 0, 4], ["Çanak anten de böyle", TC.hiz, 6.5], ["çalışır.", TC.hiz, 6.5]] : [["Tümsek engel:", TC.konum, 3], ["dalgalar dağılır.", 0, 4], ["Engelin arkasındaki", TC.kuvvet, 6], ["odaktan çıkıyor", TC.kuvvet, 6], ["gibi yayılır.", TC.kuvvet, 6]], C ? 350 : 372);
}
