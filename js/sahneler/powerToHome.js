// `powerToHome` sahnesi (11. sınıf Elektrik, İndüksiyon akımı; program içi, bağlama): barajdan eve elektrik. Yalnızca web (Swift karşılığı yok).
// Zincir: baraj/türbin → jeneratör (dönen mıknatıs = rotor, sabit bobinler = stator; gerilim sinüs, 50 Hz) → yükseltici trafo → yüksek gerilim hattı →
// alçaltıcı trafo → ev (220 V). Ayrıntılı trafo anlatımı Transformatörler konusunda; burada yalnızca "gerilim ↑ akım ↓" ilişkisi.
// Model (elle doğrulandı):
//  * Jeneratör: rotor açısı φ; sağdaki stator bobininde akı Φ ∝ cosφ, ε = −dΦ/dt ∝ sinφ. Grafikteki nokta V = sinφ (iki tur = 4π penceresi).
//    Türkiye şebekesi 50 Hz: saniyede 50 tam tur (2 kutuplu rotorda 3000 dev/dk); çizimde dönme yavaşlatılmıştır.
//  * Yükseltici trafo: Vₛ/Vₚ = Nₛ/Nₚ; güç korunur (kayıpsız) Vₚ·Iₚ = Vₛ·Iₛ → gerilim ×k, akım ÷k. Çizimde Nₚ = 3, Nₛ = 8 sarım (yalnızca gösterim).
//  * Hat ısı kaybı P = I²·R: akım ÷k ise kayıp ÷k² (ör. k = 20 → ÷400). Çizimde sayı verilmez; "az" ilişkisi gösterilir.
import { RENK, yazi, alfaRenk, etiket, yuvarlakDikdortgen, sinirla, pencere, yumusat, karistir } from "../anim/cizim.js";

export const fazlar = [
  { name: "dam", duration: 4.5 },
  { name: "generator", duration: 5.5 },
  { name: "stepup", duration: 4.5 },
  { name: "line", duration: 5.0 },
  { name: "stepdown", duration: 4.0 },
  { name: "home", duration: 5.0 },
];

// ---------- Model (saf işlevler) ----------
/** Stator bobinindeki emk (birimsiz): ε = sinφ (Φ = cosφ). */
export const jeneratorGerilimi = (phi) => Math.sin(phi);
/** Trafo: gerilim ×k, akım ÷k (kayıpsız). */
export const trafo = (V, I, Np, Ns) => ({ V: (V * Ns) / Np, I: (I * Np) / Ns });
/** Hat ısı kaybı oranı: akım k kat azalırsa kayıp k² kat azalır. */
export const kayipOrani = (k) => 1 / (k * k);

// ---------- Çizim ----------
const INK = RENK.ink, SU = "#2D7FD3", SU_KOYU = "#1B5BA6", BETON = "#B7BDC4", BAKIR = "#C77D3C", AKIM = "#B8620A", KIRMIZI = "#D32F2F", MAVI = "#0066E6", MOR = RENK.elektrik, CELIK = "#8A929B";
const ROW2 = 216;                      // jeneratör telinin yatay kolu (y)
const GX = 255, GY = 150, GR = 46;     // jeneratör
const TX = 60, TY0 = 262;              // yükseltici trafo (üst)
const SX = 435;                        // alçaltıcı trafo merkezi x

const gor = (kare, k, son = 0.35) => (kare.indeks > k ? 1 : kare.indeks === k ? pencere(kare.oynayanIlerleme, 0, son) : 0);
function kapsa(ctx, a, f) { if (!(a > 0.005)) return; ctx.save(); ctx.globalAlpha *= sinirla(a); f(); ctx.restore(); }
function tel(ctx, pts, renk = INK, lw = 4) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
/** Çok kırıklı yol boyunca akan noktalar (akım). */
function noktalar(ctx, pts, n, hiz, ortam, renk, r) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const ofs = ortam === null ? 0 : ortam * hiz;
  ctx.fillStyle = renk;
  for (let k = 0; k < n; k++) {
    let s = (((ofs + (k * L) / n) % L) + L) % L, i = 0;
    while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
    const f = s / seg[i];
    ctx.beginPath(); ctx.arc(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, r, 0, 7); ctx.fill();
  }
}

function baraj(ctx, ortam) {
  // göl
  const g = ctx.createLinearGradient(0, 58, 0, 200); g.addColorStop(0, "#7DB7EE"); g.addColorStop(1, SU);
  ctx.fillStyle = g; ctx.fillRect(0, 62, 48, 138);
  ctx.strokeStyle = SU_KOYU; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(48, 62); ctx.stroke();
  // duvar
  ctx.beginPath(); ctx.moveTo(46, 52); ctx.lineTo(80, 52); ctx.lineTo(100, 200); ctx.lineTo(46, 200); ctx.closePath();
  ctx.fillStyle = BETON; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#7D858F"; ctx.stroke();
  // cebri boru (basınçlı su borusu)
  ctx.fillStyle = "#7D858F"; ctx.fillRect(46, GY - 9, 66, 18);
  ctx.fillStyle = SU; ctx.fillRect(46, GY - 6, 66, 12);
  ctx.fillStyle = "#FFFFFF";
  for (let i = 0; i < 5; i++) { const x = 46 + ((((ortam === null ? 0 : ortam * 50) + i * 13.2) % 66)); ctx.beginPath(); ctx.arc(x, GY, 3, 0, 7); ctx.fill(); }
  // çıkış suyu
  ctx.fillStyle = SU; ctx.fillRect(112, 196, 100, 8);
}
function turbin(ctx, ortam) {
  const cx = 140, cy = GY, a0 = ortam === null ? 0.5 : ortam * 4;
  ctx.beginPath(); ctx.arc(cx, cy, 33, 0, 7); ctx.fillStyle = "#EEF1F4"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#7D858F"; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = a0 + (i * Math.PI) / 3;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(4, -3); ctx.quadraticCurveTo(18, -14, 28, -6); ctx.lineTo(26, 2); ctx.quadraticCurveTo(16, -4, 4, 4); ctx.closePath();
    ctx.fillStyle = "#4C7FB5"; ctx.fill(); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fillStyle = INK; ctx.fill();
  tel(ctx, [[cx + 33, cy], [GX - GR + 4, cy]], "#7D858F", 8);   // mil
}
function jenerator(ctx, ortam) {
  const phi = ortam === null ? 1.2 : ortam * 2.6;
  // gövde ve stator halkası
  ctx.beginPath(); ctx.arc(GX, GY, GR, 0, 7); ctx.fillStyle = "#F1F3F5"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#7D858F"; ctx.stroke();
  for (let i = 0; i < 4; i++) {            // sabit bobinler: 0, 90, 180, 270°
    const a = (i * Math.PI) / 2;
    ctx.save(); ctx.translate(GX + Math.cos(a) * (GR - 9), GY + Math.sin(a) * (GR - 9)); ctx.rotate(a);
    ctx.fillStyle = BAKIR; ctx.fillRect(-7, -15, 14, 30); ctx.strokeStyle = "#7A4A1E"; ctx.lineWidth = 2; ctx.strokeRect(-7, -15, 14, 30);
    ctx.restore();
  }
  // rotor: çubuk mıknatıs
  ctx.save(); ctx.translate(GX, GY); ctx.rotate(-phi);
  ctx.fillStyle = KIRMIZI; ctx.fillRect(0, -11, 26, 22); ctx.fillStyle = MAVI; ctx.fillRect(-26, -11, 26, 22);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-26, -11, 52, 22);
  ctx.restore();
  // N–S harfleri (dönmeden, uçlara yakın; harfler dönen çubukla birlikte)
  const nx = GX + Math.cos(phi) * 14, ny = GY - Math.sin(phi) * 14, sx = GX - Math.cos(phi) * 14, sy = GY + Math.sin(phi) * 14;
  yazi(ctx, "N", nx, ny, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, "S", sx, sy, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  return phi;
}
function grafik(ctx, phi, alfa) {
  kapsa(ctx, alfa, () => {
    const x0 = 366, y0 = 12, w = 212, h = 104;
    yuvarlakDikdortgen(ctx, x0, y0, w, h, 10); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = RENK.cizgi; ctx.stroke();
    yazi(ctx, "gerilim", x0 + 10, y0 + 18, { boyut: 20, kalin: true, taban: "middle" });
    const ay = y0 + 66, genis = w - 24, X = (u) => x0 + 12 + u * genis;
    ctx.strokeStyle = RENK.izgara; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0 + 8, ay); ctx.lineTo(x0 + w - 8, ay); ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const u = i / 80, y = ay - 28 * jeneratorGerilimi(u * 4 * Math.PI); i ? ctx.lineTo(X(u), y) : ctx.moveTo(X(u), y); }
    ctx.lineWidth = 3; ctx.strokeStyle = AKIM; ctx.stroke();
    const u = (((phi % (4 * Math.PI)) + 4 * Math.PI) % (4 * Math.PI)) / (4 * Math.PI);
    ctx.beginPath(); ctx.arc(X(u), ay - 28 * jeneratorGerilimi(phi), 6, 0, 7); ctx.fillStyle = KIRMIZI; ctx.fill();
  });
}
function trafoCizim(ctx, x, y, npSol, npSag, vurgu) {
  const w = 72, h = 80;
  ctx.fillStyle = "#E6E9EC"; ctx.fillRect(x, y, w, h); ctx.lineWidth = 3; ctx.strokeStyle = CELIK; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = "#F7F9FC"; ctx.fillRect(x + 20, y + 14, w - 40, h - 28); ctx.strokeRect(x + 20, y + 14, w - 40, h - 28);
  const sar = (cx, n) => { for (let i = 0; i < n; i++) { const yy = y + 8 + ((h - 16) * (i + 0.5)) / n; ctx.beginPath(); ctx.moveTo(cx - 14, yy); ctx.lineTo(cx + 14, yy); ctx.lineWidth = n > 6 ? 3 : 4.5; ctx.strokeStyle = BAKIR; ctx.stroke(); } };
  sar(x + 10, npSol); sar(x + w - 10, npSag);
  if (vurgu) { ctx.lineWidth = 3; ctx.strokeStyle = alfaRenk(AKIM, 0.6 * vurgu); ctx.strokeRect(x - 5, y - 5, w + 10, h + 10); }
}
function direk(ctx, x, ust, alt) {
  ctx.strokeStyle = "#6E7781"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 14, alt); ctx.lineTo(x, ust); ctx.lineTo(x + 14, alt); ctx.moveTo(x - 9, alt - 22); ctx.lineTo(x + 9, alt - 22);
  ctx.moveTo(x - 17, ust + 8); ctx.lineTo(x + 17, ust + 8); ctx.moveTo(x - 17, ust + 20); ctx.lineTo(x + 17, ust + 20); ctx.moveTo(x - 17, ust + 32); ctx.lineTo(x + 17, ust + 32);
  ctx.stroke();
}
function ev(ctx, ortam, acik) {
  const x = 492, y = 290;
  ctx.fillStyle = "#F3E3C8"; ctx.fillRect(x, y, 84, 56); ctx.lineWidth = 3; ctx.strokeStyle = "#8F6D47"; ctx.strokeRect(x, y, 84, 56);
  ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x + 42, y - 40); ctx.lineTo(x + 92, y); ctx.closePath(); ctx.fillStyle = "#B5533C"; ctx.fill(); ctx.strokeStyle = "#7A2F1F"; ctx.stroke();
  // pencere (ampul yanar)
  ctx.fillStyle = acik ? alfaRenk("#FFD54F", 0.55 + 0.45 * acik) : "#E7ECF2"; ctx.fillRect(x + 8, y + 10, 26, 26); ctx.lineWidth = 2; ctx.strokeStyle = "#8F6D47"; ctx.strokeRect(x + 8, y + 10, 26, 26);
  if (acik > 0.3) { ctx.save(); ctx.shadowColor = "#FFC107"; ctx.shadowBlur = 18 * acik; ctx.fillStyle = "#FFD54F"; ctx.fillRect(x + 8, y + 10, 26, 26); ctx.restore(); }
  // priz
  yuvarlakDikdortgen(ctx, x + 48, y + 26, 26, 22, 5); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + 56, y + 37, 2.6, 0, 7); ctx.arc(x + 66, y + 37, 2.6, 0, 7); ctx.fill();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const idx = kare.indeks, pi = kare.oynayanIlerleme;
  ctx.fillStyle = "#F7F9FC"; ctx.fillRect(0, 0, w, h);
  ctx.setLineDash([]);

  // --- Evre 1: baraj ve türbin
  baraj(ctx, ortam);
  turbin(ctx, ortam);

  // --- Evre 2: jeneratör
  const aJ = gor(kare, 1, 0.3);
  let phi = 1.2;
  kapsa(ctx, aJ, () => { phi = jenerator(ctx, ortam); });
  const aG = idx === 1 ? pencere(pi, 0.25, 0.6) : idx > 1 ? 1 - pencere(idx === 5 ? pi : 0, 0, 0.3) : 0;
  grafik(ctx, phi, aG * (idx === 5 ? 1 - pencere(pi, 0, 0.3) : 1));

  // --- Evre 3: yükseltici trafo (telle bağlı)
  const yol1 = [[GX, GY + GR], [GX, ROW2], [TX, ROW2], [TX, TY0]];
  const aT = gor(kare, 2, 0.4);
  kapsa(ctx, aT, () => { tel(ctx, yol1); trafoCizim(ctx, TX - 36, TY0, 3, 8, idx === 2 ? 1 : 0); noktalar(ctx, yol1, 6, 60, ortam, AKIM, 4); });

  // --- Evre 4: yüksek gerilim hattı (direkler, üç tel)
  const aL = gor(kare, 3, 0.25);
  const tellerY = [270, 282, 294];
  const hamTel = idx === 3 && pi < 0.45;                 // "yükseltilmeseydi": kalın akım, kızaran tel
  const isinma = idx === 3 ? 1 - pencere(pi, 0.4, 0.5) : 0;
  kapsa(ctx, aL, () => {
    for (const x of [150, 250, 350]) direk(ctx, x, 262, 336);
    for (let i = 0; i < 3; i++) {
      const y = tellerY[i];
      ctx.save();
      if (isinma > 0.01) { ctx.shadowColor = alfaRenk(KIRMIZI, 0.9 * isinma); ctx.shadowBlur = 14 * isinma; }
      ctx.beginPath(); ctx.moveTo(TX + 36, 285); ctx.lineTo(150, y); ctx.quadraticCurveTo(200, y + 8, 250, y); ctx.quadraticCurveTo(300, y + 8, 350, y); ctx.lineTo(SX - 36, 300);
      ctx.lineWidth = 3; ctx.strokeStyle = isinma > 0.01 ? karistirRenk(INK, KIRMIZI, isinma) : INK; ctx.stroke();
      ctx.restore();
    }
    const orta = [[TX + 36, 285], [150, 282], [250, 282], [350, 282], [SX - 36, 300]];
    if (hamTel) noktalar(ctx, orta, 22, 60, ortam, AKIM, 5); else noktalar(ctx, orta, 6, 60, ortam, AKIM, 3);
    if (idx > 3) noktalar(ctx, orta, 6, 60, ortam, AKIM, 3);
  });

  // --- Evre 5: alçaltıcı trafo
  const aS = gor(kare, 4, 0.4);
  kapsa(ctx, aS, () => { trafoCizim(ctx, SX - 36, TY0, 8, 3, idx === 4 ? 1 : 0); tel(ctx, [[SX + 36, 300], [492, 300]]); noktalar(ctx, [[SX + 36, 300], [492, 300]], 2, 60, ortam, AKIM, 4); });

  // --- Evre 6: ev, prize, bağlayıcı kutu
  const aE = gor(kare, 5, 0.3);
  kapsa(ctx, aE, () => ev(ctx, ortam, idx === 5 ? pencere(pi, 0.2, 0.5) : 1));

  // --- Etiketler (yalnız şimdiki evre; adlar kalıcı)
  if (idx === 0) {
    etiket(ctx, "baraj", 36, 30, { sinirW: w });
    etiket(ctx, "türbin", 140, 100, { opaklik: pencere(pi, 0.3, 0.6), sinirW: w });
    etiket(ctx, "su düşer → türbin döner", 380, 150, { opaklik: pencere(pi, 0.55, 0.85), sinirW: w, renk: SU_KOYU });
  }
  if (idx === 1) {
    etiket(ctx, "dönen mıknatıs", GX, 88, { opaklik: pencere(pi, 0.15, 0.4), sinirW: w, renk: KIRMIZI });
    etiket(ctx, "50 Hz", 472, 146, { opaklik: pencere(pi, 0.5, 0.8), sinirW: w, renk: AKIM });
  }
  if (idx === 2) etiket(ctx, "gerilim ↑   akım ↓", 270, 245, { opaklik: pencere(pi, 0.35, 0.65), sinirW: w, renk: AKIM });
  if (idx === 3) etiket(ctx, hamTel ? "yükseltmeden: tel çok ısınır" : "yüksek gerilim: akım az, ısı kaybı az", 270, 245, { sinirW: w, renk: hamTel ? KIRMIZI : RENK.dogru });
  if (idx === 4) etiket(ctx, "gerilim ↓   akım ↑", 270, 245, { opaklik: pencere(pi, 0.35, 0.65), sinirW: w, renk: AKIM });
  if (idx >= 2) etiket(ctx, "yükseltici", TX + 4, 372, { sinirW: w, boyut: 20 });
  if (idx >= 3) etiket(ctx, "yüksek gerilim hattı", 250, 356, { sinirW: w, opaklik: idx === 3 ? pencere(pi, 0.5, 0.7) : 1 });
  if (idx >= 4) etiket(ctx, "alçaltıcı", SX, 372, { sinirW: w });
  if (idx === 5) {
    etiket(ctx, "220 V", 534, 232, { opaklik: pencere(pi, 0.3, 0.55), sinirW: w, renk: AKIM });
    kapsa(ctx, pencere(pi, 0.35, 0.65), () => {
      yuvarlakDikdortgen(ctx, 346, 14, 232, 110, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = RENK.elektrik; ctx.stroke();
      yazi(ctx, "Santralden eve", 462, 42, { boyut: 22, kalin: true, hiza: "center", taban: "middle", renk: RENK.elektrik });
      yazi(ctx, "su → dönme → elektrik", 462, 74, { boyut: 20, hiza: "center", taban: "middle" });
      yazi(ctx, "50 Hz, 220 V", 462, 102, { boyut: 20, hiza: "center", taban: "middle", kalin: true, renk: AKIM });
    });
  }
}
function karistirRenk(a, b, t) {
  const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const A = p(a), B = p(b);
  return `rgb(${Math.round(karistir(A[0], B[0], t))},${Math.round(karistir(A[1], B[1], t))},${Math.round(karistir(A[2], B[2], t))})`;
}
