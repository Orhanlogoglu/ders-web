// `verticalCircleTeknik` sahnesi: `verticalCircle`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Düşey çemberde ipe bağlı cisim. Model, evreler ve metinler verticalCircle.js'ten alınır (12. sınıf eski görünümde kalır).
import { alfaRenk, pencere, yumusat, kesikli } from "../anim/cizim.js";
import { TC, tebesirCiz, kalem, yorunge } from "../anim/teknikCizim.js";
import { RENKLER, konum as konumDaire, hizYonu, merkezYonu, etk, satir, okE, kure, pimUst, arkaZemin, dolgu, cizgi, levha, yay, cemberYolu, ipCiz } from "./horizontalCircleTeknik.js";
import { fazlar, gerilme } from "./verticalCircle.js";
export { fazlar };

const D = Math.PI / 180;
const C = { x: 292, y: 215 }, R = 95, BR = 13, U = 22;     // merkez, yarıçap, top, m·g oku (px)
const HIZ_UZ = 46;                                          // v oku (px)
const nokta = (a) => konumDaire(a, R, C);

function cember(ctx, c = C, r = R, a0 = null, a1 = null) { cemberYolu(ctx, c, r, a0, a1); }
function ip(ctx, a, b, alfa = 1) { ipCiz(ctx, a, b, alfa); }

/** Top α açısında; kare.ilerleme'ye göre α0→α1. Döndürür: nokta. */
/** Top α açısında; a0 verilirse a0→α geçilen yay silik görünür. */
function topCiz(ctx, a, a0 = null) {
  const b = nokta(a);
  cember(ctx, C, R, a0, a); ip(ctx, C, b); pimUst(ctx, C.x, C.y); kure(ctx, b.x, b.y, BR);
  return b;
}

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("top"), a = (0 + 90 * yumusat(pencere(p, 0, 0.3))) * D, b = topCiz(ctx, a, 0);
  const f = (x0, x1) => yumusat(pencere(p, x0, x1));
  okE(ctx, b.x, b.y, hizYonu(a), HIZ_UZ, RENKLER.hiz, 5, f(0.28, 0.4));
  etk(ctx, "v", b.x - HIZ_UZ - 14, b.y - 4, { renk: RENKLER.hiz, italik: true, alfa: f(0.34, 0.46) });
  if (p > 0.3) {
    okE(ctx, b.x - 12, b.y, { x: 0, y: 1 }, 2 * U, RENKLER.gerilme, 5, f(0.4, 0.55));
    etk(ctx, "Fᵢₚ", b.x - 44, b.y + 40, { renk: RENKLER.gerilme, italik: true, alfa: f(0.45, 0.6) });
    okE(ctx, b.x + 12, b.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.55, 0.7));
    etk(ctx, "m·g", b.x + 50, b.y + 28, { renk: RENKLER.agirlik, italik: true, alfa: f(0.6, 0.75) });
    okE(ctx, b.x + 86, b.y, { x: 0, y: 1 }, 3 * U, RENKLER.merkezci, 5, f(0.72, 0.88));
    etk(ctx, "Fₘ", b.x + 116, b.y + 44, { renk: RENKLER.merkezci, italik: true, alfa: f(0.78, 0.92) });
  }
  satir(ctx, "en üst: *F*ᵢₚ + *m*·*g* = *m*·*v*² / *r*", 20, 30, { alfa: f(0.6, 0.8), renk: RENKLER.ink });
  satir(ctx, "ikisi de merkeze doğru (aşağı)", 20, 62, { alfa: f(0.8, 1), renk: RENKLER.merkezci });
}

function altBolum(ctx, kare) {
  const p = kare.ilerleme("bottom"), a = (90 + 180 * yumusat(pencere(p, 0, 0.4))) * D, b = topCiz(ctx, a, 90 * D);
  const f = (x0, x1) => yumusat(pencere(p, x0, x1));
  okE(ctx, b.x, b.y, hizYonu(a), HIZ_UZ, RENKLER.hiz, 5, f(0.38, 0.5));
  etk(ctx, "v", b.x + HIZ_UZ + 14, b.y - 4, { renk: RENKLER.hiz, italik: true, alfa: f(0.42, 0.55) });
  if (p > 0.4) {
    okE(ctx, b.x - 12, b.y, { x: 0, y: -1 }, 4 * U, RENKLER.gerilme, 5, f(0.5, 0.65));
    etk(ctx, "Fᵢₚ", b.x - 44, b.y - 62, { renk: RENKLER.gerilme, italik: true, alfa: f(0.55, 0.7) });
    okE(ctx, b.x + 12, b.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.65, 0.78));
    etk(ctx, "m·g", b.x + 50, b.y + 28, { renk: RENKLER.agirlik, italik: true, alfa: f(0.68, 0.8) });
    okE(ctx, b.x + 86, b.y, { x: 0, y: -1 }, 3 * U, RENKLER.merkezci, 5, f(0.76, 0.9));
    etk(ctx, "Fₘ", b.x + 116, b.y - 40, { renk: RENKLER.merkezci, italik: true, alfa: f(0.8, 0.92) });
  }
  satir(ctx, "en alt: *F*ᵢₚ − *m*·*g* = *m*·*v*² / *r*", 20, 30, { alfa: f(0.65, 0.82) });
  satir(ctx, "ağırlık dışa, gerilme merkeze", 20, 62, { alfa: f(0.82, 1), renk: RENKLER.merkezci });
}

function yanBolum(ctx, kare) {
  const p = kare.ilerleme("side"), a = (270 + 90 * yumusat(pencere(p, 0, 0.35))) * D, b = topCiz(ctx, a, 270 * D);
  const f = (x0, x1) => yumusat(pencere(p, x0, x1));
  okE(ctx, b.x, b.y, hizYonu(a), HIZ_UZ, RENKLER.hiz, 5, f(0.33, 0.45));
  etk(ctx, "v", b.x + 18, b.y - HIZ_UZ - 12, { renk: RENKLER.hiz, italik: true, alfa: f(0.38, 0.5) });
  if (p > 0.35) {
    const g = okE(ctx, b.x - BR, b.y, { x: -1, y: 0 }, 3 * U, RENKLER.gerilme, 5, f(0.45, 0.62));
    etk(ctx, "Fᵢₚ = Fₘ", b.x - 100, b.y - 22, { renk: RENKLER.gerilme, italik: true, alfa: f(0.5, 0.65) });
    okE(ctx, b.x, b.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.6, 0.75));
    etk(ctx, "m·g", b.x + 40, b.y + 40, { renk: RENKLER.agirlik, italik: true, alfa: f(0.65, 0.8) });
  }
  satir(ctx, "yanda: *F*ᵢₚ = *m*·*v*² / *r*", 20, 30, { alfa: f(0.55, 0.75), renk: RENKLER.gerilme });
  satir(ctx, "*m*·*g* teğet: merkezcile katkısı yok", 20, 62, { alfa: f(0.78, 0.95), renk: RENKLER.agirlik });
}

function cubukBolum(ctx, kare) {
  const p = kare.ilerleme("compare"), f = (x0, x1) => yumusat(pencere(p, x0, x1));
  // sol: çember ve iki nokta
  const c = { x: 115, y: 215 }, r = 62;
  cember(ctx, c, r);
  for (const [ad, y] of [["üst", c.y - r], ["alt", c.y + r]]) { kure(ctx, c.x, y, 10); etk(ctx, ad, c.x + 40, y + (ad === "üst" ? -2 : 2), { alfa: 1, kalin: true }); }
  etk(ctx, "aynı v", c.x, c.y, { renk: RENKLER.hiz, italik: true });
  // sağ: çubuklar (birim 36 px): Fₘ = m·v²/r = 3 birim
  const taban = 300, u = 36, xs = [345, 485], gen = 64;
  const cizgiY = taban - 3 * u;
  ctx.save(); ctx.globalAlpha = f(0, 0.2); cizgi(ctx, 262, cizgiY, 560, cizgiY, RENKLER.merkezci, 2.4, { kesik: [8, 6] }); ctx.restore();
  etk(ctx, "Fₘ", 276, cizgiY - 16, { renk: RENKLER.merkezci, italik: true, alfa: f(0, 0.2) });
  const kutu = (x, y, h, renk, ic) => { if (h > 0.5) levha(ctx, x, y, gen, h, { renk, ic }); };
  const g1 = f(0.1, 0.45), g2 = f(0.45, 0.7);
  // üst: T = 2 birim (kırmızı) + m·g = 1 birim (kahve, çizgiye tamamlar)
  const xu = xs[0] - gen / 2, xa = xs[1] - gen / 2;
  kutu(xu, taban - 2 * u * g1, 2 * u * g1, RENKLER.gerilme, 0.55);
  if (g2 > 0) { ctx.save(); ctx.globalAlpha = g2; kutu(xu, taban - 3 * u, u, RENKLER.agirlik, 0.5); ctx.restore(); }
  // alt: T = 4 birim (kırmızı), en üstteki 1 birim ağırlığın çıkarıldığı kısım (kahve)
  kutu(xa, taban - 4 * u * g1, 4 * u * g1, RENKLER.gerilme, 0.55);
  if (g2 > 0) { ctx.save(); ctx.globalAlpha = g2; kutu(xa, taban - 4 * u, u, RENKLER.agirlik, 0.28); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = f(0.45, 0.6); ctx.beginPath(); ctx.moveTo(240, taban); ctx.lineTo(570, taban); tebesirCiz(ctx, RENKLER.ink, 2); ctx.restore();
  etk(ctx, "m·g", xu + gen + 34, taban - 2.5 * u, { renk: RENKLER.agirlik, italik: true, alfa: g2 });
  etk(ctx, "m·g", xa + gen + 34 - 2, taban - 3.5 * u - 6, { renk: RENKLER.agirlik, italik: true, alfa: g2 });
  etk(ctx, "üst", xs[0], taban + 20, { alfa: f(0.3, 0.5) }); etk(ctx, "alt", xs[1], taban + 20, { alfa: f(0.3, 0.5) });
  for (const [x, y] of [[xs[0], taban - u], [xs[1], taban - 2 * u]]) etk(ctx, "Fᵢₚ", x, y, { italik: true, alfa: f(0.35, 0.5) });
  satir(ctx, "aynı sürat: ip altta daha çok gerilir", 20, 30, { alfa: f(0.6, 0.8) });
  satir(ctx, "*F*ᵢₚ(alt) − *F*ᵢₚ(üst) = 2·*m*·*g*", 292, 360, { alfa: f(0.8, 1), hiza: "center", renk: RENKLER.gerilme });
}

function asgariBolum(ctx, kare) {
  const p = kare.ilerleme("minspeed"), f = (x0, x1) => yumusat(pencere(p, x0, x1)), a = 90 * D, b = topCiz(ctx, a);
  okE(ctx, b.x, b.y, hizYonu(a), HIZ_UZ / Math.sqrt(3), RENKLER.hiz, 5, f(0, 0.2));
  etk(ctx, "v", b.x - HIZ_UZ / Math.sqrt(3) - 14, b.y - 4, { renk: RENKLER.hiz, italik: true, alfa: f(0.1, 0.25) });
  okE(ctx, b.x, b.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.2, 0.4));
  etk(ctx, "m·g = Fₘ", b.x + 14, b.y + 52, { renk: RENKLER.agirlik, italik: true, alfa: f(0.3, 0.5), hiza: "left" });
  etk(ctx, "Fᵢₚ = 0", b.x - 70, b.y + 70, { renk: RENKLER.gerilme, italik: true, alfa: f(0.4, 0.6) });
  satir(ctx, "sınır: *F*ᵢₚ = 0 ⇒ *m*·*g* = *m*·*v*² / *r*", 20, 30, { alfa: f(0.5, 0.75) });
  satir(ctx, "ip gevşemesin: *v* ≥ √(*g*·*r*)", 20, 62, { alfa: f(0.75, 1), renk: RENKLER.merkezci });
}

function gevsekBolum(ctx, kare) {
  const p = kare.ilerleme("slack"), f = (x0, x1) => yumusat(pencere(p, x0, x1));
  const cl = { x: 150, y: 215 }, cr = { x: 440, y: 215 }, r = 70;
  // sol: v < √(g·r): ip gevşer, cisim parabolle düşer (x = v·t, y = ½·g·t²; v² = 0,5·g·r ⇒ y = x² / (r))
  cember(ctx, cl, r); pimUst(ctx, cl.x, cl.y);
  const s = 56 * f(0.1, 0.8), top = { x: cl.x, y: cl.y - r }, bx = top.x - s, by = top.y + (s * s) / r;
  const parabol = (son) => Array.from({ length: 25 }, (_, i) => { const q = son * i / 24; return [top.x - q, top.y + (q * q) / r]; });
  yorunge(ctx, parabol(56), s > 1 ? parabol(s) : null, TC.hiz);
  const gevsek = f(0.1, 0.3);
  ctx.save(); ctx.beginPath(); ctx.moveTo(cl.x, cl.y);
  const mx = (cl.x + bx) / 2, my = (cl.y + by) / 2, dx = bx - cl.x, dy = by - cl.y, L = Math.hypot(dx, dy);
  ctx.quadraticCurveTo(mx + (dy / L) * 20 * gevsek, my - (dx / L) * 20 * gevsek, bx, by);
  tebesirCiz(ctx, TC.cizgi, 2); ctx.restore();
  kure(ctx, bx, by, BR);
  // sağ: v ≥ √(g·r): dairesel yol, ip gergin
  cember(ctx, cr, r, 90 * D, (90 + 270 * yumusat(pencere(p, 0.05, 0.85))) * D); pimUst(ctx, cr.x, cr.y);
  const al = (90 + 270 * yumusat(pencere(p, 0.05, 0.85))) * D, pb = konumDaire(al, r, cr);
  ip(ctx, cr, pb); kure(ctx, pb.x, pb.y, BR);
  const T = Math.max(0, gerilme(al, 2)) * 20;                          // örnek v² = 2·g·r: T = (2 − sinα)·m·g
  const n = merkezYonu(al); okE(ctx, pb.x, pb.y, n, T, RENKLER.gerilme, 4, 1);
  satir(ctx, "*m*·*v*² / *r* < *m*·*g* ise ip gevşer", 20, 30, { alfa: f(0.3, 0.55), renk: RENKLER.gerilme });
  satir(ctx, "*v* < √(*g*·*r*)", cl.x, 330, { hiza: "center", alfa: f(0.2, 0.4), renk: RENKLER.hiz });
  satir(ctx, "ip gevşer, cisim düşer", cl.x, 362, { hiza: "center", alfa: f(0.4, 0.6) });
  satir(ctx, "*v* ≥ √(*g*·*r*)", cr.x, 330, { hiza: "center", alfa: f(0.6, 0.8), renk: RENKLER.hiz });
  satir(ctx, "ip gergin, çember yolu", cr.x, 362, { hiza: "center", alfa: f(0.75, 0.95) });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  arkaZemin(ctx, kare);
  switch (kare.faz) {
    case "top": ustBolum(ctx, kare); break;
    case "bottom": altBolum(ctx, kare); break;
    case "side": yanBolum(ctx, kare); break;
    case "compare": cubukBolum(ctx, kare); break;
    case "minspeed": asgariBolum(ctx, kare); break;
    case "slack": gevsekBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
