// `loopCoaster` sahnesi (12. sınıf, Düzgün Çembersel Hareket; program dışı): lunapark treninin düşey çemberi (loop);
// düzgün OLMAYAN çembersel hareket. Yalnızca web (Swift karşılığı yok). Sürtünmesiz, enerji korunumlu ideal model.
// Yön ve ifade kuralları (elle doğrulandı; ekranda x sağ, y aşağı; loop içinde SYT (α artar), α = 270° alt, 90° üst):
//  * Enerji: m·g·H = ½·m·v² + m·g·h  ⇒  v(h) = √(2·g·(H − h))  (h: loop altından yükseklik). Alt h=0: en büyük, üst h=2r: en küçük.
//  * Araç loopun İÇİNDEN geçer: raylar araçtan dışarıdadır. Normal kuvvet N raydan araca, yani merkeze doğru.
//      alt:  N − m·g = m·v²/r   (N en büyük)       üst:  N + m·g = m·v²/r   (ikisi merkeze)
//  * H = 3r için v_alt² = 2g·3r = 6·g·r ⇒ N_alt = 7·m·g;  v_üst² = 2g·(3r − 2r) = 2·g·r ⇒ N_üst = m·g.   (oranlar çizilir)
//  * Üstte N ≥ 0 ⇒ v_üst² ≥ g·r. Enerji: m·g·h = ½·m·v_üst² + m·g·2r ⇒ h ≥ 2r + r/2 = 2,5·r  (sürtünmesiz).
//  * Yan nokta (α = 0°, çıkarken yukarı): v² = 2g(H − r) = 4·g·r (H = 3r) ⇒ N = 4·m·g (merkeze, yatay), m·g aşağı = teğet bileşen
//    (harekete zıt): teğetsel ivme −g; net kuvvet = N (sola) + m·g (aşağı): merkeze tam yönelmez.
import { RENK, yazi, alfaRenk, pencere, yumusat, kesikli, yuvarlakDikdortgen } from "../anim/cizim.js";
import { RENKLER, etk, satir, okE, okYanEtiketi } from "./horizontalCircle.js";

export const fazlar = [
  { name: "ramp", duration: 6 },
  { name: "bottom", duration: 4.5 },
  { name: "top", duration: 4.5 },
  { name: "minspeed", duration: 4.5 },
  { name: "height", duration: 6 },
  { name: "tangential", duration: 4.5 },
];

// ---------- Model (saf işlevler) ----------
export const G = 150;                                  // px/s² (gösterim ölçeği; oranlar g'den bağımsızdır)
export const R = 70, YB = 330, LC = { x: 345, y: YB - R }; // loop yarıçapı, rayın alt çizgisi, loop merkezi
/** Enerji korunumu: h yüksekliğinde, H'den bırakılan aracın sürati. */
export const surat = (h, H, g = G) => Math.sqrt(Math.max(0, 2 * g * (H - h)));
/** Loopun tepesinde N = 0 için asgari başlangıç yüksekliği: m·g·h = ½·m·(g·r) + m·g·2r ⇒ 2,5·r. */
export const asgariYukseklik = (r) => 2 * r + 0.5 * r;
/** N/(m·g) alt ve üst noktada (H bırakma yüksekliği): alt = 1 + v²/(g·r), üst = v²/(g·r) − 1. */
export const normalAlt = (H, r = R) => 1 + (2 * (H - 0)) / r;
export const normalUst = (H, r = R) => (2 * (H - 2 * r)) / r - 1;
const D = Math.PI / 180;

// Yol: rampa (kübik Bézier) + düz + loop + çıkış; nokta dizisi ve yay uzunluğu
const yol = (() => {
  const P = [], push = (x, y, tur) => P.push({ x, y, tur });
  const [p0, c1, c2, p3] = [[24, 84], [70, 150], [150, 330], [250, 330]];
  for (let i = 0; i <= 240; i++) { const t = i / 240, a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, d = t ** 3; push(a * p0[0] + b * c1[0] + c * c2[0] + d * p3[0], a * p0[1] + b * c1[1] + c * c2[1] + d * p3[1], "rampa"); }
  for (let i = 1; i <= 24; i++) push(250 + (LC.x - 250) * i / 24, YB, "duz");
  for (let i = 1; i <= 360; i++) { const a = (270 + i) * D; push(LC.x + R * Math.cos(a), LC.y - R * Math.sin(a), "loop"); }
  for (let i = 1; i <= 60; i++) push(LC.x + (570 - LC.x) * i / 60, YB, "cikis");
  P[0].s = 0;
  for (let i = 1; i < P.length; i++) P[i].s = P[i - 1].s + Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
  return P;
})();
const iBas = (H) => yol.findIndex((q) => q.tur === "rampa" && YB - q.y <= H);   // H yüksekliğindeki rampa noktası
const iUst = yol.findIndex((q) => q.tur === "loop" && Math.abs(q.y - (LC.y - R)) < 0.05 && Math.abs(q.x - LC.x) < 1.5);
const iAlt = yol.findIndex((q) => q.tur === "duz" && q.x >= LC.x - 0.01);
const iCik = yol.findIndex((q) => q.tur === "cikis" && q.x >= 470);
const iLoopBas = yol.findIndex((q) => q.tur === "loop");
const iSag = yol.findIndex((q) => q.tur === "loop" && q.x > LC.x + R - 0.5 && q.y < LC.y + 5);  // α ≈ 360° (sağ yan)
const tablolar = new Map();
/** Süre tablosu: bırakmadan i'ye kadar geçen süre (s). */
function zamanTablosu(H) {
  if (tablolar.has(H)) return tablolar.get(H);
  const i0 = iBas(H), t = new Float64Array(yol.length);
  for (let i = i0 + 1; i < yol.length; i++) {
    const ds = yol[i].s - yol[i - 1].s, hm = YB - (yol[i].y + yol[i - 1].y) / 2, v = Math.max(surat(hm, H), 1e-3);
    t[i] = t[i - 1] + ds / v;
  }
  const r = { i0, t, T: t[iCik] };
  tablolar.set(H, r); return r;
}
/** τ anında (0..T) yol indeksi (doğrusal arakesit için kesir de döner). */
export function indeksTau(tau, H) {
  const { i0, t, T } = zamanTablosu(H), x = Math.min(Math.max(tau, 0), T);
  let lo = i0, hi = iCik;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (t[m] <= x) lo = m; else hi = m; }
  const f = t[hi] > t[lo] ? (x - t[lo]) / (t[hi] - t[lo]) : 0;
  return { i: lo, f };
}
function nokta(i, f = 0) {
  const a = yol[i], b = yol[Math.min(i + 1, yol.length - 1)];
  const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
  const j0 = Math.max(0, i - 1), j1 = Math.min(yol.length - 1, i + 2);
  let tx = yol[j1].x - yol[j0].x, ty = yol[j1].y - yol[j0].y; const n = Math.hypot(tx, ty) || 1; tx /= n; ty /= n;
  return { x, y, tx, ty, dx: -ty, dy: tx };            // (dx,dy) = "aşağı" (rayın bulunduğu yan): t'yi +90° döndür
}

// ---------- Çizim ----------
const KAL = 11;                                          // ray ekseninin araç merkezine uzaklığı
function ray(ctx) {
  ctx.fillStyle = "#E7EAEE"; ctx.fillRect(0, 352, 585, 43);
  for (const [w, c] of [[8, "#5C646E"], [4, "#AEB5BD"]]) {
    ctx.beginPath(); yol.forEach((q, i) => { const n = nokta(i), x = q.x + n.dx * KAL, y = q.y + n.dy * KAL; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.stroke();
  }
  // destekler
  ctx.strokeStyle = "#9AA2AB"; ctx.lineWidth = 3;
  for (const x of [60, 140, 220, 320, 470, 540]) { const q = yol.find((p) => p.x >= x && p.tur !== "loop") ?? yol[0]; if (q.y + KAL < 352) { ctx.beginPath(); ctx.moveTo(q.x, q.y + KAL + 3); ctx.lineTo(q.x, 352); ctx.stroke(); } }
}
function arac(ctx, n, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(n.x, n.y); ctx.rotate(Math.atan2(n.ty, n.tx));
  ctx.fillStyle = "rgba(20,24,30,0.0)"; yuvarlakDikdortgen(ctx, -20, -10, 40, 17, 6);
  const g = ctx.createLinearGradient(0, -10, 0, 7); g.addColorStop(0, "#C8372D"); g.addColorStop(1, "#8F2018"); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#4A1410"; ctx.lineWidth = 1.2; ctx.stroke();
  yuvarlakDikdortgen(ctx, -4, -7, 12, 8, 3); ctx.fillStyle = "#EAF2F8"; ctx.fill();
  for (const x of [-12, 12]) { ctx.beginPath(); ctx.arc(x, 9, 3.4, 0, 7); ctx.fillStyle = "#15181C"; ctx.fill(); }
  ctx.restore();
}
const nAt = (p) => ({ x: -p.dx, y: -p.dy });             // N yönü: raydan araca (aşağının tersi)
const noktaAci = (aDeg) => { const a = aDeg * D, x = LC.x + R * Math.cos(a), y = LC.y - R * Math.sin(a); const i = yol.findIndex((q, k) => q.tur === "loop" && Math.hypot(q.x - x, q.y - y) < 0.8 && k > iLoopBas - 1); return nokta(i < 0 ? iLoopBas : i); };
const U = 14, HIZ = 60;
const vOrani = (n, H) => surat(YB - n.y, H) / surat(0, H);

function pill(ctx, metin, x, y, renk, alfa) { etk(ctx, metin, x, y, { renk, alfa, kalin: true }); }

function kosuCiz(ctx, H, tau, ek) {
  const { i, f } = indeksTau(tau, H), n = nokta(i, f);
  return { i, n, v: surat(YB - n.y, H) };
}

function rampaBolum(ctx, kare) {
  const p = kare.ilerleme("ramp"), H = 3 * R, tb = zamanTablosu(H), k = kosuCiz(ctx, H, p * tb.T);
  ray(ctx);
  // başlangıç yükseklik çizgisi
  const b0 = yol[tb.i0]; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(560, b0.y); ctx.strokeStyle = "rgba(125,133,143,0.8)"; ctx.lineWidth = 2; ctx.stroke(); });
  arac(ctx, k.n);
  const L = HIZ * k.v / surat(0, H);
  okE(ctx, k.n.x, k.n.y - 0, { x: k.n.tx, y: k.n.ty }, L, RENKLER.hiz, 5, L > 12 ? 1 : 0);
  if (L > 12) etk(ctx, "v", k.n.x + k.n.tx * (L + 16), k.n.y + k.n.ty * (L + 16), { renk: RENKLER.hiz, italik: true });
  const gecti = (idx) => (k.i >= idx ? 1 : 0);
  pill(ctx, "en hızlı", LC.x, 378, RENKLER.hiz, yumusat(pencere(k.i, iAlt, iAlt + 20)));
  pill(ctx, "en yavaş", LC.x, 150, RENKLER.hiz, yumusat(pencere(k.i, iUst, iUst + 20)));
  satir(ctx, "enerji korunur: alçalınca sürat artar", 186, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)) });
  satir(ctx, "alt: en hızlı   üst: en yavaş", 186, 62, { alfa: yumusat(pencere(k.i, iUst - 10, iUst + 20)), renk: RENKLER.hiz });
}

function altBolum(ctx, kare) {
  const p = kare.ilerleme("bottom"), f = (a, b) => yumusat(pencere(p, a, b)), n = nokta(iAlt);
  ray(ctx); arac(ctx, n);
  const N = nAt(n);
  okE(ctx, n.x, n.y, { x: n.tx, y: n.ty }, HIZ, RENKLER.hiz, 5, f(0, 0.15));
  etk(ctx, "v", n.x + HIZ + 14, n.y - 6, { renk: RENKLER.hiz, italik: true, alfa: f(0.05, 0.2) });
  okE(ctx, n.x - 16, n.y, N, 7 * U, RENKLER.normal, 5, f(0.15, 0.4));
  etk(ctx, "N", n.x + 2, n.y - 7 * U - 2, { renk: RENKLER.normal, italik: true, alfa: f(0.25, 0.45) });
  okE(ctx, n.x + 16, n.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.4, 0.55));
  etk(ctx, "m·g", n.x + 50, n.y + 28, { renk: RENKLER.agirlik, italik: true, alfa: f(0.45, 0.6) });
  okE(ctx, n.x - 62, n.y, N, 6 * U, RENKLER.merkezci, 5, f(0.55, 0.75));
  etk(ctx, "Fₘ", n.x - 86, n.y - 6 * U + 6, { renk: RENKLER.merkezci, italik: true, alfa: f(0.6, 0.78) });
  satir(ctx, "en alt: *N* − *m*·*g* = *m*·*v*² / *r*", 186, 30, { alfa: f(0.55, 0.75) });
  satir(ctx, "*N* en büyük: en ağır hissedilen yer", 186, 62, { alfa: f(0.75, 0.95), renk: RENKLER.normal });
}

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("top"), f = (a, b) => yumusat(pencere(p, a, b)), n = nokta(iUst), N = nAt(n);
  ray(ctx); arac(ctx, n);
  const vu = HIZ / Math.sqrt(3);                                  // v_üst = v_alt / √3 (H = 3r)
  okE(ctx, n.x, n.y, { x: n.tx, y: n.ty }, vu, RENKLER.hiz, 5, f(0, 0.15));
  etk(ctx, "v", n.x - vu - 14, n.y - 14, { renk: RENKLER.hiz, italik: true, alfa: f(0.05, 0.2) });
  okE(ctx, n.x - 14, n.y, N, U, RENKLER.normal, 5, f(0.15, 0.4));
  etk(ctx, "N", n.x - 40, n.y + 30, { renk: RENKLER.normal, italik: true, alfa: f(0.25, 0.45) });
  okE(ctx, n.x + 14, n.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.4, 0.55));
  etk(ctx, "m·g", n.x + 50, n.y + 30, { renk: RENKLER.agirlik, italik: true, alfa: f(0.45, 0.6) });
  okE(ctx, n.x + 74, n.y, N, 2 * U, RENKLER.merkezci, 5, f(0.55, 0.75));
  etk(ctx, "Fₘ", n.x + 104, n.y + 34, { renk: RENKLER.merkezci, italik: true, alfa: f(0.6, 0.78) });
  satir(ctx, "en üst: *N* + *m*·*g* = *m*·*v*² / *r*", 186, 30, { alfa: f(0.55, 0.75) });
  satir(ctx, "ikisi de merkeze doğru (aşağı)", 186, 62, { alfa: f(0.75, 0.95), renk: RENKLER.merkezci });
}

function asgariBolum(ctx, kare) {
  const p = kare.ilerleme("minspeed"), f = (a, b) => yumusat(pencere(p, a, b)), n = nokta(iUst);
  ray(ctx); arac(ctx, n);
  const vm = HIZ / Math.sqrt(3) / Math.SQRT2;                      // v_min² = g·r = v_üst²/2
  okE(ctx, n.x, n.y, { x: n.tx, y: n.ty }, vm, RENKLER.hiz, 5, f(0, 0.15));
  etk(ctx, "v", n.x - vm - 14, n.y - 14, { renk: RENKLER.hiz, italik: true, alfa: f(0.05, 0.2) });
  okE(ctx, n.x, n.y, { x: 0, y: 1 }, U, RENKLER.agirlik, 5, f(0.2, 0.4));
  etk(ctx, "m·g = Fₘ", n.x + 12, n.y + 40, { renk: RENKLER.agirlik, italik: true, alfa: f(0.3, 0.5), hiza: "left" });
  etk(ctx, "N = 0", n.x - 46, n.y + 34, { renk: RENKLER.normal, italik: true, alfa: f(0.4, 0.6) });
  satir(ctx, "sınır: *N* = 0, vagon \"ağırlıksız\"", 186, 30, { alfa: f(0.45, 0.65) });
  satir(ctx, "*v*ₘᵢₙ = √(*g*·*r*)", 186, 62, { alfa: f(0.7, 0.95), renk: RENKLER.merkezci });
}

function yukseklikBolum(ctx, kare) {
  const p = kare.ilerleme("height"), f = (a, b) => yumusat(pencere(p, a, b)), H = 2.5 * R, tb = zamanTablosu(H);
  ray(ctx);
  const b0 = yol[tb.i0];
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(8, b0.y); ctx.lineTo(560, b0.y); ctx.strokeStyle = "rgba(125,133,143,0.8)"; ctx.lineWidth = 2; ctx.stroke(); });
  // yükseklik ölçüsü: yer çizgisinden (loop altı) başlangıca
  const dx = 12; ctx.save(); ctx.globalAlpha = f(0, 0.2); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx, b0.y); ctx.lineTo(dx, YB); ctx.moveTo(dx - 6, b0.y); ctx.lineTo(dx + 6, b0.y); ctx.moveTo(dx - 6, YB); ctx.lineTo(dx + 6, YB); ctx.stroke(); ctx.restore();
  etk(ctx, "h", dx + 16, (b0.y + YB) / 2 - 20, { italik: true, alfa: f(0, 0.2) });
  const tau = yumusat(pencere(p, 0.55, 1)) * 0 + pencere(p, 0.55, 1) * tb.T;
  const { i, f: fr } = indeksTau(tau, H), n = nokta(i, fr);
  arac(ctx, n);
  satir(ctx, "sürtünmesiz: enerji korunur", 186, 30, { alfa: f(0.05, 0.2) });
  satir(ctx, "*m*·*g*·*h* = ½·*m*·*v*² + *m*·*g*·2*r*", 186, 62, { alfa: f(0.2, 0.4), renk: RENKLER.ink });
  satir(ctx, "*N* = 0 üstte: *v*² = *g*·*r*", 186, 94, { alfa: f(0.4, 0.55), renk: RENKLER.normal });
  satir(ctx, "⇒ *h* = 2,5·*r*", 186, 126, { alfa: f(0.52, 0.65), renk: RENKLER.merkezci });
}

function tegetBolum(ctx, kare) {
  const p = kare.ilerleme("tangential"), f = (a, b) => yumusat(pencere(p, a, b));
  const n = nokta(iSag), N = nAt(n), u = 16;
  ray(ctx); arac(ctx, n);
  okE(ctx, n.x, n.y, { x: n.tx, y: n.ty }, 56, RENKLER.hiz, 5, f(0, 0.15));
  etk(ctx, "v", n.x + 18, n.y - 66, { renk: RENKLER.hiz, italik: true, alfa: f(0.05, 0.2) });
  const nn = okE(ctx, n.x - 14, n.y, N, 4 * u, RENKLER.normal, 5, f(0.15, 0.35));
  etk(ctx, "N", n.x - 46, n.y - 24, { renk: RENKLER.normal, italik: true, alfa: f(0.2, 0.4) });
  okE(ctx, n.x, n.y + 6, { x: 0, y: 1 }, u, RENKLER.agirlik, 5, f(0.35, 0.5));
  etk(ctx, "m·g", n.x + 36, n.y + 30, { renk: RENKLER.agirlik, italik: true, alfa: f(0.4, 0.55) });
  okE(ctx, n.x, n.y, { x: -4 * u, y: u }, Math.hypot(4 * u, u), "#2A313B", 4, f(0.55, 0.75));
  etk(ctx, "F net", n.x - 3.4 * u - 22, n.y + 36, { renk: "#2A313B", italik: false, alfa: f(0.6, 0.8) });
  kesikli(ctx, [4, 5], () => { ctx.save(); ctx.globalAlpha = f(0.6, 0.8); ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(LC.x, LC.y); ctx.strokeStyle = RENKLER.merkezci; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); });
  satir(ctx, "sürat değişir: teğetsel ivme var", 186, 30, { alfa: f(0.4, 0.6) });
  satir(ctx, "net kuvvet merkeze tam yönelmez", 186, 62, { alfa: f(0.7, 0.9), renk: "#2A313B" });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  switch (kare.faz) {
    case "ramp": rampaBolum(ctx, kare); break;
    case "bottom": altBolum(ctx, kare); break;
    case "top": ustBolum(ctx, kare); break;
    case "minspeed": asgariBolum(ctx, kare); break;
    case "height": yukseklikBolum(ctx, kare); break;
    case "tangential": tegetBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}

export const model = { surat, asgariYukseklik, normalAlt, normalUst, indeksTau };
