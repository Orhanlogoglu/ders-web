// `twoMasses` (12. sınıf Çembersel Hareket: evrensel çekim yasası; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik, ayrik, yorungede, yorungeCiz, atis, gunes } from "./_gok.js";
export const fazlar = [{ name: "esit", duration: 7 }, { name: "kutle", duration: 7 }, { name: "uzaklik", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 190, cift = (x1, x2, r1, r2, L, y, a1, a2, q = 1) => { kure(ctx, x1, y, r1, TC.konum, 0.45); kure(ctx, x2, y, r2, TC.hiz, 0.45); m(ctx, 1, a1, x1, y, TC.cizgi, "center", 17); m(ctx, 1, a2, x2, y, TC.cizgi, "center", 17); if (L * q > 5) { ok(ctx, x1 + r1, y, x1 + r1 + L * q, y, TC.kuvvet, 4.4); ok(ctx, x2 - r2, y, x2 - r2 - L * q, y, TC.kuvvet, 4.4); } };
  if (f === "esit") { cift(80, 300, 42, 22, 56, Y, "*m*₁", "*m*₂", e(0.1, 0.35)); olcuYatay(ctx, 270, 80, 300, TC.cizgi, e(0.4, 0.6)); m(ctx, e(0.5, 0.7), "*d*", 190, 290, TC.cizgi, "center", 20); satir(ctx, e, [["İki kuvvet eşit ve", TC.kuvvet, 0], ["zıt yönlü.", TC.kuvvet, 0], ["*F* = *G*·*m*₁·*m*₂ / *d*²", TC.konum, 3], ["*G* ≈ 6,67·10⁻¹¹", TC.soluk, 5], ["N·m²/kg²", TC.soluk, 5]], 366, 130); return; }
  if (f === "kutle") { cift(70, 290, 26, 22, 34, 120, "*m*₁", "*m*₂"); m(ctx, 1, "*F*", 180, 96, TC.kuvvet, "center", 20); saydam(ctx, e(0.25, 0.45), () => { cift(70, 290, 33, 22, 68, 260, "2*m*₁", "*m*₂"); yazi(ctx, "2*F*", 180, 232, { hiza: "center", boyut: 20, renk: TC.kuvvet, ag: 700 }); }); satir(ctx, e, [["Kütlelerden biri", 0, 0], ["2 katına çıkarsa", 0, 0], ["kuvvet de 2 katına", TC.kuvvet, 3], ["çıkar.", TC.kuvvet, 3]], 366, 140); return; }
  cift(50, 170, 20, 20, 36, 120, "*m*₁", "*m*₂"); m(ctx, 1, "*F*", 110, 90, TC.kuvvet, "center", 20); olcuYatay(ctx, 158, 50, 170, TC.cizgi, 1); m(ctx, 1, "*d*", 110, 178, TC.cizgi, "center", 18); saydam(ctx, e(0.25, 0.45), () => { cift(50, 290, 20, 20, 15, 262, "*m*₁", "*m*₂"); yazi(ctx, "*F* / 4", 170, 236, { hiza: "center", boyut: 20, renk: TC.kuvvet, ag: 700 }); olcuYatay(ctx, 300, 50, 290, TC.cizgi, 1); yazi(ctx, "2*d*", 170, 322, { hiza: "center", boyut: 18, renk: TC.cizgi, ag: 700 }); }); satir(ctx, e, [["Uzaklık 2 katına", 0, 0], ["çıkarsa kuvvet", 0, 0], ["dörtte birine iner.", TC.kuvvet, 3], ["3 katına çıkarsa", 0, 5], ["dokuzda birine.", TC.kuvvet, 5]], 366, 125);
}
