// `verticalCircle` sahnesi (12. sınıf, Düzgün Çembersel Hareket): düşey çemberde ipe bağlı cisim ("ideal": sürat sabit kabul).
// Yalnızca web (Swift karşılığı yok). Gerçekte sürat sabit kalmaz; düzgün olmayan çembersel hareket `loopCoaster` sahnesindedir.
// Yön kuralları (elle doğrulandı; ekranda x sağ, y aşağı; çember SYT, α yatayla açı, α = 90° üst, 270° alt):
//  * konum = (cx + R cosα, cy − R sinα);  hız yönü (−sinα, −cosα): üstte (−1,0) sola, altta (+1,0) sağa, sağ yanda (0,−1) yukarı.
//  * merkeze yön n = (−cosα, +sinα): üstte (0,+1) aşağı, altta (0,−1) yukarı. Ağırlık (0,+1): n bileşeni = +sinα·m·g.
//  * Merkezcil denklem:  T + m·g·sinα = m·v²/r   ⇒   T = m·v²/r − m·g·sinα.
//      üst  (α = 90°):  T + m·g = m·v²/r      (T = m·v²/r − m·g, ağırlık merkeze)
//      alt  (α = 270°): T − m·g = m·v²/r      (T = m·v²/r + m·g, ağırlık dışa)
//      yan  (α = 0°):   T = m·v²/r            (ağırlık teğet)
//  * Aynı v için T_alt − T_üst = 2·m·g.   Üstte T ≥ 0 ⇒ m·v²/r ≥ m·g ⇒ v ≥ √(g·r).
//  * Çizimde örnek: v² / (g·r) = 3 ⇒ T_üst = 2·m·g, T_alt = 4·m·g, Fₘ = 3·m·g (yalnızca oranlar çizilir).
import { RENK, yazi, ok as okCiz, alfaRenk, pencere, yumusat, kesikli } from "../anim/cizim.js";
import { RENKLER, konum as konumDaire, hizYonu, merkezYonu, etk, satir, okE, kure, pimUst } from "./horizontalCircle.js";

export const fazlar = [
  { name: "top", duration: 4.5 },
  { name: "bottom", duration: 4.5 },
  { name: "side", duration: 4 },
  { name: "compare", duration: 4.5 },
  { name: "minspeed", duration: 4.5 },
  { name: "slack", duration: 5 },
];

// ---------- Model (saf işlevler) ----------
export const K = 3;                                  // örnek: v² / (g·r)
/** İp gerilmesi, m·g biriminde: T/(m·g) = k − sinα (k = v²/(g·r)). */
export const gerilme = (alfa, k = K) => k - Math.sin(alfa);
/** En üstte ipin gevşememesi için asgari sürat: √(g·r). */
export const asgariSurat = (g, r) => Math.sqrt(g * r);
const D = Math.PI / 180;
const C = { x: 292, y: 215 }, R = 95, BR = 13, U = 22;     // merkez, yarıçap, top, m·g oku (px)
const HIZ_UZ = 46;                                          // v oku (px)
const nokta = (a) => konumDaire(a, R, C);

function cember(ctx, c = C, r = R) {
  kesikli(ctx, [7, 7], () => { ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 7); ctx.strokeStyle = "rgba(125,133,143,0.85)"; ctx.lineWidth = 2; ctx.stroke(); });
}
function ip(ctx, a, b, alfa = 1) { ctx.save(); ctx.globalAlpha = alfa; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.ip; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); }

/** Top α açısında; kare.ilerleme'ye göre α0→α1. Döndürür: nokta. */
function topCiz(ctx, a) {
  const b = nokta(a);
  cember(ctx); ip(ctx, C, b); pimUst(ctx, C.x, C.y); kure(ctx, b.x, b.y, BR);
  return b;
}

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("top"), a = (0 + 90 * yumusat(pencere(p, 0, 0.3))) * D, b = topCiz(ctx, a);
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
  const p = kare.ilerleme("bottom"), a = (90 + 180 * yumusat(pencere(p, 0, 0.4))) * D, b = topCiz(ctx, a);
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
  const p = kare.ilerleme("side"), a = (270 + 90 * yumusat(pencere(p, 0, 0.35))) * D, b = topCiz(ctx, a);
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
  ctx.save(); ctx.globalAlpha = f(0, 0.2); kesikli(ctx, [8, 6], () => { ctx.beginPath(); ctx.moveTo(262, cizgiY); ctx.lineTo(560, cizgiY); ctx.strokeStyle = RENKLER.merkezci; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore();
  etk(ctx, "Fₘ", 276, cizgiY - 16, { renk: RENKLER.merkezci, italik: true, alfa: f(0, 0.2) });
  const kutu = (x, y, h, renk, kenar) => { ctx.fillStyle = renk; ctx.fillRect(x, y, gen, h); ctx.strokeStyle = kenar; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, gen, h); };
  const g1 = f(0.1, 0.45), g2 = f(0.45, 0.7);
  // üst: T = 2 birim (kırmızı) + m·g = 1 birim (kahve, çizgiye tamamlar)
  const xu = xs[0] - gen / 2, xa = xs[1] - gen / 2;
  kutu(xu, taban - 2 * u * g1, 2 * u * g1, alfaRenk(RENKLER.gerilme, 0.85), RENKLER.gerilme);
  if (g2 > 0) { ctx.save(); ctx.globalAlpha = g2; kutu(xu, taban - 3 * u, u, alfaRenk(RENKLER.agirlik, 0.8), RENKLER.agirlik); ctx.restore(); }
  // alt: T = 4 birim (kırmızı), en üstteki 1 birim ağırlığın çıkarıldığı kısım (kahve)
  kutu(xa, taban - 4 * u * g1, 4 * u * g1, alfaRenk(RENKLER.gerilme, 0.85), RENKLER.gerilme);
  if (g2 > 0) { ctx.save(); ctx.globalAlpha = g2; kutu(xa, taban - 4 * u, u, alfaRenk(RENKLER.agirlik, 0.4), RENKLER.agirlik); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = f(0.45, 0.6); ctx.beginPath(); ctx.moveTo(240, taban); ctx.lineTo(570, taban); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  etk(ctx, "m·g", xu + gen + 34, taban - 2.5 * u, { renk: RENKLER.agirlik, italik: true, alfa: g2 });
  etk(ctx, "m·g", xa + gen + 34 - 2, taban - 3.5 * u - 6, { renk: RENKLER.agirlik, italik: true, alfa: g2 });
  etk(ctx, "üst", xs[0], taban + 20, { alfa: f(0.3, 0.5) }); etk(ctx, "alt", xs[1], taban + 20, { alfa: f(0.3, 0.5) });
  ctx.save(); ctx.globalAlpha = f(0.35, 0.5); yazi(ctx, "Fᵢₚ", xs[0], taban - u, { renk: "#FFF", kalin: true, italik: true, hiza: "center", taban: "middle" }); yazi(ctx, "Fᵢₚ", xs[1], taban - 2 * u, { renk: "#FFF", kalin: true, italik: true, hiza: "center", taban: "middle" }); ctx.restore();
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
  kesikli(ctx, [3, 6], () => { ctx.beginPath(); ctx.moveTo(top.x, top.y); for (let i = 1; i <= 24; i++) { const q = 56 * f(0.1, 0.8) * i / 24; ctx.lineTo(top.x - q, top.y + (q * q) / r); } ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); });
  const gevsek = f(0.1, 0.3);
  ctx.save(); ctx.beginPath(); ctx.moveTo(cl.x, cl.y);
  const mx = (cl.x + bx) / 2, my = (cl.y + by) / 2, dx = bx - cl.x, dy = by - cl.y, L = Math.hypot(dx, dy);
  ctx.quadraticCurveTo(mx + (dy / L) * 20 * gevsek, my - (dx / L) * 20 * gevsek, bx, by);
  ctx.strokeStyle = RENKLER.ip; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
  kure(ctx, bx, by, BR);
  // sağ: v ≥ √(g·r): dairesel yol, ip gergin
  cember(ctx, cr, r); pimUst(ctx, cr.x, cr.y);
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

export const model = { gerilme, asgariSurat };
