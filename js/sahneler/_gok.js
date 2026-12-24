// Çembersel hareket ve gök cisimleri sahnelerinin ortak çizimleri (12. sınıf; web'e özel, 2026-12-24).
import { TC, kalem, ok, disk, alfaRenk } from "../anim/teknikCizim.js";
export const PI2 = 2 * Math.PI, YER = "#6FE3FF", GUNES = "#FFE27A", YESIL = "#7BE495", MOR = "#B9A2FF";
export const elips = (cx, cy, a, b, u0 = 0, u1 = PI2, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const u = u0 + (u1 - u0) * i / n; return [cx + a * Math.cos(u), cy - b * Math.sin(u)]; });
export const daire = (ctx, x, y, r, renk = TC.cizgi, kal = 2.4, sec) => kalem(ctx, elips(x, y, r, r), renk, kal, sec);
export function kure(ctx, x, y, r, renk = YER, a = 0.4, kal = 2.6) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = alfaRenk(renk, a); ctx.fill(); daire(ctx, x, y, r, renk, kal); }
/** Dönen teker: a = dönme açısı (rad, saat yönü); tel sayısı n; im: çevredeki işaret noktası. */
export function teker(ctx, x, y, r, a, { n = 6, renk = TC.cizgi, im = TC.konum, dolgu = 0.12, kal = 3 } = {}) { kure(ctx, x, y, r, renk, dolgu, kal); for (let i = 0; i < n; i++) { const u = a + PI2 * i / n; kalem(ctx, [[x, y], [x + r * Math.cos(u), y + r * Math.sin(u)]], alfaRenk(renk, 0.55), 1.6); } disk(ctx, x, y, 3.5, renk); if (im) disk(ctx, x + r * Math.cos(a), y + r * Math.sin(a), 6, im); }
/** Kıvrık ok: a0'dan a1'e (rad; ekran açısı, + saat yönü). */
export function kivrik(ctx, x, y, r, a0, a1, renk = TC.ivme, kal = 3.2, by = 1) { const L = Array.from({ length: 31 }, (_, i) => { const u = a0 + (a1 - a0) * i / 30; return [x + r * Math.cos(u), y + r * by * Math.sin(u)]; }); kalem(ctx, L.slice(0, 25), renk, kal); ok(ctx, ...L[22], ...L[30], renk, kal); }
/** Eksantrik ayrıklık (Kepler denklemi): M ortalama ayrıklık, d dış merkezlik. */
export const ayrik = (M, d) => { let E = M + d * Math.sin(M); for (let i = 0; i < 14; i++) E -= (E - d * Math.sin(E) - M) / (1 - d * Math.cos(E)); return E; };
/** Odağı (x, y)'de, günberisi sağda olan yörüngede M anındaki konum. */
export const yorungede = (x, y, a, d, M) => { const E = ayrik(M, d); return [x + a * (Math.cos(E) - d), y - a * Math.sqrt(1 - d * d) * Math.sin(E)]; };
export const yorungeCiz = (ctx, x, y, a, d, renk = TC.soluk, kal = 2) => kalem(ctx, elips(x - a * d, y, a, a * Math.sqrt(1 - d * d)), renk, kal);
/** Merkezi çekimde atış: yarıçap birimi R = 1, GM = 1; [x, y] noktaları (yüzeye çarpınca biter). */
export function atis(r0, v, sure, { dt = 0.01, R = 1, sinir = 9 } = {}) { let x = 0, y = r0, a = v, b = 0; const L = [[x, y]]; for (let t = 0; t < sure; t += dt) { const q = 1 / Math.hypot(x, y) ** 3; a -= x * q * dt; b -= y * q * dt; x += a * dt; y += b * dt; const r = Math.hypot(x, y); L.push([x, y]); if (r < R || r > sinir) break; } return L; }
export function gunes(ctx, x, y, r = 16) { kure(ctx, x, y, r, GUNES, 0.6); for (let i = 0; i < 8; i++) { const u = PI2 * i / 8; kalem(ctx, [[x + (r + 5) * Math.cos(u), y + (r + 5) * Math.sin(u)], [x + (r + 11) * Math.cos(u), y + (r + 11) * Math.sin(u)]], GUNES, 2.2); } }
