// `metalDetector` sahnesi (11. sınıf Elektrik, İndüksiyon akımı; program dışı zenginleştirme): metal dedektörü. Yalnızca web (Swift karşılığı yok).
// Yandan görünüş: yatay bobin toprağın üstünde, toprakta metal/yalıtkan parçalar. Bobinden alternatif akım → bobin ekseninde yön değiştiren alan B(t) = sin(ωt)
// (yukarı +; çizimde yavaşlatılmış). Metalde ε = −dΦ/dt: dB/dt > 0 iken indüksiyon akımı, yukarıdan bakınca SAAT YÖNÜNDE (Lenz: yukarı artan alana karşı
// aşağı yönlü alan üretir). Yandan görünüşte ön (alt) yay SOLA, arka (üst) yay SAĞA gider; dB/dt < 0 iken tersi. Metalin kendi alanı merkezde −B yönündedir
// (aşağı), bobine ulaşıp ek gerilim indükler → dedektör sinyali.
// Model (elle doğrulandı): kavrama c = iletkenlik · exp(−(dx/80)²) · exp(−derinlik/90); dx bobin–nesne yatay uzaklığı (px), derinlik toprak yüzeyinden (px).
//   Metal M1 (derinlik 42 px, dx = 0): c = exp(−0,4667) = 0,627; derin metal (derinlik 122 px, dx = 0): 0,258; plastik (iletkenlik 0): 0.
//   Gösterge ibresi v = min(1, 1,35·Σc): M1 → 0,847; derin metal → 0,349; plastik → 0.
// Görünüş (Enerji ünitesi stili): arama bobini (üç sarım), kablo, gösterge kutusunun gövdesi ve topraktaki metal/plastik
//   diskler 3B laboratuvarda (elektrik3d.js); toprak, alan çizgileri, girdap akımı halkası ve okları, kadran, hoparlör,
//   alternatif akım rozeti ve yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, alfaRenk, etiket as etiketHam, yuvarlakDikdortgen, sinirla, pencere, yumusat, karistir } from "../anim/cizim.js";
import { etema, R3, bobin as bobin3, kablo, yuvarlakKutu } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "coil", duration: 4.0 },
  { name: "clean", duration: 4.0 },
  { name: "approach", duration: 5.0 },
  { name: "reflect", duration: 5.0 },
  { name: "signal", duration: 4.5 },
  { name: "metals", duration: 6.0 },
];

// ---------- Model (saf işlevler) ----------
export const TOPRAK = 250;                  // toprak yüzeyi (y)
export const BOBIN_Y = 205;
export const NESNELER = [
  { ad: "plastik", x: 140, y: 292, iletken: 0, tur: "plastik" },
  { ad: "metal", x: 300, y: 292, iletken: 1, tur: "metal" },
  { ad: "derin", x: 440, y: 372, iletken: 1, tur: "metal" },
];
/** Bobin–nesne kavraması (0…≈0,63). */
export function kavrama(dx, derinlik, iletken) { return iletken * Math.exp(-((dx / 80) ** 2)) * Math.exp(-derinlik / 90); }
/** Gösterge ibresi 0…1. */
export function ibre(xBobin, nesneler) { return Math.min(1, 1.35 * nesneler.reduce((t, n) => t + kavrama(xBobin - n.x, n.y - TOPRAK, n.iletken), 0)); }
/** Alanın anlık değeri: B = sin(ωt), dB/dt işareti cos(ωt); ω = 2π/3,2 s. t null ise sabit durum (alan artıyor). */
export function alanDurumu(t) { const a = (2 * Math.PI * (t ?? 0.4)) / 3.2; return { b: Math.sin(a), turev: Math.cos(a) }; }
/** Metaller fazında bobinin x'i (te sn): 300 → 140 (1,4 sn), bekle, 140 → 440 (2,0–4,0 sn), bekle. */
export function bobinXMetaller(te) {
  if (te < 1.4) return karistir(300, 140, yumusat(te / 1.4));
  if (te < 2.0) return 140;
  if (te < 4.0) return karistir(140, 440, yumusat((te - 2.0) / 2.0));
  return 440;
}
/** Bobinin x'i: önce 130; yaklaşırken 130 → 300; sonra 300; metaller fazında gezinir. */
export function bobinX(kare) {
  const idx = kare.indeks;
  if (idx < 2) return 130;
  if (idx === 2) return karistir(130, 300, yumusat(sinirla(kare.gecen / 3.8)));
  if (idx < 5) return 300;
  return bobinXMetaller(sinirla(kare.gecen, 0, 6));
}

// ---------- Çizim ----------
const MOR = etema.alan, AKIM = etema.akim, TEAL = "#0B7A75", INK = etema.yazi, KIRMIZI = etema.kuvvet, YESIL = etema.yesil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const BX = 405, BY = 8, BW = 172, BH = 128;            // gösterge kutusu
const GCX = 502, GCY = 120, GR = 54;                    // kadran

function uc(ctx, x, y, dx, dy, boy, renk) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
/** Dipol benzeri alan çizgileri: merkez (cx, cy), eksen dikey. yon +1: eksende yukarı. */
function dipolCizgileri(ctx, cx, cy, L, yon, renk, kalinlik, alfa, oklar = true) {
  if (!(alfa > 0.01)) return;
  ctx.save(); ctx.globalAlpha *= alfa; ctx.lineWidth = kalinlik; ctx.strokeStyle = renk; ctx.lineCap = "round";
  for (const taraf of [1, -1]) for (const l of L) {
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const f = 0.2 + ((Math.PI - 0.4) * i) / 40, r = l * Math.sin(f) ** 2;
      const x = cx + taraf * r * Math.sin(f), y = cy - r * Math.cos(f);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
    if (oklar) {
      // ok: φ = π/2 noktasında, alan aşağı (yon > 0) ya da yukarı
      const x = cx + taraf * l, y = cy;
      uc(ctx, x, y, 0, yon > 0 ? 1 : -1, 14, renk);
    }
  }
  ctx.restore();
}
function toprak(ctx, w, h) {
  const g = ctx.createLinearGradient(0, TOPRAK, 0, h);
  g.addColorStop(0, "#C9A67A"); g.addColorStop(1, "#8F6D47");
  ctx.fillStyle = g; ctx.fillRect(0, TOPRAK, w, h - TOPRAK);
  ctx.strokeStyle = "#7A5B3A"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, TOPRAK); ctx.lineTo(w, TOPRAK); ctx.stroke();
  ctx.fillStyle = "rgba(90,62,36,0.35)";
  for (let i = 0; i < 70; i++) { const x = (i * 83.7) % w, y = TOPRAK + 8 + ((i * 47.3) % (h - TOPRAK - 12)); ctx.fillRect(x, y, 3, 2); }
}
function nesne(ctx, n, alfa, boyutlu) {
  if (!(alfa > 0.01) || boyutlu) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  if (n.tur === "metal") {
    const g = ctx.createLinearGradient(n.x - 32, n.y, n.x + 32, n.y);
    g.addColorStop(0, "#F1F3F5"); g.addColorStop(0.5, "#AEB6BE"); g.addColorStop(1, "#7E8791");
    ctx.beginPath(); ctx.ellipse(n.x, n.y + 4, 32, 10, 0, 0, Math.PI * 2); ctx.fillStyle = "#6C747D"; ctx.fill();
    ctx.beginPath(); ctx.ellipse(n.x, n.y, 32, 10, 0, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#4B535C"; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.ellipse(n.x, n.y + 4, 32, 10, 0, 0, Math.PI * 2); ctx.fillStyle = "#C79A1B"; ctx.fill();
    ctx.beginPath(); ctx.ellipse(n.x, n.y, 32, 10, 0, 0, Math.PI * 2); ctx.fillStyle = "#F4D35E"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#9C7A10"; ctx.stroke();
  }
  ctx.restore();
}
/** Nesnedeki indüksiyon akımı: halka + iki ok. k: 0…1 şiddet; turev > 0 → ön yay sola. */
function girdap(ctx, n, k, turev) {
  if (!(k > 0.04)) return;
  const sol = turev > 0;                       // ön (alt) yay sola mı
  ctx.save(); ctx.globalAlpha *= sinirla(k * 1.3);
  ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 3 + 2 * k;
  ctx.beginPath(); ctx.ellipse(n.x, n.y - 1, 46, 16, 0, 0, Math.PI * 2); ctx.stroke();
  uc(ctx, n.x, n.y - 1 + 16, sol ? -1 : 1, 0, 15, KIRMIZI);     // ön
  uc(ctx, n.x, n.y - 1 - 16, sol ? 1 : -1, 0, 15, KIRMIZI);     // arka
  ctx.restore();
}
/** Bobinden kutuya giden kablonun eğrisi (2B ile aynı ikinci dereceden eğri) örneklenmiş. */
function kabloYolu(x) {
  const p0 = [x + 68, BOBIN_Y - 4], [p1, p2] = x + 68 < BX - 10 ? [[x + 110, 150], [BX, 112]] : [[x + 80, 170], [Math.min(x + 40, BX + BW - 30), BY + BH]];
  return Array.from({ length: 17 }, (_, i) => { const t = i / 16, u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; });
}
function bobin(ctx, x, parlak, boyutlu) {
  ctx.save();
  if (boyutlu) {                    // 3B bobinin arkasında kızıl parıltı (ek gerilim)
    if (parlak > 0.01) { ctx.shadowColor = alfaRenk(KIRMIZI, 0.9 * parlak); ctx.shadowBlur = 18 * parlak; ctx.beginPath(); ctx.ellipse(x, BOBIN_Y, 72, 14, 0, 0, Math.PI * 2); ctx.lineWidth = 6; ctx.strokeStyle = alfaRenk(KIRMIZI, 0.6 * parlak); ctx.stroke(); }
    ctx.restore(); return;
  }
  if (parlak > 0.01) { ctx.shadowColor = alfaRenk(KIRMIZI, 0.9 * parlak); ctx.shadowBlur = 16 * parlak; }
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(x, BOBIN_Y - 3 + i * 3.5, 70, 14, 0, 0, Math.PI * 2);
    ctx.lineWidth = 4; ctx.strokeStyle = i === 2 ? AKIM : alfaRenk(AKIM, 0.8); ctx.stroke();
  }
  ctx.restore();
  // kablo kutuya
  ctx.beginPath(); ctx.moveTo(x + 68, BOBIN_Y - 4);
  if (x + 68 < BX - 10) ctx.quadraticCurveTo(x + 110, 150, BX, 112); else ctx.quadraticCurveTo(x + 80, 170, Math.min(x + 40, BX + BW - 30), BY + BH);
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineCap = "round"; ctx.stroke();
}
function gosterge(ctx, v, ortam, sessiz, boyutlu) {
  if (boyutlu) { yuvarlakDikdortgen(ctx, BX + 8, BY + 8, BW - 16, BH - 14, 8); ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill(); }
  else { yuvarlakDikdortgen(ctx, BX, BY, BW, BH, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = etema.kalin; ctx.stroke(); }
  // kadran
  ctx.beginPath(); ctx.arc(GCX, GCY, GR, Math.PI, 2 * Math.PI); ctx.lineWidth = 6; ctx.strokeStyle = "#E3E6E9"; ctx.stroke();
  ctx.beginPath(); ctx.arc(GCX, GCY, GR, Math.PI, Math.PI + Math.PI * v); ctx.lineWidth = 6; ctx.strokeStyle = v > 0.6 ? KIRMIZI : v > 0.05 ? AKIM : YESIL; ctx.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (Math.PI * i) / 8; ctx.beginPath(); ctx.moveTo(GCX + Math.cos(a) * (GR - 11), GCY + Math.sin(a) * (GR - 11)); ctx.lineTo(GCX + Math.cos(a) * (GR - 20), GCY + Math.sin(a) * (GR - 20)); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
  const a = Math.PI + Math.PI * v;
  ctx.beginPath(); ctx.moveTo(GCX, GCY); ctx.lineTo(GCX + Math.cos(a) * (GR - 8), GCY + Math.sin(a) * (GR - 8)); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(GCX, GCY, 6, 0, 7); ctx.fillStyle = INK; ctx.fill();
  // hoparlör
  const sx = 428, sy = 50;
  ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(sx - 12, sy - 6); ctx.lineTo(sx - 4, sy - 6); ctx.lineTo(sx + 8, sy - 16); ctx.lineTo(sx + 8, sy + 16); ctx.lineTo(sx - 4, sy + 6); ctx.lineTo(sx - 12, sy + 6); ctx.closePath(); ctx.fill();
  if (sessiz) { ctx.strokeStyle = YESIL; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx + 14, sy - 8); ctx.lineTo(sx + 30, sy + 8); ctx.moveTo(sx + 30, sy - 8); ctx.lineTo(sx + 14, sy + 8); ctx.stroke(); }
  else if (v > 0.05) {
    const dalga = ortam === null ? 0 : (ortam * 2.2) % 1;
    for (let i = 0; i < 3; i++) {
      if (i + 1 > v * 3.4 + 0.3) break;
      const r = 12 + i * 10 + dalga * 6;
      ctx.beginPath(); ctx.arc(sx + 8, sy, r, -0.9, 0.9); ctx.lineWidth = 3.5; ctx.strokeStyle = alfaRenk(KIRMIZI, 0.9 - i * 0.2 - dalga * 0.2); ctx.stroke();
    }
  }
}
/** Sol üst: alternatif akım göstergesi (küçük sinüs ve hareketli nokta). */
function acRozeti(ctx, t, alfa) {
  if (!(alfa > 0.01)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  yuvarlakDikdortgen(ctx, 8, 8, 150, 70, 10); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = etema.kalin; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const x = 18 + (i / 60) * 130, y = 36 - 16 * Math.sin((i / 60) * 4 * Math.PI); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.lineWidth = 3; ctx.strokeStyle = AKIM; ctx.stroke();
  const f = ((t ?? 0.4) / 3.2) % 1, px = 18 + 130 * (f * 2 % 1) , py = 36 - 16 * Math.sin((f * 2 % 1) * 4 * Math.PI);
  ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = KIRMIZI; ctx.fill();
  yazi(ctx, "alternatif akım", 83, 66, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: AKIM });
  ctx.restore();
}

function cisimler3(g, xc, gorunen) {
  for (const n of NESNELER) {
    const a = gorunen(n);
    if (!(a > 0.01)) continue;
    g.sil(n.x, n.y + 2, 0, 32, 8, n.tur === "metal" ? 0xb8c1c9 : 0xf4d35e, a, n.tur === "metal" ? .95 : .3);
  }
  bobin3(g, xc, BOBIN_Y, { eksen: "y", n: 3, aralik: 3.5, r: 70, rz: 70, tel: 2.4, renk: R3.bakir });
  kablo(g, kabloYolu(xc), { r: 2.2, renk: 0x3c4656 });
  yuvarlakKutu(g, BX + BW / 2, BY + BH / 2, BW, BH, 12, 28, 0xdfe5ea, { z: -8, parlak: .3 });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const idx = kare.indeks;
  const p = (ad) => kare.ilerleme(ad);
  const { b, turev } = alanDurumu(ortam);
  const xc = bobinX(kare);
  const yon = b >= 0 ? 1 : -1;                         // eksende yukarı (+) / aşağı (−)

  // arka plan
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  toprak(ctx, w, h);

  // bobinin alan çizgileri (alternatif: ok yönü ve şiddet B ile)
  const aCoil = idx === 0 ? pencere(kare.oynayanIlerleme, 0.15, 0.6) : 1;
  dipolCizgileri(ctx, xc, BOBIN_Y, [58, 98, 138], yon, MOR, 2.4, aCoil * (0.35 + 0.6 * Math.abs(b)));

  // nesneler
  const metalA = idx === 5 ? pencere(kare.gecen, 0, 0.5) : 0;
  const gorunen = (n) => (n.x === 300 ? (idx >= 3 ? 1 : idx === 2 ? pencere(kare.gecen, 0, 0.8) : 0) : metalA);
  const ek = idx === 3 ? pencere(kare.oynayanIlerleme, 0.55, 0.9) : 0;
  if (lab) bobin(ctx, xc, ek, true);
  const boyutlu = lab?.ciz(ctx, g => cisimler3(g, xc, gorunen));
  let toplam = 0;
  for (const n of NESNELER) {
    const a = gorunen(n);
    nesne(ctx, n, a, boyutlu);
    const c = kavrama(xc - n.x, n.y - TOPRAK, n.iletken) * a;
    toplam += c;
    const k = idx >= 2 ? c / 0.627 : 0;
    if (n.iletken && k > 0.03) {
      girdap(ctx, n, k, turev);
      // metalin geri tepki alanı (merkezde eddy akımının alanı: dB/dt > 0 iken aşağı)
      const yr = idx === 3 ? pencere(kare.oynayanIlerleme, 0, 0.55) : idx > 3 ? 1 : 0;
      dipolCizgileri(ctx, n.x, n.y, [36, 62], turev > 0 ? -1 : 1, TEAL, 2.6, yr * sinirla(k) * (0.5 + 0.5 * Math.abs(turev)));
    }
  }

  // bobin: ek gerilim vurgusu
  if (!boyutlu) bobin(ctx, xc, ek);

  // gösterge: ibre yalnızca "signal" evresinden sonra
  const oturan = idx < 4 ? 0 : idx === 4 ? yumusat(pencere(kare.gecen / 4.5, 0, 0.6)) : 1;
  const v = Math.min(1, 1.35 * toplam) * oturan;
  gosterge(ctx, v, ortam, idx === 1, boyutlu);
  acRozeti(ctx, ortam, idx === 0 ? pencere(kare.oynayanIlerleme, 0, 0.2) : 1);

  // etiketler
  if (idx === 0) etiket(ctx, "bobin", xc, BOBIN_Y - 40, { sinirW: w });
  if (idx === 1) {
    etiket(ctx, "toprakta metal yok", 190, 300, { sinirW: w });
    etiket(ctx, "temiz: ses yok", BX + BW / 2, 168, { sinirW: w, renk: YESIL });
  }
  if (idx === 2 && p("approach") < 1) etiket(ctx, "metal", 300, 332, { opaklik: pencere(kare.oynayanIlerleme, 0.1, 0.3), sinirW: w });
  if (idx === 2) etiket(ctx, "metalde indüksiyon akımı", Math.max(xc, 200), 168, { opaklik: pencere(kare.oynayanIlerleme, 0.7, 0.95), renk: KIRMIZI, sinirW: w });
  if (idx === 3) {
    etiket(ctx, "metalin alanı", 300 + 92, 330, { opaklik: pencere(kare.oynayanIlerleme, 0.1, 0.4), renk: TEAL, sinirW: w });
    etiket(ctx, "bobinde ek gerilim", 190, 168, { opaklik: pencere(kare.oynayanIlerleme, 0.6, 0.9), renk: KIRMIZI, sinirW: w });
  }
  if (idx === 4) etiket(ctx, "ses ve gösterge", BX + BW / 2, 168, { opaklik: pencere(kare.oynayanIlerleme, 0.2, 0.5), renk: KIRMIZI, sinirW: w });
  if (idx === 5) {
    const te = kare.gecen;
    etiket(ctx, "yalıtkan: yok", 140, 268, { opaklik: pencere(te, 1.2, 1.7), renk: YESIL, sinirW: w });
    etiket(ctx, "metal: güçlü", 300, 336, { opaklik: pencere(te, 2.8, 3.3), renk: KIRMIZI, sinirW: w });
    etiket(ctx, "derin: zayıf", 440, 332, { opaklik: pencere(te, 3.8, 4.3), renk: etema.akimYazi, sinirW: w });
  }
  yazi(ctx, "toprak", 14, h - 12, { boyut: 20, kalin: true, renk: "#FFF7E8" });
}
