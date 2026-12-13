// `powerToHome` sahnesi (11. sınıf Elektrik, İndüksiyon akımı; program içi, bağlama): barajdan eve elektrik. Yalnızca web (Swift karşılığı yok).
// Zincir: baraj/türbin → jeneratör (dönen mıknatıs = rotor, sabit bobinler = stator; gerilim sinüs, 50 Hz) → yükseltici trafo → yüksek gerilim hattı →
// alçaltıcı trafo → ev (220 V). Ayrıntılı trafo anlatımı Transformatörler konusunda; burada yalnızca "gerilim ↑ akım ↓" ilişkisi.
// Model (elle doğrulandı):
//  * Jeneratör: rotor açısı φ; sağdaki stator bobininde akı Φ ∝ cosφ, ε = −dΦ/dt ∝ sinφ. Grafikteki nokta V = sinφ (iki tur = 4π penceresi).
//    Türkiye şebekesi 50 Hz: saniyede 50 tam tur (2 kutuplu rotorda 3000 dev/dk); çizimde dönme yavaşlatılmıştır.
//  * Yükseltici trafo: Vₛ/Vₚ = Nₛ/Nₚ; güç korunur (kayıpsız) Vₚ·Iₚ = Vₛ·Iₛ → gerilim ×k, akım ÷k. Çizimde Nₚ = 3, Nₛ = 8 sarım (yalnızca gösterim).
//  * Hat ısı kaybı P = I²·R: akım ÷k ise kayıp ÷k² (ör. k = 20 → ÷400). Çizimde sayı verilmez; "az" ilişkisi gösterilir.
// Görünüş (Enerji ünitesi stili): baraj duvarı, göl, cebri boru, türbin, jeneratör (gövde, stator bobinleri, dönen mıknatıs),
//   iki trafo (katmanlı çekirdek ve sarımlar), direkler, hat telleri, kablolar ve ev 3B laboratuvarda (elektrik3d.js);
//   akan su ve akım noktaları, N/S harfleri, gerilim grafiği, ısınma parıltısı ve etiketler 2B. WebGL yoksa 2B.
import { yazi as yaziHam, alfaRenk, etiket as etiketHam, yuvarlakDikdortgen, sinirla, pencere, yumusat, karistir } from "../anim/cizim.js";
import { etema, R3, kablo as kablo3, cekirdek as cekirdek3, bobin as bobin3, donukKutu, prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const INK = etema.yazi, SU = "#3F86C6", SU_KOYU = etema.soguk, BETON = "#B7BDC4", BAKIR = "#C77D3C", AKIM = etema.akim, KIRMIZI = etema.kuzey, MAVI = etema.guney, MOR = etema.mor, CELIK = "#8A929B";
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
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

function baraj(ctx, ortam, boyutlu) {
  // göl (3B'de saydam su kütlesi; yüzey çizgisi 2B)
  if (!boyutlu) { const g = ctx.createLinearGradient(0, 58, 0, 200); g.addColorStop(0, "#7DB7EE"); g.addColorStop(1, SU); ctx.fillStyle = g; ctx.fillRect(0, 62, 48, 138); }
  ctx.strokeStyle = SU_KOYU; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(48, 62); ctx.stroke();
  if (!boyutlu) {
    // duvar
    ctx.beginPath(); ctx.moveTo(46, 52); ctx.lineTo(80, 52); ctx.lineTo(100, 200); ctx.lineTo(46, 200); ctx.closePath();
    ctx.fillStyle = BETON; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#7D858F"; ctx.stroke();
    // cebri boru (basınçlı su borusu)
    ctx.fillStyle = "#7D858F"; ctx.fillRect(46, GY - 9, 66, 18);
  }
  ctx.fillStyle = SU; ctx.fillRect(46, GY - 6, 66, 12);        // borudaki su (3B'de kesit görünüşü)
  ctx.fillStyle = "#FFFFFF";
  for (let i = 0; i < 5; i++) { const x = 46 + ((((ortam === null ? 0 : ortam * 50) + i * 13.2) % 66)); ctx.beginPath(); ctx.arc(x, GY, 3, 0, 7); ctx.fill(); }
  // çıkış suyu
  ctx.fillStyle = SU; ctx.fillRect(112, 196, 100, 8);
}
const turbinAcisi = (ortam) => (ortam === null ? 0.5 : ortam * 4);
/** Türbin kanadı (yerel, dönmeden önce): 2B çizimdeki eğrilerin örneklenmiş hâli. */
const KANAT = (() => {
  const q = (p0, p1, p2, n) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; });
  return [[4, -3], ...q([4, -3], [18, -14], [28, -6], 8), [26, 2], ...q([26, 2], [16, -4], [4, 4], 8)];
})();
function turbin(ctx, ortam, boyutlu) {
  const cx = 140, cy = GY, a0 = turbinAcisi(ortam);
  if (boyutlu) return;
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
const rotorAcisi = (ortam) => (ortam === null ? 1.2 : ortam * 2.6);
function jenerator(ctx, ortam, boyutlu) {
  const phi = rotorAcisi(ortam);
  if (!boyutlu) {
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
  }
  // N–S harfleri (dönmeden, uçlara yakın; harfler dönen çubukla birlikte)
  const nx = GX + Math.cos(phi) * 14, ny = GY - Math.sin(phi) * 14, sx = GX - Math.cos(phi) * 14, sy = GY + Math.sin(phi) * 14;
  yazi(ctx, "N", nx, ny, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, "S", sx, sy, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  return phi;
}
function grafik(ctx, phi, alfa) {
  kapsa(ctx, alfa, () => {
    const x0 = 366, y0 = 12, w = 212, h = 104;
    yuvarlakDikdortgen(ctx, x0, y0, w, h, 10); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = etema.kalin; ctx.stroke();
    yazi(ctx, "gerilim", x0 + 10, y0 + 18, { boyut: 20, kalin: true, taban: "middle" });
    const ay = y0 + 66, genis = w - 24, X = (u) => x0 + 12 + u * genis;
    ctx.strokeStyle = alfaRenk(etema.ikincil, 0.45); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0 + 8, ay); ctx.lineTo(x0 + w - 8, ay); ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const u = i / 80, y = ay - 28 * jeneratorGerilimi(u * 4 * Math.PI); i ? ctx.lineTo(X(u), y) : ctx.moveTo(X(u), y); }
    ctx.lineWidth = 3; ctx.strokeStyle = AKIM; ctx.stroke();
    const u = (((phi % (4 * Math.PI)) + 4 * Math.PI) % (4 * Math.PI)) / (4 * Math.PI);
    ctx.beginPath(); ctx.arc(X(u), ay - 28 * jeneratorGerilimi(phi), 6, 0, 7); ctx.fillStyle = KIRMIZI; ctx.fill();
  });
}
function trafoCizim(ctx, x, y, npSol, npSag, vurgu, boyutlu) {
  const w = 72, h = 80;
  if (!boyutlu) {
    ctx.fillStyle = "#E6E9EC"; ctx.fillRect(x, y, w, h); ctx.lineWidth = 3; ctx.strokeStyle = CELIK; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "#F7F9FC"; ctx.fillRect(x + 20, y + 14, w - 40, h - 28); ctx.strokeRect(x + 20, y + 14, w - 40, h - 28);
    const sar = (cx, n) => { for (let i = 0; i < n; i++) { const yy = y + 8 + ((h - 16) * (i + 0.5)) / n; ctx.beginPath(); ctx.moveTo(cx - 14, yy); ctx.lineTo(cx + 14, yy); ctx.lineWidth = n > 6 ? 3 : 4.5; ctx.strokeStyle = BAKIR; ctx.stroke(); } };
    sar(x + 10, npSol); sar(x + w - 10, npSag);
  }
  if (vurgu) { ctx.lineWidth = 3; ctx.strokeStyle = alfaRenk(AKIM, 0.6 * vurgu); ctx.strokeRect(x - 5, y - 5, w + 10, h + 10); }
}
function direk(ctx, x, ust, alt) {
  ctx.strokeStyle = "#6E7781"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x - 14, alt); ctx.lineTo(x, ust); ctx.lineTo(x + 14, alt); ctx.moveTo(x - 9, alt - 22); ctx.lineTo(x + 9, alt - 22);
  ctx.moveTo(x - 17, ust + 8); ctx.lineTo(x + 17, ust + 8); ctx.moveTo(x - 17, ust + 20); ctx.lineTo(x + 17, ust + 20); ctx.moveTo(x - 17, ust + 32); ctx.lineTo(x + 17, ust + 32);
  ctx.stroke();
}
const EV = [492, 290];
function ev(ctx, ortam, acik, boyutlu) {
  const [x, y] = EV;
  if (!boyutlu) {
    ctx.fillStyle = "#F3E3C8"; ctx.fillRect(x, y, 84, 56); ctx.lineWidth = 3; ctx.strokeStyle = "#8F6D47"; ctx.strokeRect(x, y, 84, 56);
    ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x + 42, y - 40); ctx.lineTo(x + 92, y); ctx.closePath(); ctx.fillStyle = "#B5533C"; ctx.fill(); ctx.strokeStyle = "#7A2F1F"; ctx.stroke();
    // pencere (ampul yanar)
    ctx.fillStyle = acik ? alfaRenk("#FFD54F", 0.55 + 0.45 * acik) : "#E7ECF2"; ctx.fillRect(x + 8, y + 10, 26, 26); ctx.lineWidth = 2; ctx.strokeStyle = "#8F6D47"; ctx.strokeRect(x + 8, y + 10, 26, 26);
  }
  if (acik > 0.3) { ctx.save(); ctx.shadowColor = "#FFC107"; ctx.shadowBlur = 18 * acik; ctx.fillStyle = alfaRenk("#FFD54F", boyutlu ? 0.35 : 1); ctx.fillRect(x + 8, y + 10, 26, 26); ctx.restore(); }
  // priz
  if (!boyutlu) {
    yuvarlakDikdortgen(ctx, x + 48, y + 26, 26, 22, 5); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + 56, y + 37, 2.6, 0, 7); ctx.arc(x + 66, y + 37, 2.6, 0, 7); ctx.fill();
}

// ---------- 3B cisimler ----------
const tamRenk = (a, b, t) => {
  const k = (c, s) => (c >> s) & 255;
  return [16, 8, 0].reduce((r, s) => r | (Math.round(karistir(k(a, s), k(b, s), t)) << s), 0);
};
const TELLER_Y = [270, 282, 294];
/** Hat telinin kırık çizgisi (2B'deki ikinci dereceden eğriler örneklenmiş). */
function hatYolu(y) {
  const q = (x0, xc, x1, n) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, u = 1 - t; return [u * u * x0 + 2 * u * t * xc + t * t * x1, u * u * y + 2 * u * t * (y + 8) + t * t * y]; });
  return [[TX + 36, 285], [150, y], ...q(150, 200, 250, 8), ...q(250, 300, 350, 8), [SX - 36, 300]];
}
function trafo3(g, x, y, npSol, npSag, a) {
  const w = 72, h = 80;
  cekirdek3(g, x, y, x + w, y + h, 20, 14, { derinlik: 22, a, kat: 5 });
  for (const [cx, n] of [[x + 10, npSol], [x + w - 10, npSag]])
    bobin3(g, cx, y + h / 2, { eksen: "y", n, aralik: (h - 16) / n, r: 14, rz: 14, tel: n > 6 ? 1.7 : 2.6, a });
}
function direk3(g, x, ust, alt, a) {
  const k = { renk: 0x6e7781, r: 1.7, a, parlak: .6 };
  kablo3(g, [[x - 14, alt], [x, ust], [x + 14, alt]], k);
  for (const [y, yar] of [[alt - 22, 9], [ust + 8, 17], [ust + 20, 17], [ust + 32, 17]]) kablo3(g, [[x - yar, y], [x + yar, y]], k);
}
function cisimler3(g, s) {
  // göl, baraj duvarı, cebri boru, çıkış kanalı
  g.kutu(24, 131, -26, 48, 138, 52, 0x4a8fd4, 0.72, .6).renderOrder = 2;
  prizma(g, 0, 0, [[46, 52], [80, 52], [100, 200], [46, 200]], 56, 0xc3c8ce, { z: -22, parlak: .2, ad: "baraj" });
  g.boru(46, GY, 112, GY, 4, 9, 0x8d969f, 1, .7);
  // türbin: gövde, kanatlar, göbek, mil
  g.sil(140, GY, -3, 33, 8, 0xeef1f4, 1, .3).rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) prizma(g, 140, GY, KANAT, 5, 0x4c7fb5, { z: 4, aci: s.turbin + (i * Math.PI) / 3, parlak: .5, ad: "kanat" });
  g.top(140, GY, 6, 6, R3.koyu, 1, .6);
  g.boru(173, GY, GX - GR + 4, GY, 0, 4, 0x8d969f, 1, .8);
  // jeneratör: gövde, stator bobinleri, rotor (çubuk mıknatıs)
  if (s.aJ > 0.003) {
    const a = s.aJ;
    g.sil(GX, GY, -6, GR, 12, 0xf1f3f5, a, .3).rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) {
      const b = (i * Math.PI) / 2;
      donukKutu(g, GX + Math.cos(b) * (GR - 9), GY + Math.sin(b) * (GR - 9), 14, 30, 14, b, R3.bakir, { a, z: 2, parlak: .7 });
    }
    donukKutu(g, GX + Math.cos(s.phi) * 13, GY - Math.sin(s.phi) * 13, 26, 22, 16, -s.phi, R3.kuzey, { a, z: 4, parlak: .3 });
    donukKutu(g, GX - Math.cos(s.phi) * 13, GY + Math.sin(s.phi) * 13, 26, 22, 16, -s.phi, R3.guney, { a, z: 4, parlak: .3 });
  }
  // yükseltici trafo ve jeneratör kablosu
  if (s.aT > 0.003) {
    kablo3(g, s.yol1, { a: s.aT });
    trafo3(g, TX - 36, TY0, 3, 8, s.aT);
  }
  // direkler ve hat telleri (ısınınca kızarır)
  if (s.aL > 0.003) {
    for (const x of [150, 250, 350]) direk3(g, x, 262, 336, s.aL);
    const renk = tamRenk(0x3c4656, 0xd23a2a, s.isinma);
    for (const y of TELLER_Y) kablo3(g, hatYolu(y), { r: 1.6, renk, a: s.aL, z: 3, parlak: .5 });
  }
  // alçaltıcı trafo
  if (s.aS > 0.003) {
    trafo3(g, SX - 36, TY0, 8, 3, s.aS);
    kablo3(g, [[SX + 36, 300], [EV[0], 300]], { a: s.aS });
  }
  // ev: duvarlar, çatı, pencere (ışık), priz
  if (s.aE > 0.003) {
    const [x, y] = EV, a = s.aE;
    g.kutu(x + 42, y + 28, -14, 84, 56, 40, 0xf3e3c8, a, .2);
    prizma(g, x + 42, y, [[-50, 0], [0, -40], [50, 0]], 52, 0xb5533c, { a, z: -14, parlak: .3, ad: "cati" });
    const p = g.kutu(x + 21, y + 23, 6.5, 26, 26, 2, s.acik ? 0xffd54f : 0xe7ecf2, a, .6);
    if (s.acik) p.material.emissive.set(0xffb300).multiplyScalar(.55 * s.acik);
    g.kutu(x + 61, y + 37, 7, 26, 22, 3, 0xffffff, a, .4);
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const idx = kare.indeks, pi = kare.oynayanIlerleme;
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.setLineDash([]);

  const aJ = gor(kare, 1, 0.3), aT = gor(kare, 2, 0.4), aL = gor(kare, 3, 0.25), aS = gor(kare, 4, 0.4), aE = gor(kare, 5, 0.3);
  const yol1 = [[GX, GY + GR], [GX, ROW2], [TX, ROW2], [TX, TY0]];
  const hamTel = idx === 3 && pi < 0.45;                 // "yükseltilmeseydi": kalın akım, kızaran tel
  const isinma = idx === 3 ? 1 - pencere(pi, 0.4, 0.5) : 0;
  const acik = idx === 5 ? pencere(pi, 0.2, 0.5) : 1;

  // ısınan tellerin parıltısı 3B tellerin arkasında
  if (lab && isinma > 0.01) kapsa(ctx, aL, () => {
    ctx.save(); ctx.shadowColor = alfaRenk(KIRMIZI, 0.9 * isinma); ctx.shadowBlur = 14 * isinma;
    for (const y of TELLER_Y) tel(ctx, hatYolu(y), alfaRenk(KIRMIZI, 0.5 * isinma), 4);
    ctx.restore();
  });
  const boyutlu = lab?.ciz(ctx, g => cisimler3(g, { turbin: turbinAcisi(ortam), phi: rotorAcisi(ortam), aJ, aT, aL, aS, aE, yol1, isinma, acik }));

  // --- Evre 1: baraj ve türbin
  baraj(ctx, ortam, boyutlu);
  turbin(ctx, ortam, boyutlu);

  // --- Evre 2: jeneratör
  let phi = 1.2;
  kapsa(ctx, aJ, () => { phi = jenerator(ctx, ortam, boyutlu); });
  const aG = idx === 1 ? pencere(pi, 0.25, 0.6) : idx > 1 ? 1 - pencere(idx === 5 ? pi : 0, 0, 0.3) : 0;
  grafik(ctx, phi, aG * (idx === 5 ? 1 - pencere(pi, 0, 0.3) : 1));

  // --- Evre 3: yükseltici trafo (telle bağlı)
  kapsa(ctx, aT, () => { if (!boyutlu) tel(ctx, yol1); trafoCizim(ctx, TX - 36, TY0, 3, 8, idx === 2 ? 1 : 0, boyutlu); noktalar(ctx, yol1, 6, 60, ortam, AKIM, 4); });

  // --- Evre 4: yüksek gerilim hattı (direkler, üç tel)
  kapsa(ctx, aL, () => {
    if (!boyutlu) {
      for (const x of [150, 250, 350]) direk(ctx, x, 262, 336);
      for (let i = 0; i < 3; i++) {
        const y = TELLER_Y[i];
        ctx.save();
        if (isinma > 0.01) { ctx.shadowColor = alfaRenk(KIRMIZI, 0.9 * isinma); ctx.shadowBlur = 14 * isinma; }
        ctx.beginPath(); ctx.moveTo(TX + 36, 285); ctx.lineTo(150, y); ctx.quadraticCurveTo(200, y + 8, 250, y); ctx.quadraticCurveTo(300, y + 8, 350, y); ctx.lineTo(SX - 36, 300);
        ctx.lineWidth = 3; ctx.strokeStyle = isinma > 0.01 ? karistirRenk(INK, KIRMIZI, isinma) : INK; ctx.stroke();
        ctx.restore();
      }
    }
    const orta = [[TX + 36, 285], [150, 282], [250, 282], [350, 282], [SX - 36, 300]];
    if (hamTel) noktalar(ctx, orta, 22, 60, ortam, AKIM, 5); else noktalar(ctx, orta, 6, 60, ortam, AKIM, 3);
    if (idx > 3) noktalar(ctx, orta, 6, 60, ortam, AKIM, 3);
  });

  // --- Evre 5: alçaltıcı trafo
  kapsa(ctx, aS, () => { trafoCizim(ctx, SX - 36, TY0, 8, 3, idx === 4 ? 1 : 0, boyutlu); if (!boyutlu) tel(ctx, [[SX + 36, 300], [492, 300]]); noktalar(ctx, [[SX + 36, 300], [492, 300]], 2, 60, ortam, AKIM, 4); });

  // --- Evre 6: ev, prize, bağlayıcı kutu
  kapsa(ctx, aE, () => ev(ctx, ortam, acik, boyutlu));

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
  if (idx === 3) etiket(ctx, hamTel ? "yükseltmeden: tel çok ısınır" : "yüksek gerilim: akım az, ısı kaybı az", 270, 245, { sinirW: w, renk: hamTel ? KIRMIZI : etema.yesil });
  if (idx === 4) etiket(ctx, "gerilim ↓   akım ↑", 270, 245, { opaklik: pencere(pi, 0.35, 0.65), sinirW: w, renk: AKIM });
  if (idx >= 2) etiket(ctx, "yükseltici", TX + 4, 372, { sinirW: w, boyut: 20 });
  if (idx >= 3) etiket(ctx, "yüksek gerilim hattı", 250, 356, { sinirW: w, opaklik: idx === 3 ? pencere(pi, 0.5, 0.7) : 1 });
  if (idx >= 4) etiket(ctx, "alçaltıcı", SX, 372, { sinirW: w });
  if (idx === 5) {
    etiket(ctx, "220 V", 534, 232, { opaklik: pencere(pi, 0.3, 0.55), sinirW: w, renk: AKIM });
    kapsa(ctx, pencere(pi, 0.35, 0.65), () => {
      yuvarlakDikdortgen(ctx, 346, 14, 232, 110, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = MOR; ctx.stroke();
      yazi(ctx, "Santralden eve", 462, 42, { boyut: 22, kalin: true, hiza: "center", taban: "middle", renk: MOR });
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
