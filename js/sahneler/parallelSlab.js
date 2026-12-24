// `parallelSlab` (11. sınıf Optik, zenginleştirme; web'e özel, 2026-12-24): paralel yüzlü levhada kayma = t·sin(i − r)/cos r (n = 1,5).
import { TC, saydam, evre, kalem, karistir, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, normal, DER } from "./_optik.js";
import { kir, ortamAlani, yuzey } from "./_kirilma.js";
export const fazlar = [{ name: "gecis", duration: 6 }, { name: "kalinlik", duration: 6 }, { name: "aci", duration: 7 }];
export const kayma = (t, i, n = 1.5) => { const r = kir(i, 1, n); return t * Math.sin((i - r) * DER) / Math.cos(r * DER); };
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const t = f === "kalinlik" ? karistir(60, 120, e(0.1, 0.6)) : f === "aci" ? 120 : 60, i = f === "aci" ? karistir(50, 0, e(0.1, 0.75)) : 50, X = 130, Y = 130, r = kir(i, 1, 1.5), ti = Math.tan(i * DER), A = [X - 75 * ti, Y - 75], B = [X, Y], C = [X + t * Math.tan(r * DER), Y + t], L = 325 - C[1], g = f === "gecis" ? e(0, 0.55) : 1;
  ortamAlani(ctx, 14, Y, 316, t); yuzey(ctx, 14, 330, Y); yuzey(ctx, 14, 330, Y + t); normal(ctx, X, Y, 90 * DER, 40, 50); olcuDusey(ctx, 34, Y, Y + t, TC.hiz); etik(ctx, `${Math.round(t / 12)} cm`, 46, Y + t / 2, { renk: TC.hiz, hiza: "left" });
  kalem(ctx, [B, [X + (325 - Y) * ti, 325]], TC.soluk, 1.6, { kesik: [7, 6], oran: f === "gecis" ? e(0.5, 0.7) : 1 }); isin(ctx, [A, B, C, [C[0] + L * ti, 325]], g);
  const k = kayma(t, i), u = 34, Q = [C[0] + u * Math.sin(i * DER), C[1] + u * Math.cos(i * DER)]; if (k > 3) saydam(ctx, f === "gecis" ? e(0.65, 0.8) : 1, () => kalem(ctx, [Q, [Q[0] + k * Math.cos(i * DER), Q[1] - k * Math.sin(i * DER)]], TC.ivme, 3.4));
  const sag = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 352, y, { renk, ag: 700 })), K = `Kayma: ${(k / 12).toFixed(1).replace(".", ",")} cm`;
  if (f === "gecis") { sag(1, "Cam levha", 90); sag(e(0.5, 0.65), "Çıkan ışın gelene", 140); sag(e(0.5, 0.65), "paraleldir", 168); sag(e(0.7, 0.85), K, 218, TC.ivme); }
  if (f === "kalinlik") { sag(1, "Levha kalınlaşıyor", 90); sag(1, K, 140, TC.ivme); sag(e(0.65, 0.8), "Kalınlık 2 kat,", 190); sag(e(0.65, 0.8), "kayma 2 kat", 218); }
  if (f === "aci") { sag(1, `Gelme açısı ${Math.round(i)}°`, 90, TC.konum); sag(1, K, 140, TC.ivme); sag(e(0.78, 0.9), "Dik gelen ışın", 190); sag(e(0.78, 0.9), "hiç kaymaz", 218); }
}
export const model = { kayma };
