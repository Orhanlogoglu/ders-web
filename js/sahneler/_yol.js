// 10. sınıf Kuvvet ve Hareket sahnelerinin ortak çizimleri (mavi teknik çizim, 2026-12-24): grafik, araç, koşucu, tren, yol.
import { TC, saydam, kalem, ok, disk, alfaRenk } from "../anim/teknikCizim.js";
import { yazi } from "./_manyetikKuvvet.js";
export const ond = (v, b = 0) => { const s = Math.abs(v).toFixed(b); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
/** Eksenli grafik. k: çizim alanı {x,y,w,h}; o: {x:[en,çok], y:[en,çok], xs:[…], ys:[…], xAd, yAd, renk}. */
export function grafik(ctx, k, o) {
  const X = (v) => k.x + (v - o.x[0]) / (o.x[1] - o.x[0]) * k.w, Y = (v) => k.y + k.h - (v - o.y[0]) / (o.y[1] - o.y[0]) * k.h, y0 = Y(Math.max(0, o.y[0])), B = o.boyut ?? 16;
  for (const v of o.ys ?? []) { if (v) kalem(ctx, [[k.x, Y(v)], [k.x + k.w, Y(v)]], alfaRenk(TC.cizgi, 0.25), 1, { kesik: [4, 5] }); yazi(ctx, ond(v, v % 1 ? 1 : 0), k.x - 8, Y(v), { hiza: "right", boyut: B, renk: TC.soluk }); }
  for (const v of o.xs ?? []) { kalem(ctx, [[X(v), y0 - 3], [X(v), y0 + 3]], TC.cizgi, 1.4); yazi(ctx, ond(v, Math.min((String(+v.toFixed(2)).split(".")[1] ?? "").length, 2)), X(v), k.y + k.h + 15, { hiza: "center", boyut: B, renk: TC.soluk }); }
  ok(ctx, k.x, y0, k.x + k.w + 13, y0, TC.cizgi, 1.8); ok(ctx, k.x, k.y + k.h, k.x, k.y - 13, TC.cizgi, 1.8); yazi(ctx, o.yAd, k.x + 8, k.y - 17, { renk: o.renk ?? TC.cizgi, ag: 700, boyut: B + 2 }); yazi(ctx, o.xAd ?? "*t* (s)", k.x + k.w + 12, y0 - 16, { hiza: "right", boyut: B, renk: TC.cizgi });
  return { X, Y,
    cizgi: (nk, renk, kal = 3, sec) => kalem(ctx, nk.map(([a, b]) => [X(a), Y(b)]), renk, kal, sec),
    egri: (fn, a, b, renk, kal = 3) => { if (b > a) kalem(ctx, Array.from({ length: 49 }, (_, i) => { const t = a + (b - a) * i / 48; return [X(t), Y(fn(t))]; }), renk, kal); },
    nokta: (a, b, renk, r = 5.5) => disk(ctx, X(a), Y(b), r, renk),
    alan: (nk, renk, a = 0.3) => saydam(ctx, a, () => { ctx.beginPath(); nk.forEach(([p, q], i) => (i ? ctx.lineTo(X(p), Y(q)) : ctx.moveTo(X(p), Y(q)))); ctx.closePath(); ctx.fillStyle = renk; ctx.fill(); }) };
}
const cember = (ctx, x, y, r, renk, kal = 2) => kalem(ctx, Array.from({ length: 21 }, (_, i) => [x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]), renk, kal);
const doldur = (ctx, nk, renk, a = 0.28) => { ctx.beginPath(); nk.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.closePath(); ctx.fillStyle = alfaRenk(renk, a); ctx.fill(); };
/** Yandan otomobil; (x, y): tekerleklerin arasındaki orta nokta, yol yüzeyi. */
export function araba(ctx, x, y, { renk = TC.cizgi, yon = 1, s = 1 } = {}) { const P = [[-30, -8], [-29, -19], [-15, -21], [-7, -32], [11, -32], [19, -21], [30, -18], [31, -8]].map(([a, b]) => [x + yon * s * a, y + s * b]); doldur(ctx, P, renk); kalem(ctx, [...P, P[0]], renk, 2.2); for (const a of [-17, 17]) { disk(ctx, x + s * a, y - 6 * s, 6 * s, "#12407c"); cember(ctx, x + s * a, y - 6 * s, 6 * s, renk); } }
/** Koşan / yürüyen çöp insan; adim: 0–1 döngü (null: duran). */
export function kosucu(ctx, x, y, { renk = TC.cizgi, yon = 1, adim = null, s = 1 } = {}) { const a = adim == null ? 0.25 : Math.sin(adim * 2 * Math.PI), e = yon * s * (adim == null ? 0 : 3); cember(ctx, x + e, y - 41 * s, 6 * s, renk); kalem(ctx, [[x + e, y - 35 * s], [x, y - 17 * s]], renk, 2.6); for (const k of [-1, 1]) { kalem(ctx, [[x, y - 17 * s], [x + k * a * 6 * s + yon * s * 2, y - 9 * s], [x + k * a * 11 * s, y]], renk, 2.4); kalem(ctx, [[x + e, y - 31 * s], [x - k * a * 8 * s, y - 23 * s], [x - k * a * 8 * s + yon * 6 * s, y - 27 * s]], renk, 2); } }
/** Tren: ön ucu x1'de, boyu b piksel. */
export function tren(ctx, on, y, b, { renk = TC.cizgi, yon = 1, h = 26 } = {}) { const a = on - yon * b, P = [[a, y - 4], [a, y - h], [on - yon * 12, y - h], [on, y - h * 0.45], [on, y - 4]]; doldur(ctx, P, renk); kalem(ctx, [...P, P[0]], renk, 2.2); const n = Math.max(2, Math.round(b / 34)); for (let i = 1; i < n; i++) kalem(ctx, [[a + yon * b * i / n, y - h], [a + yon * b * i / n, y - 4]], renk, 1.2); for (let i = 0; i < n; i++) cember(ctx, a + yon * b * (i + 0.5) / n, y - 3, 3, renk, 1.6); }
/** Ölçekli yol: metre → piksel X işlevi, işaretler. */
export function yol(ctx, y, X, isaret, { x0 = 14, x1 = 571, birim = "m", ust = false } = {}) { kalem(ctx, [[x0, y], [x1, y]], TC.cizgi, 2.4); isaret.forEach((m, i) => { kalem(ctx, [[X(m), y], [X(m), y + 7]], TC.cizgi, 1.6); yazi(ctx, ond(m) + (i === isaret.length - 1 ? ` ${birim}` : ""), X(m), y + (ust ? -14 : 19), { hiza: "center", boyut: 16, renk: TC.soluk }); }); }
export const bayrak = (ctx, x, y, renk = TC.ivme, h = 44) => { kalem(ctx, [[x, y], [x, y - h], [x + 20, y - h + 8], [x, y - h + 16]], renk, 2.4); };
