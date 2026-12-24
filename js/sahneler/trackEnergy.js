// `trackEnergy` (10. sınıf Mekanik Enerji; web'e özel, 2026-12-24): 40 kg kızak, 10 m, 4000 J; çubuklar ve enerji–yükseklik grafiği.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember, insan, canak, canakCiz, kizak, yigin, EN } from "./_enerjiMavi.js";
import { grafik, araba, yol, ond } from "./_yol.js";
export const fazlar = [{ name: "in", duration: 7 }, { name: "cik", duration: 6 }, { name: "grafik", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), P = canak(160, 300, 118, 190), q = sinirla(p / 0.8), u = f === "cik" ? Math.sin(Math.PI / 2 * q) : -Math.cos(Math.PI / 2 * q), H = 10 * u * u, Ep = 400 * H, Ek = 4000 - Ep; arka(ctx, w, h, kare, ortam); canakCiz(ctx, P); kizak(ctx, P(u)); yazi(ctx, "40 kg", 160, 40, { hiza: "center", ag: 700 });
  if (H > 1) olcuDusey(ctx, P(u)[0] + (u < 0 ? 26 : -26), 300, P(u)[1], TC.soluk); yazi(ctx, `*h* = ${ond(H, 1)} m,  *v* = ${ond(Math.sqrt(2 * Ek / 40), 1)} m/s`, 160, 334, { hiza: "center", ag: 700, renk: TC.hiz });
  if (f !== "grafik") { cubuklar(ctx, { x: 346, y: 300, w: 50, ara: 26, h: 200, cok: 4000, birim: " J" }, [["*E*ₚ", Ep, EN.potansiyel], ["*E*ₖ", Ek, EN.kinetik], ["toplam", 4000, TC.cizgi]]); saydam(ctx, e(0.82, 0.95), () => yazi(ctx, f === "in" ? "Dipte: 4000 = ½·40·*v*², *v* ≈ 14 m/s" : "Karşı kenarda yine 10 m: enerji korundu", 292, 368, { hiza: "center", ag: 700, renk: EN.kinetik })); return; }
  const A = grafik(ctx, { x: 376, y: 80, w: 170, h: 210 }, { x: [0, 10], y: [0, 4400], xs: [2, 5, 8, 10], ys: [2000, 4000], yAd: "*E* (J)", xAd: "*h* (m)" }); A.cizgi([[10, 4000], [H, 4000]], TC.cizgi); A.cizgi([[10, 4000], [H, Ep]], EN.potansiyel); A.cizgi([[10, 0], [H, Ek]], EN.kinetik); A.nokta(H, Ep, EN.potansiyel); A.nokta(H, Ek, EN.kinetik); yazi(ctx, "toplam", 392, 30, { ag: 700 }); yazi(ctx, "*E*ₚ", 480, 30, { ag: 700, renk: EN.potansiyel }); yazi(ctx, "*E*ₖ", 522, 30, { ag: 700, renk: EN.kinetik }); saydam(ctx, e(0.82, 0.95), () => yazi(ctx, "*E*ₚ ne kadar azalırsa *E*ₖ o kadar artar.", 292, 368, { hiza: "center", ag: 700 }));
}
