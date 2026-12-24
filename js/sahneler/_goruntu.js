// Küresel ayna ve ince mercekte görüntü: denklem ve özel ışınların çizimi (11. sınıf Optik, 2026-12-24).
// Uzaklıklar cm; f > 0 toplayan (çukur ayna, yakınsak mercek), f < 0 dağıtan. Çizim eleman düzlemine göre (ince eleman yaklaşımı).
import { TC, kalem, alfaRenk, tebesirCiz, disk, saydam } from "../anim/teknikCizim.js";
import { isin, cisimOku } from "./_optik.js";
import { yazi } from "./_manyetikKuvvet.js";
/** 1/f = 1/do + 1/di → { di, m }: di eksi ise sanal; m eksi ise ters. Cisim F'de iken di = Infinity. */
export function goruntu(f, d) { if (Math.abs(d - f) < 1e-9) return { di: Infinity, m: Infinity }; const di = d * f / (d - f); return { di, m: -di / d }; }
/** Eleman ve asal eksen. D: { tur: "ayna"|"mercek", x, y, s (px/cm), f, H (yarı boy) } */
export function eleman(ctx, D, x0, x1, harf = true) {
  const { x, y, s, f, H } = D, c = f > 0 ? 1 : -1; kalem(ctx, [[x0, y], [x1, y]], TC.soluk, 1.4);
  if (D.tur === "ayna") { const e = c * 15, X = (v) => x - e * v * v, nk = Array.from({ length: 25 }, (_, i) => { const v = -1 + i / 12; return [X(v), y + H * v]; }); kalem(ctx, nk, TC.cizgi, 4); ctx.save(); ctx.beginPath(); for (let v = -0.95; v < 1; v += 0.1) { ctx.moveTo(X(v), y + H * v); ctx.lineTo(X(v) + 10, y + H * v + 6); } tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.55), 1.2); ctx.restore(); }
  else { const k = (yon) => Array.from({ length: 25 }, (_, i) => { const v = -1 + i / 12; return [x + yon * (c > 0 ? 13 * (1 - v * v) : 4 + 9 * v * v), y + H * v]; }), A = k(-1), B = k(1).reverse(), nk = [...A, ...B, A[0]]; ctx.beginPath(); nk.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.fillStyle = alfaRenk(TC.hiz, 0.16); ctx.fill(); kalem(ctx, nk, TC.cizgi, 2.4); }
  if (!harf) return; const n = (d, m) => { const X = x + d * s; if (X < x0 + 4 || X > x1 - 4) return; disk(ctx, X, y, 4, TC.konum); yazi(ctx, m, X, y + 20, { hiza: "center", renk: TC.konum, ag: 700, boyut: 18 }); };
  if (D.tur === "ayna") { n(-f, "F"); n(-2 * f, "M"); yazi(ctx, "T", x + 16, y + 20, { hiza: "center", renk: TC.konum, ag: 700, boyut: 18 }); } else { n(-Math.abs(f), "F"); n(Math.abs(f), "F"); n(-2 * Math.abs(f), "2F"); n(2 * Math.abs(f), "2F"); }
}
/**
 * Cismin ucundan çıkan iki ışın. tur: "paralel" (eksene paralel), "tepe" (aynada T, mercekte O), "odak" (F'den / F'ye doğru), "merkez" (aynada M).
 * g: 0…1 çizim oranı; uz: sanal uzantıların oranı. sinir: [x0, x1, y0, y1].
 */
export function ozelIsin(ctx, D, d, h, tur, g, uz, renk, sinir) {
  const { x, y, s, f } = D, ayna = D.tur === "ayna", yon = ayna ? -1 : 1, P = [x - d * s, y - h];
  let ye; if (tur === "paralel") ye = h; else if (tur === "tepe") ye = 0; else if (tur === "odak") ye = -h * f / (d - f); else ye = -h * 2 * f / (d - 2 * f);
  const E = [x, y - ye], eg = ye / f - h / d; // ince eleman: çıkan eğim (eksenden uzaklaşma +) = gelen eğim − ye/f
  const gelen = (ye - h) / d, cikan = gelen - ye / f, git = (L) => [x + yon * L * s, y - (ye + cikan * L)];
  let L = yon > 0 ? (sinir[1] - x) / s : (x - sinir[0]) / s; const t = cikan * s ? ((cikan > 0 ? y - sinir[2] - ye : -(sinir[3] - y) - ye) / cikan) : Infinity; if (t > 0) L = Math.min(L, t);
  isin(ctx, [P, E, git(L)], g, { renk });
  if (uz > 0) { let G = yon > 0 ? (x - sinir[0]) / s : (sinir[1] - x) / s; const { di } = goruntu(f, d); G = Math.min(G, di < 0 ? -di : 15); kalem(ctx, [E, git(-G)], renk, 1.7, { kesik: [7, 6], oran: uz }); }
}
/** Görüntü oku: gerçek dolu, sanal kesikli. */
export function goruntuOku(ctx, D, d, h, a = 1) { const { di, m } = goruntu(D.f, d); if (!isFinite(di)) return; const X = D.x + (D.tur === "ayna" ? -1 : 1) * di * D.s; saydam(ctx, a, () => cisimOku(ctx, X, D.y, D.y - h * m, TC.hiz, di < 0)); return [X, D.y - h * m]; }
