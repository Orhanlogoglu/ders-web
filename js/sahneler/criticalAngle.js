// `criticalAngle` (11. sınıf Optik; web'e özel, 2026-12-24): camdan havaya; sınır açısı 42°, sonrası tam yansıma (n = 1,5).
import { TC, saydam, evre, karistir } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, normal, nokta, aciYay, lamba, DER } from "./_optik.js";
import { kir, sinirAcisi, ortamAlani, yuzey } from "./_kirilma.js";
export const fazlar = [{ name: "kucuk", duration: 6 }, { name: "sinir", duration: 6 }, { name: "tam", duration: 6 }];
const X = 172, Y = 165, N = 1.5;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); const C = sinirAcisi(N, 1), i = f === "kucuk" ? 28 : f === "sinir" ? karistir(28, C, e(0.05, 0.6)) : karistir(C, 58, e(0.05, 0.5)), r = f === "tam" && p > 0.05 ? null : kir(Math.min(i, C), N, 1);
  ortamAlani(ctx, 14, Y, 316, 180); yuzey(ctx, 14, 330, Y); etik(ctx, "hava", 46, 140, { renk: TC.soluk }); etik(ctx, "cam", 46, 325, { renk: TC.hiz }); normal(ctx, X, Y, 90 * DER, 150, 110);
  const L = nokta(X, Y, 150, (270 - i) * DER), g = f === "kucuk" ? e(0, 0.5) : 1; const R = nokta(X, Y, 140, (270 + i) * DER); if (r != null) isin(ctx, [L, [X, Y], nokta(X, Y, r > 80 ? 145 : 120, (90 - r) * DER)], g); else isin(ctx, [L, [X, Y], R]); if (r != null) saydam(ctx, (f === "kucuk" ? e(0.4, 0.6) : 1) * (0.25 + 0.3 * r / 90), () => isin(ctx, [[X, Y], R], 1, { ince: true })); lamba(ctx, ...L, 10);
  aciYay(ctx, X, Y, 52, 270 * DER, (270 - i) * DER, TC.konum); etik(ctx, `${Math.round(i)}°`, ...nokta(X, Y, 84, (270 - i * 0.5) * DER), { renk: TC.konum });
  const sag = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 350, y, { renk, ag: 700 }));
  if (f === "kucuk") { sag(1, "Camdan havaya", 90); sag(e(0.45, 0.6), `Işık ${Math.round(r)}° ile çıkar`, 140, TC.konum); sag(e(0.65, 0.8), "Bir kısmı hep yansır", 190, TC.soluk); }
  if (f === "sinir") { sag(1, `Çıkış açısı ${Math.round(r)}°`, 90, TC.konum); sag(e(0.6, 0.72), "Işın yüzeyi yalar:", 140); sag(e(0.6, 0.72), "sınır açısı *c* = 42°", 168, TC.hiz); sag(e(0.78, 0.9), "sin *c* = 1 / 1,5", 218); }
  if (f === "tam") { sag(1, `*i* = ${Math.round(i)}° > 42°`, 90, TC.konum); sag(e(0.4, 0.55), "Işık çıkamaz:", 140); sag(e(0.4, 0.55), "tam yansıma", 168, TC.hiz); sag(e(0.65, 0.8), "Elmasın parıltısı da", 218); sag(e(0.65, 0.8), "böyle oluşur (24°)", 246); }
}
