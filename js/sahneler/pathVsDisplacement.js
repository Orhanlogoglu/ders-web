// `pathVsDisplacement` (10. sınıf Sabit Hızlı Hareket; web'e özel, 2026-12-24): alınan yol ve yer değiştirme; 40 m + 30 m, 400 m pist.
import { TC, saydam, evre, kalem, ok, disk, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { kosucu, ond } from "./_yol.js";
export const fazlar = [{ name: "dik", duration: 8 }, { name: "yarim", duration: 7 }, { name: "tam", duration: 7 }];
const R = 100 / Math.PI;
/** Pistte s metre sonra konum (m); başlangıç alt düz yolun sol ucu. */
export function pist(s) { s = ((s % 400) + 400) % 400; if (s < 100) return [s - 50, -R]; if (s < 200) { const a = (s - 100) / R - Math.PI / 2; return [50 + R * Math.cos(a), R * Math.sin(a)]; } if (s < 300) return [50 - (s - 200), R]; const a = (s - 300) / R + Math.PI / 2; return [-50 + R * Math.cos(a), R * Math.sin(a)]; }
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 352, y, { renk, ag: 700 })); arka(ctx, w, h, kare, ortam);
  if (f === "dik") {
    const O = [60, 300], K = 5.6, u = 70 * sinirla(p / 0.55), P = [O[0] + K * Math.min(u, 40), O[1] - K * Math.max(u - 40, 0)], A = [O[0] + 40 * K, O[1]], B = [A[0], O[1] - 30 * K];
    kalem(ctx, u > 40 ? [O, A, P] : [O, P], TC.konum, 3.4); disk(ctx, ...O, 5, TC.cizgi); yazi(ctx, "O", 40, 312); if (u >= 40) yazi(ctx, "40 m", 172, 322, { hiza: "center", renk: TC.konum, ag: 700 }); if (u >= 70) { yazi(ctx, "30 m", A[0] + 12, 216, { renk: TC.konum, ag: 700 }); yazi(ctx, "B", B[0] + 12, B[1] - 8); }
    if (p > 0.58) { const g = e(0.58, 0.75); ok(ctx, ...O, O[0] + (B[0] - O[0]) * g, O[1] + (B[1] - O[1]) * g, TC.hiz, 3.4); etik(ctx, "50 m", 142, 196, { renk: TC.hiz, a: e(0.7, 0.8) }); } if (u < 70) kosucu(ctx, ...P, { adim: (p * 14) % 1 });
    ok(ctx, 40, 90, 40, 56, TC.soluk, 1.6); yazi(ctx, "kuzey", 52, 66, { renk: TC.soluk }); sag(1, `Alınan yol: ${ond(u)} m`, 110, TC.konum); sag(e(0.7, 0.82), "Yer değiştirme: 50 m", 160, TC.hiz); sag(e(0.7, 0.82), "başlangıçtan bitişe,", 192); sag(e(0.7, 0.82), "en kısa yol", 220); return;
  }
  const s = (f === "tam" ? 200 : 0) + 200 * sinirla(p / 0.75), K = 1.55, T = (m) => { const [x, y] = pist(m); return [182 + K * x, 205 - K * y]; }, D = [...Array(101)].map((_, i) => T(i * 4)), q = T(s), B = T(0), d = Math.hypot(pist(s)[0] - pist(0)[0], pist(s)[1] - pist(0)[1]);
  kalem(ctx, D, TC.soluk, 9 * 0.35); kalem(ctx, [...Array(Math.max(2, Math.ceil(s / 4) + 1))].map((_, i, L) => T(s * i / (L.length - 1))), TC.konum, 3.6); if (d > 4) ok(ctx, ...B, ...q, TC.hiz, 3.2); disk(ctx, ...B, 6, TC.cizgi); yazi(ctx, "başlangıç", B[0], B[1] + 26, { hiza: "center" }); kosucu(ctx, ...q, { adim: (s / 9) % 1, yon: s % 400 < 150 || s > 350 ? 1 : -1, s: 0.85 });
  sag(1, "400 m'lik pist", 90); sag(1, `Alınan yol: ${ond(s)} m`, 140, TC.konum); sag(1, `Yer değiştirme: ${ond(d)} m`, 172, TC.hiz); if (f === "yarim") sag(e(0.78, 0.9), "Yarım tur bitti", 222); else { sag(e(0.78, 0.9), "Başladığı yere döndü:", 222); sag(e(0.78, 0.9), "yer değiştirme sıfır", 250); }
}
