// `bowlEnergy` (10. sınıf Enerji Biçimleri; web'e özel, 2026-12-24): çanak pist; sürtünmesiz ve sürtünmeli (her geçişte enerjinin %20'si ısıya).
import { TC, evre, saydam, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, canak, canakCiz, kizak, EN } from "./_enerjiMavi.js";
export const fazlar = [{ name: "surtunmesiz", duration: 10 }, { name: "surtunmeli", duration: 14 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), P = canak(170, 300, 130, 180), s = f === "surtunmeli"; arka(ctx, w, h, kare, ortam); canakCiz(ctx, P);
  // n yarım salınım; her yarım salınımda (bir kenardan ötekine) enerji sürtünmeyle 0,8 katına iner.
  const n = s ? 9 : 4, u = n * sinirla(p / 0.85), E = s ? 100 * 0.8 ** u : 100, son = s && p > 0.85, A = Math.sqrt(E / 100), k = son ? 0 : A * Math.cos(Math.PI * u), Ep = son ? 0 : 100 * k * k, Ek = son ? 0 : Math.max(E - Ep, 0), Q = son ? 100 : 100 - E;
  kalem(ctx, [[30, 120], [310, 120]], TC.soluk, 1.6, { kesik: [6, 6] }); yazi(ctx, "başlangıç yüksekliği", 170, 104, { hiza: "center", renk: TC.soluk, boyut: 16 }); kizak(ctx, P(k)); cubuklar(ctx, { x: 370, y: 300, w: 44, ara: 24, h: 150, cok: 100 }, [["*E*ₚ", Ep, EN.potansiyel, " "], ["*E*ₖ", Ek, EN.kinetik, " "], ["ısı", Q, EN.isi, " "]]);
  yazi(ctx, s ? "Sürtünme var" : "Sürtünme yok", 460, 50, { hiza: "center", ag: 700, renk: s ? EN.isi : EN.kinetik }); yazi(ctx, "*E*ₚ + *E*ₖ + ısı = sabit", 460, 82, { hiza: "center", ag: 700 }); saydam(ctx, e(0.86, 0.97), () => yazi(ctx, s ? "Durdu: enerjinin tamamı ısıya dönüştü, yok olmadı." : "Her seferinde aynı yüksekliğe çıkar.", 292, 362, { hiza: "center", ag: 700, renk: s ? EN.isi : EN.kinetik }));
}
