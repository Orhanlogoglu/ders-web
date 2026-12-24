// `sphericalMirrorBasics` (11. sınıf Optik; web'e özel, 2026-12-24): küreden kesilen ayna; M, T, F, asal eksen, f = R/2; çukur toplar, tümsek dağıtır.
import { TC, saydam, evre, kalem, olcuYatay, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, normal, nokta } from "./_optik.js";
export const fazlar = [{ name: "kure", duration: 6 }, { name: "eleman", duration: 6 }, { name: "yasa", duration: 6 }, { name: "cukur", duration: 6 }, { name: "tumsek", duration: 6 }];
const Y = 185;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = f === "tumsek", R = 230, TX = T ? 300 : 440, MX = T ? TX + R : TX - R, U = 0.6, yuz = (a) => (T ? [MX - R * Math.cos(a), Y - R * Math.sin(a)] : [MX + R * Math.cos(a), Y - R * Math.sin(a)]);
  const yay = (a0, a1, r = 0) => Array.from({ length: 41 }, (_, i) => { const a = a0 + (a1 - a0) * i / 40; return T ? [MX - (R - r) * Math.cos(a), Y - (R - r) * Math.sin(a)] : [MX + (R + r) * Math.cos(a), Y - (R + r) * Math.sin(a)]; }), alt = (g, m, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 292, 368, { hiza: "center", ag: 700, renk }));
  if (f === "kure") saydam(ctx, 1 - 0.75 * e(0.5, 0.7), () => kalem(ctx, yay(-0.86, 0.86), TC.soluk, 1.6, { kesik: [6, 5] }));
  kalem(ctx, yay(-U, U), TC.cizgi, 4); for (let a = -U + 0.03; a < U; a += 0.055) { const [x, y] = yuz(a); kalem(ctx, [[x, y], [x + 10, y + 6]], alfaRenk(TC.cizgi, 0.5), 1.2); }
  const n = (x, m, g = 1) => saydam(ctx, g, () => { ctx.beginPath(); ctx.arc(x, Y, 4.5, 0, 7); ctx.fillStyle = TC.konum; ctx.fill(); yazi(ctx, m, x, Y + 22, { hiza: "center", renk: TC.konum, ag: 800 }); });
  kalem(ctx, [[20, Y], [565, Y]], TC.soluk, 1.4, { oran: f === "kure" ? e(0.7, 0.9) : 1 });
  if (f === "kure") { n(MX, "M", e(0.15, 0.3)); saydam(ctx, e(0.2, 0.4), () => [-0.5, 0, 0.5].forEach((a) => kalem(ctx, [[MX, Y], yuz(a)], TC.soluk, 1.3, { kesik: [5, 5] }))); alt(e(0.5, 0.7), "Küresel ayna bir kürenin parçasıdır; M merkezidir."); }
  if (f === "eleman") { n(MX, "M"); n(TX, "T", e(0, 0.12)); n((MX + TX) / 2, "F", e(0.2, 0.35)); saydam(ctx, e(0.4, 0.55), () => { olcuYatay(ctx, 268, MX, TX, TC.hiz); etik(ctx, "*R*", (MX + TX) / 2, 268, { renk: TC.hiz }); }); saydam(ctx, e(0.6, 0.75), () => { olcuYatay(ctx, 308, (MX + TX) / 2, TX, TC.ivme); etik(ctx, "*f* = *R* / 2", (MX + 3 * TX) / 4, 332, { renk: TC.ivme }); }); etik(ctx, "asal eksen", 80, Y - 18, { renk: TC.soluk }); }
  if (f === "yasa") { n(MX, "M"); n(TX, "T"); const a = 0.42, P = yuz(a), S = [40, 150], g = Math.atan2(P[1] - S[1], P[0] - S[0]), u = Math.atan2(P[1] - Y, P[0] - MX), r = 2 * u - g; isin(ctx, [S, P], e(0, 0.3)); saydam(ctx, e(0.3, 0.42), () => { kalem(ctx, [[MX, Y], P], TC.soluk, 1.8, { kesik: [6, 5] }); etik(ctx, "normal", MX + 78, Y - 14, { renk: TC.soluk }); }); isin(ctx, [P, [P[0] - 240 * Math.cos(r), P[1] - 240 * Math.sin(r)]], e(0.45, 0.75), { renk: TC.ivme }); alt(e(0.6, 0.75), "Normal, noktayı M'ye bağlar; her noktada *i* = *r*."); }
  if (f === "cukur" || T) {
    const F = (MX + TX) / 2; n(F, "F", e(0.45, 0.6)); n(MX, "M");
    for (const y of [-78, -40, 40, 78]) { const q = Math.asin(Math.abs(y) / R) * Math.sign(-y), P = yuz(q), k = (Y - P[1]) / (F - P[0]), son = T ? 60 : Math.max(60, F - 105); isin(ctx, [[40, P[1]], P], e(0, 0.3)); if (T) { isin(ctx, [P, [P[0] - 190, P[1] - 190 * k]], e(0.3, 0.6), { renk: TC.ivme }); kalem(ctx, [P, [F, Y]], TC.ivme, 1.6, { kesik: [6, 6], oran: e(0.6, 0.8) }); } else isin(ctx, [P, [F, Y], [son, Y + (son - F) * k]], e(0.3, 0.7), { renk: TC.ivme }); }
    alt(e(0.7, 0.85), T ? "Tümsek ayna dağıtır: uzantılar arkadaki F'de toplanır." : "Çukur ayna paralel ışınları F'de toplar.");
  }
}
