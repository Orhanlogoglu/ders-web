// 9. sınıf Enerji ortak çizimleri: termometre, ısıtıcı, ısı oku, tanecikler (web'e özel, 2026-12-24).
import { TC, kalem, ok, disk, alfaRenk, sinirla } from "../anim/teknikCizim.js";
import { yazi } from "./_manyetikKuvvet.js";
import { dolu, kutucuk } from "./_enerjiMavi.js";
import { ond } from "./_yol.js";
/** Kalori geçen her çizimde görünen küçük not. */
export const calNot = (ctx, x = 574, y = 377) => yazi(ctx, "1 cal = 4,2 J", x, y, { hiza: "right", boyut: 14, renk: TC.soluk });
const D = [[90, 200, 255], [255, 214, 120], [255, 112, 100]];
/** Sıcaklık rengi: soğuk mavi → sarı → sıcak kırmızı (13 basamak). */
export const renkT = (T, a = 0, b = 100) => { const q = Math.round(sinirla((T - a) / (b - a)) * 12) / 6, i = Math.min(Math.floor(q), 1), k = q - i; return "#" + D[i].map((c, j) => Math.round(c + (D[i + 1][j] - c) * k).toString(16).padStart(2, "0")).join(""); };
/** Termometre: (x, y) haznenin ortası. */
export function termo(ctx, x, y, T, { min = 0, max = 100, boy = 110, renk = null, yaz = null, yan = 1 } = {}) {
  const c = renk ?? renkT(T, min, max), k = 14 + (boy - 14) * sinirla((T - min) / (max - min));
  kalem(ctx, [[x - 7, y - 8], [x - 7, y - boy - 8], [x + 7, y - boy - 8], [x + 7, y - 8]], TC.cizgi, 2.4); kalem(ctx, [[x, y], [x, y - k]], c, 7); disk(ctx, x, y, 11, c);
  for (let i = 1; i < 6; i++) kalem(ctx, [[x + 7, y - 14 - (boy - 14) * i / 5], [x + 13, y - 14 - (boy - 14) * i / 5]], TC.soluk, 1.6);
  const s = yaz === null ? `${ond(T, 0)} °C` : yaz; if (s) yazi(ctx, s, x + yan * 18, y - k, { hiza: yan > 0 ? "left" : "right", boyut: 16, renk: c, ag: 700 });
}
/** Elektrikli ısıtıcı: üst yüzeyi y, ortası x. */
export function isitici(ctx, x, y, w, t = 0, acik = true) { kutucuk(ctx, x - w / 2, y, w, 16, TC.cizgi, 0.15, 2.4); const n = Math.floor(w / 14); kalem(ctx, Array.from({ length: n * 2 + 1 }, (_, i) => [x - n * 6 + i * 6, y + 8 + (i % 2 ? 4 : -4)]), acik ? TC.ivme : TC.soluk, 2.6 + (acik ? 0.5 * Math.sin(6 * t) : 0)); }
/** Dalgalı ısı oku. */
export function isiOk(ctx, x0, y0, x1, y1, renk = TC.ivme, t = 0, kal = 3.4, gen = 5) { const L = Math.hypot(x1 - x0, y1 - y0); if (L < 14) return; const a = (x1 - x0) / L, b = (y1 - y0) / L, n = 25, s = L - 13; kalem(ctx, Array.from({ length: n }, (_, i) => { const q = s * i / (n - 1), z = gen * Math.sin(q / 5.5 - 6 * t) * Math.min(1, (s - q) / 10); return [x0 + a * q - b * z, y0 + b * q + a * z]; }), renk, kal); ok(ctx, x0 + a * (L - 15), y0 + b * (L - 15), x1, y1, renk, kal); }
const rs = (i) => { const q = Math.sin(12.9898 * i + 4.1) * 43758.5453; return q - Math.floor(q); };
const uc = (a) => { a = ((a % 2) + 2) % 2; return a < 1 ? a : 2 - a; };
/** Tanecikler. hal: "kati" | "sivi" | "gaz"; v: hız (0–1,5). */
export function parca(ctx, x, y, w, h, { nx = 5, ny = 4, v = 0.5, t = 0, hal = "sivi", renk = TC.hiz, r = 5 } = {}) {
  for (let i = 0; i < nx * ny; i++) { const c = i % nx, s = Math.floor(i / nx); let X, Y;
    if (hal === "gaz") { X = x + r + (w - 2 * r) * uc(2 * rs(i + 1) + v * t * (0.32 + 0.09 * (i % 3))); Y = y + r + (h - 2 * r) * uc(2 * rs(i + 50) + v * t * (0.27 + 0.08 * (i % 4))); }
    else { const A = (hal === "kati" ? 3.6 : 6.5) * v, z = hal === "kati" ? 0 : 0.26, q = hal === "kati" ? 13 : 6; X = x + w * (c + 0.5 + z * Math.sin(12.9 * i)) / nx + A * Math.sin(q * t * (0.6 + 0.6 * v) + 1.7 * i); Y = y + h * (s + 0.5 + z * Math.sin(7.3 * i + 1)) / ny + A * Math.cos(q * 0.9 * t * (0.6 + 0.6 * v) + 2.3 * i); }
    disk(ctx, X, Y, r, renk); }
}
/** Ağzı açık bardak ve içindeki sıvı. */
export function bardak(ctx, x, y, w, h, sev, renk = TC.hiz, a = 0.3) { if (sev > 0) { dolu(ctx, [[x, y], [x + w, y], [x + w, y - sev], [x, y - sev]], renk, a); kalem(ctx, [[x, y - sev], [x + w, y - sev]], renk, 2.2); } kalem(ctx, [[x, y - h], [x, y], [x + w, y], [x + w, y - h]], TC.cizgi, 3); }
