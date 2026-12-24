// 10. sınıf Elektrik sahnelerinin ortak devre çizimleri (mavi teknik çizim, 2026-12-24): tel, pil, lamba, direnç, anahtar, ölçü aleti, akan yükler.
import { TC, kalem, disk, ok, alfaRenk } from "../anim/teknikCizim.js";
import { yazi } from "./_manyetikKuvvet.js";
import { cember, dolu } from "./_enerjiMavi.js";
export const DR = { akim: TC.ivme, volt: TC.konum, direnc: TC.surtunme, elektron: TC.hiz, tel: TC.cizgi };
/** Yerel (u: tel boyunca, v: tele dik) → tuval. dik: tel düşey (u aşağı). */
const yerel = (x, y, dik) => (u, v) => (dik ? [x - v, y + u] : [x + u, y + v]);
/** a–b arası düz tel; bos: [[a'dan uzaklık, yarım boşluk]…] (elemanların yeri). */
export function hat(ctx, a, b, bos = [], renk = DR.tel, kal = 2.6) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), P = (d) => [a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]; let s = 0; for (const [d, g] of [...bos].sort((p, q) => p[0] - q[0])) { if (d - g > s) kalem(ctx, [P(s), P(d - g)], renk, kal); s = d + g; } if (s < L) kalem(ctx, [P(s), P(L)], renk, kal); }
/** Pil(ler): n tane art arda; ters: + uç öbür yanda; terslik: tek tek yön dizisi. Yarım boy: pilBoy(n). + uç dik iken yukarıda, yatayken solda. */
export const pilBoy = (n = 1) => 7 + 11 * (n - 1);
export function pil(ctx, x, y, { n = 1, dik = false, ters = false, yon = null, renk = DR.volt, isaret = true } = {}) { const P = yerel(x, y, dik), B = pilBoy(n); for (let i = 0; i < n; i++) { const t = yon ? yon[i] < 0 : ters, u = -B + 22 * i, a = t ? u + 14 : u, b = t ? u : u + 14; kalem(ctx, [P(a, -19), P(a, 19)], renk, 2.4); kalem(ctx, [P(b, -10), P(b, 10)], renk, 5); if (i < n - 1) kalem(ctx, [P(u + 14, 0), P(u + 22, 0)], DR.tel, 2.4); } if (isaret && !yon) { const e = ters ? 1 : -1; yazi(ctx, "+", ...P(e * (B + 9), dik ? -15 : -17), { hiza: "center", renk, ag: 700, boyut: 18 }); yazi(ctx, "−", ...P(-e * (B + 9), dik ? -15 : -17), { hiza: "center", renk, ag: 700, boyut: 18 }); } }
/** Lamba: halka + çarpı; isik 0–1 parlaklık. */
export function lamba(ctx, x, y, isik = 1, { r = 15, ad = null, adYer = [0, -30], renk = DR.volt } = {}) { const n = Math.max(isik, 0); if (n > 0.02) { ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * (1.6 + 1.8 * n)); g.addColorStop(0, alfaRenk(renk, 0.75 * Math.min(n, 1))); g.addColorStop(1, alfaRenk(renk, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (1.6 + 1.8 * n), 0, 7); ctx.fill(); ctx.restore(); } const c = n > 0.02 ? renk : TC.soluk, k = r * 0.7; cember(ctx, x, y, r, c, 2.6); kalem(ctx, [[x - k, y - k], [x + k, y + k]], c, 2); kalem(ctx, [[x - k, y + k], [x + k, y - k]], c, 2); if (ad) yazi(ctx, ad, x + adYer[0], y + adYer[1], { hiza: "center", ag: 700, renk: c }); }
/** Direnç: zikzak; yarım boy b. */
export function direnc(ctx, x, y, { dik = false, b = 26, renk = DR.direnc, ad = null, adYer = null } = {}) { const P = yerel(x, y, dik); kalem(ctx, [P(-b, 0), ...Array.from({ length: 6 }, (_, i) => P(-b + 2 * b * (i + 0.5) / 6, i % 2 ? 9 : -9)), P(b, 0)], renk, 2.8); if (ad) { const A = adYer ?? (dik ? [20, 0] : [0, -24]); yazi(ctx, ad, x + A[0], y + A[1], { hiza: dik ? (A[0] < 0 ? "right" : "left") : "center", ag: 700, renk }); } }
/** Anahtar: kapali 0–1. */
export function anahtar(ctx, x, y, kapali, { dik = false, renk = DR.tel } = {}) { const P = yerel(x, y, dik), a = -0.6 * (1 - kapali), b = 34; disk(ctx, ...P(-17, 0), 4, renk); disk(ctx, ...P(17, 0), 4, renk); kalem(ctx, [P(-17, 0), P(-17 + b * Math.cos(a), b * Math.sin(a))], renk, 3); }
/** Ölçü aleti: halka içinde A, V ya da Ω; altında değer. */
export function olcer(ctx, x, y, harf, { deger = null, yer = [0, 32], hiza = "center", r = 16 } = {}) { const c = harf === "A" ? DR.akim : harf === "V" ? DR.volt : DR.direnc; dolu(ctx, Array.from({ length: 20 }, (_, i) => [x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]), TC.alt, 1); cember(ctx, x, y, r, c, 2.6); yazi(ctx, harf, x, y + 1, { hiza: "center", renk: c, ag: 700, boyut: 18 }); if (deger) yazi(ctx, deger, x + yer[0], y + yer[1], { hiza, renk: c, ag: 700 }); }
/** Kırık çizgi üstünde 0–1 oranındaki nokta. */
export function yerde(yo, t) { const u = yo.slice(1).map((c, i) => Math.hypot(c[0] - yo[i][0], c[1] - yo[i][1])), top = u.reduce((a, c) => a + c, 0); let d = (((t % 1) + 1) % 1) * top; for (let i = 0; i < u.length; i++) { if (d <= u[i]) return [yo[i][0] + (yo[i + 1][0] - yo[i][0]) * d / u[i], yo[i][1] + (yo[i + 1][1] - yo[i][1]) * d / u[i]]; d -= u[i]; } return yo[yo.length - 1]; }
/** Yol boyunca n nokta; faz 0–1 döngü (artarsa yol yönünde ilerler). */
export function yukler(ctx, yo, faz, n = 12, renk = DR.elektron, r = 3.6) { for (let i = 0; i < n; i++) disk(ctx, ...yerde(yo, i / n + faz), r, renk); }
/** Dikdörtgen devre yolu: sol üstten saat yönünde (pil solda, + yukarıda ise akım yönü). */
export const cevre = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
export const akimOku = (ctx, x, y, yon = [1, 0], ad = "*I*", yer = [0, -18]) => { ok(ctx, x - 17 * yon[0], y - 17 * yon[1], x + 17 * yon[0], y + 17 * yon[1], DR.akim, 3.4); if (ad) yazi(ctx, ad, x + yer[0], y + yer[1], { hiza: "center", renk: DR.akim, ag: 700 }); };
