// `angledForce` (10. sınıf İş, Enerji ve Güç, ek bilgi; web'e özel, 2026-12-24): açılı kuvvetin işi; 100 N, 37°, 5 m → 400 J; açı büyüdükçe iş azalır.
import { TC, saydam, evre, kalem, ok, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { kutucuk } from "./_enerjiMavi.js";
import { yol, ond, grafik } from "./_yol.js";
export const fazlar = [{ name: "bilesen", duration: 6 }, { name: "is", duration: 7 }, { name: "aci", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), Y = 250, a = f === "aci" ? 90 * sinirla(p / 0.8) : 37, r = a * Math.PI / 180, c = f === "aci" ? Math.cos(r) : 0.8, sn = f === "aci" ? Math.sin(r) : 0.6, d = f === "is" ? 5 * sinirla(p / 0.65) : 0, X = (m) => 90 + 30 * m, x = X(d), F = 120; arka(ctx, w, h, kare, ortam);
  if (f !== "aci") yol(ctx, Y, X, [0, 1, 2, 3, 4, 5], { x1: 360 }); else kalem(ctx, [[20, Y], [320, Y]], TC.cizgi, 2.4); kutucuk(ctx, x - 56, Y - 44, 56, 44, TC.konum); const O = [x, Y - 24], U = [x + F * c, Y - 24 - F * sn];
  ok(ctx, ...O, ...U, TC.kuvvet, 3.8); yazi(ctx, "100 N", U[0] + (a > 60 ? 12 : -6), U[1] - 14, { renk: TC.kuvvet, ag: 700 }); const g = f === "bilesen" ? e(0.2, 0.5) : 1; if (c > 0.03) { saydam(ctx, g, () => { ok(ctx, ...O, U[0], O[1], TC.hiz, 3.6); kalem(ctx, [U, [U[0], O[1]]], TC.soluk, 1.6, { kesik: [5, 5] }); }); if (F * c > 70) saydam(ctx, g, () => yazi(ctx, `${ond(100 * c)} N`, O[0] + F * c / 2 + 12, O[1] + 14, { hiza: "center", renk: TC.hiz, ag: 700 })); }
  if (a > 12) { kalem(ctx, Array.from({ length: 13 }, (_, i) => [O[0] + 34 * Math.cos(r * i / 12), O[1] - 34 * Math.sin(r * i / 12)]), TC.cizgi, 1.6); if (a < 70) yazi(ctx, `${ond(a)}°`, O[0] + 50 * Math.cos(r / 2), O[1] - 50 * Math.sin(r / 2), { hiza: "center", boyut: 16 }); }
  const s = (q, m, y, renk = TC.cizgi) => saydam(ctx, q, () => yazi(ctx, m, 372, y, { renk, ag: 700 }));
  if (f === "bilesen") { s(1, "Kuvvet yola açılı", 110); s(e(0.2, 0.5), "Yol yönündeki parça:", 160, TC.hiz); s(e(0.2, 0.5), "100 · cos 37° = 80 N", 190, TC.hiz); s(e(0.6, 0.8), "Dik parça iş yapmaz", 240); }
  if (f === "is") { s(1, "*W* = *F*·cos *α*·Δ*x*", 110, TC.hiz); s(1, `Δ*x* = ${ond(d, 1)} m`, 160, TC.konum); s(e(0.68, 0.82), "*W* = 80 · 5 = 400 J", 210, TC.hiz); }
  if (f === "aci") { const A = grafik(ctx, { x: 396, y: 130, w: 150, h: 130 }, { x: [0, 90], y: [0, 550], xs: [30, 60, 90], ys: [250, 500], yAd: "*W* (J)", xAd: "*α* (°)", renk: TC.hiz }); A.egri((z) => 500 * Math.cos(z * Math.PI / 180), 0, a, TC.hiz); A.nokta(a, 500 * c, TC.hiz); yazi(ctx, `*α* = ${ond(a)}°,  *W* = ${ond(500 * c)} J`, 180, 310, { hiza: "center", ag: 700, renk: TC.hiz }); saydam(ctx, e(0.82, 0.95), () => yazi(ctx, "Kuvvet yola dik olunca iş sıfırdır.", 292, 350, { hiza: "center", ag: 700 })); }
}
