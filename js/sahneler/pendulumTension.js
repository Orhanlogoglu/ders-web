// `pendulumTension` sahnesi (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-24): sallanan topta ip gerilmesi.
// m = 2 kg, L = 2,5 m, g = 10. Enerji: v² = 2·g·L·(cos θ − cos θ₀); T = m·g·(3·cos θ − 2·cos θ₀). 60°'den: 10 N → en altta 40 N; 90°'den: 0 → 60 N.
import { TC, ok, kalem, saydam, evre, alfaRenk, bilye, disk, yorunge, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "birak", duration: 5 }, { name: "alt", duration: 7 }, { name: "grafik", duration: 9 }, { name: "buyuk", duration: 7 }];
const D = Math.PI / 180, PXX = 170, PYY = 62, L = 158, DT = 0.005;
export const gerilme = (th, th0, m = 2, g = 10) => m * g * (3 * Math.cos(th) - 2 * Math.cos(th0));
/** θ'' = −k·sin θ, durgun bırakma. → { a: açılar (DT adımla), ceyrek: ilk kez en alta varma süresi (s) } */
export function salinim(th0, k = 4, sure = 8) {
  const a = [th0]; let th = th0, w = 0, ceyrek = 0;
  for (let i = 1; i * DT <= sure; i++) { const w1 = w - k * Math.sin(th) * DT / 2; th += w1 * DT; w = w1 - k * Math.sin(th) * DT / 2; a.push(th); if (!ceyrek && th <= 0) ceyrek = i * DT; }
  return { a, ceyrek };
}
const S60 = salinim(60 * D), S90 = salinim(90 * D), aci = (s, t) => s.a[Math.min(Math.round(t / DT), s.a.length - 1)];
const yer = (th) => [PXX - L * Math.sin(th), PYY + L * Math.cos(th)];
function sarkac(ctx, th, th0, g) {
  kalem(ctx, [[PXX - 60, PYY], [PXX + 60, PYY]], TC.cizgi, 3); for (let i = 0; i < 8; i++) kalem(ctx, [[PXX - 54 + 15 * i, PYY], [PXX - 44 + 15 * i, PYY - 11]], TC.soluk, 1.3);
  yorunge(ctx, Array.from({ length: 41 }, (_, i) => yer(th0 * (1 - i / 20))), null); kalem(ctx, [[PXX, PYY], [PXX, PYY + L]], alfaRenk(TC.cizgi, 0.35), 1.3, { kesik: [6, 6] }); const [x, y] = yer(th), T = gerilme(th, th0); kalem(ctx, [[PXX, PYY], [x, y]], TC.cizgi, 2);
  if (g > 0.03) { ok(ctx, x, y, x, y + 40 * g, TC.kuvvet, 4.6); if (T > 1.5) ok(ctx, x, y, x + 2 * T * g * Math.sin(th), y - 2 * T * g * Math.cos(th), TC.konum, 4.6); } bilye(ctx, x, y, 11);
  return [x, y, T];
}
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 350, y, { renk, ag: 700 })), T0 = f === "buyuk" ? 90 * D : 60 * D;
  if (f === "birak") {
    const g = e(0.15, 0.35), [x, y] = sarkac(ctx, T0, T0, g); saydam(ctx, g, () => { etik(ctx, "*m*·*g*", x, y + 58, { renk: TC.kuvvet }); etik(ctx, "*T*", x + 30, y - 34, { renk: TC.konum }); }); etik(ctx, "60°", PXX - 22, PYY + 50);
    sag(1, "*m* = 2 kg,  *L* = 2,5 m", 104); sag(e(0.15, 0.3), "Bırakıldığı an *v* = 0", 154); sag(e(0.4, 0.55), "*T* = *m*·*g*·cos 60°", 204, TC.konum); sag(e(0.6, 0.75), "*T* = 10 N", 240, TC.konum);
  } else if (f === "alt" || f === "buyuk") {
    const s = f === "alt" ? S60 : S90, t = s.ceyrek * Math.min(p / 0.32, 1), son = p >= 0.32, [x, y, T] = sarkac(ctx, son ? 0 : aci(s, t), T0, 1); if (son) ok(ctx, x, y, x + 70, y, TC.hiz, 4);
    if (son) { etik(ctx, "*m*·*g*", x, y + 58, { renk: TC.kuvvet }); etik(ctx, "*T*", x - 18, y - 60, { renk: TC.konum }); etik(ctx, "*v*", x + 84, y, { renk: TC.hiz }); } saydam(ctx, e(0.34, 0.42), () => olcuDusey(ctx, 26, yer(T0)[1], PYY + L, TC.ivme)); saydam(ctx, e(0.34, 0.42), () => etik(ctx, f === "alt" ? "*h* = 1,25 m" : "*h* = 2,5 m", 70, PYY + L + 24, { renk: TC.ivme }));
    const B = f === "buyuk"; sag(1, `*T* = ${Math.round(T)} N`, 104, TC.konum); sag(e(0.42, 0.52), `*v*² = 2·*g*·*h* = ${B ? 50 : 25}`, 154, TC.hiz); sag(e(0.54, 0.64), "*T* − *m*·*g* = *m*·*v*² / *L*", 200); sag(e(0.66, 0.76), B ? "*T* − 20 = 2·50 / 2,5" : "*T* − 20 = 2·25 / 2,5", 236); sag(e(0.78, 0.88), B ? "*T* = 60 N, 3 kat ağırlık" : "*T* = 40 N, 2 kat ağırlık", 286, TC.konum);
  } else {
    const t = 4 * S60.ceyrek * 1.5 * Math.min(p / 0.95, 1), TT = 4 * S60.ceyrek * 1.5, x0 = 384, x1 = 556, Y0 = 310, Y = (T) => Y0 - 4.8 * T, X = (q) => x0 + (x1 - x0) * q / TT, th = aci(S60, t), [, , T] = sarkac(ctx, th, T0, 1);
    ok(ctx, x0, Y0, x1 + 16, Y0, TC.cizgi, 2); ok(ctx, x0, Y0, x0, 90, TC.cizgi, 2); yazi(ctx, "*T* (N)", x0 + 10, 96); yazi(ctx, "süre", x1 + 14, Y0 + 26, { hiza: "right", boyut: 18, renk: TC.soluk });
    for (const [n, m, r] of [[40, "40", TC.soluk], [20, "20", TC.kuvvet], [10, "10", TC.soluk]]) { kalem(ctx, [[x0, Y(n)], [x1, Y(n)]], alfaRenk(r, 0.6), 1.3, { kesik: [6, 5] }); yazi(ctx, m, x0 - 8, Y(n) + 6, { hiza: "right", boyut: 18, renk: r }); }
    kalem(ctx, Array.from({ length: 121 }, (_, i) => { const q = t * i / 120; return [X(q), Y(gerilme(aci(S60, q), T0))]; }), TC.konum, 3.2); disk(ctx, X(t), Y(T), 6, TC.konum); yazi(ctx, `*T* = ${Math.round(T)} N`, 350, 364, { renk: TC.konum, ag: 700 }); yazi(ctx, "en altta en büyük", 60, 300, { ag: 700 }); yazi(ctx, "uçlarda en küçük", 60, 330, { ag: 700 });
  }
  yazi(ctx, { birak: "Top 60°'den bırakılıyor", alt: "En alt noktada", grafik: "Sallanırken ip gerilmesi", buyuk: "90°'den bırakılırsa" }[f], 350, 48, { ag: 800, boyut: 19 });
}
export const model = { gerilme, salinim };
