// Optik sahnelerinin ve oyunlarının teknik çizim ortak yardımcıları (11. sınıf Optik, 2026-12-24).
// Işın sarı (TC.konum), ayna/yüzey beyaz, normal ve ölçü soluk, görüntü mavi (TC.hiz).
import { TC, kalem, ok, saydam, disk, alfaRenk, tebesirCiz } from "../anim/teknikCizim.js";
export const DER = Math.PI / 180;
export const nokta = (x, y, r, a) => [x + r * Math.cos(a), y - r * Math.sin(a)]; // a: matematik yönü (yukarı artı)
/** Kırık çizgi ışın; g: çizilen oran. Geçilen her parçanın ortasında yön oku. */
export function isin(ctx, nk, g = 1, { renk = TC.konum, kal = 2.6, kesik = null, okla = true, ince = false } = {}) {
  if (!(g > 0)) return;
  kalem(ctx, nk, renk, ince ? 1.6 : kal, { oran: g, kesik }); if (!okla) return;
  const u = nk.slice(1).map((q, i) => Math.hypot(q[0] - nk[i][0], q[1] - nk[i][1])), T = u.reduce((a, b) => a + b, 0) * Math.min(g, 1); let s = 0;
  u.forEach((L, i) => { if (L > 34 && s + L * 0.56 <= T) { const [x, y] = nk[i], ux = (nk[i + 1][0] - x) / L, uy = (nk[i + 1][1] - y) / L, m = L * 0.5; ok(ctx, x + ux * (m - 8), y + uy * (m - 8), x + ux * (m + 7), y + uy * (m + 7), renk, ince ? 2 : 3); } s += L; });
}
/** Düz ayna; arkası (yon: +1 → çizim yönünün sağı) taranmış. */
export function ayna(ctx, x0, y0, x1, y1, yon = 1, renk = TC.cizgi) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy * yon, ny = ux * yon;
  kalem(ctx, [[x0, y0], [x1, y1]], renk, 3.4); ctx.save(); ctx.beginPath();
  for (let s = 5; s < L; s += 10) { ctx.moveTo(x0 + ux * s, y0 + uy * s); ctx.lineTo(x0 + ux * (s - 5) + nx * 9, y0 + uy * (s - 5) + ny * 9); }
  tebesirCiz(ctx, alfaRenk(renk, 0.55), 1.2); ctx.restore();
}
export const normal = (ctx, x, y, a, r0, r1 = r0) => kalem(ctx, [nokta(x, y, -r0, a), nokta(x, y, r1, a)], TC.soluk, 1.5, { kesik: [6, 5] });
export function aciYay(ctx, x, y, r, a0, a1, renk) { if (Math.abs(a1 - a0) > 0.02) kalem(ctx, Array.from({ length: 19 }, (_, i) => nokta(x, y, r, a0 + (a1 - a0) * i / 18)), renk, 2); }
/** Göz; yon: baktığı yatay yön (+1 sağ). */
export function goz(ctx, x, y, yon = 1, o = 1) {
  const e = (k) => Array.from({ length: 11 }, (_, i) => { const t = -1 + i / 5; return [x + 17 * o * t, y - k * 9 * o * (1 - t * t)]; });
  kalem(ctx, e(1), TC.cizgi, 2); kalem(ctx, e(-1), TC.cizgi, 2); disk(ctx, x + yon * 6 * o, y, 4.4 * o, TC.cizgi);
}
/** Lamba: yanık ise sarı ve ışıltılı. */
export function lamba(ctx, x, y, r = 11, yanik = 1) {
  if (yanik > 0) saydam(ctx, 0.25 * yanik, () => disk(ctx, x, y, r * 1.9, TC.konum));
  disk(ctx, x, y, r, TC.alt); saydam(ctx, yanik, () => disk(ctx, x, y, r, TC.konum)); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); tebesirCiz(ctx, TC.cizgi, 2);
}
/** Cisim/görüntü oku; sanal görüntü kesikli. */
export function cisimOku(ctx, x, y0, y1, renk = TC.cizgi, sanal = false) {
  if (!sanal) return ok(ctx, x, y0, x, y1, renk, 4.4);
  const s = Math.sign(y1 - y0) || 1; kalem(ctx, [[x, y0], [x, y1 - s * 4]], renk, 3.4, { kesik: [7, 5] }); kalem(ctx, [[x - 8, y1 - s * 12], [x, y1], [x + 8, y1 - s * 12]], renk, 3);
}
export const yansit = ([dx, dy], a) => { const tx = Math.cos(a), ty = -Math.sin(a), d = dx * tx + dy * ty; return [2 * d * tx - dx, 2 * d * ty - dy]; }; // a: ayna doğrultusu
/** Işını aynalar ve engeller arasında izler. aynalar: [{x, y, a, u}] (u yarı boy); duvarlar: [[x, y, w, h]]. → {nk, vuran: ayna sırası} */
export function izle(P, yon, aynalar, duvarlar = [], sinir = [8, 62, 632, 384], cok = 8) {
  const nk = [P], vuran = []; let [x, y] = P, [dx, dy] = yon, son = -1;
  for (let k = 0; k < cok; k++) {
    let t = Infinity, m = -1;
    aynalar.forEach((A, i) => { if (i === son) return; const ex = Math.cos(A.a), ey = -Math.sin(A.a), D = dx * ey - dy * ex; if (Math.abs(D) < 1e-9) return; const q = ((A.x - x) * ey - (A.y - y) * ex) / D, s = ((A.x - x) * dy - (A.y - y) * dx) / D; if (q > 1e-6 && q < t && Math.abs(s) <= A.u) { t = q; m = i; } });
    const kes = (q, u, a, b) => { if (q > 1e-6 && q < t && u >= a && u <= b) { t = q; m = -1; } };
    for (const [a, b, w, h] of duvarlar) { if (dx) for (const X of [a, a + w]) { const q = (X - x) / dx; kes(q, y + q * dy, b, b + h); } if (dy) for (const Y of [b, b + h]) { const q = (Y - y) / dy; kes(q, x + q * dx, a, a + w); } }
    const [a, b, c, d] = sinir; if (dx) { const q = ((dx > 0 ? c : a) - x) / dx; if (q < t) { t = q; m = -1; } } if (dy) { const q = ((dy > 0 ? d : b) - y) / dy; if (q < t) { t = q; m = -1; } }
    x += dx * t; y += dy * t; nk.push([x, y]); if (m < 0) break; vuran.push(m); son = m; [dx, dy] = yansit([dx, dy], aynalar[m].a);
  }
  return { nk, vuran };
}
/** Yolun hedefe en yakın geçtiği yer: { d, nk: hedefte kesilmiş yol } */
export function yakin(nk, T) {
  let en = { d: Infinity };
  for (let i = 1; i < nk.length; i++) { const [a, b] = nk[i - 1], [c, e] = nk[i], L = (c - a) ** 2 + (e - b) ** 2, q = Math.min(Math.max(((T[0] - a) * (c - a) + (T[1] - b) * (e - b)) / L, 0), 1), P = [a + q * (c - a), b + q * (e - b)], d = Math.hypot(P[0] - T[0], P[1] - T[1]); if (d < en.d) en = { d, nk: [...nk.slice(0, i), P] }; }
  return en;
}
