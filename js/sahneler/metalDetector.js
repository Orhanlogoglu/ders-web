// `metalDetector` sahnesi (11. sınıf Elektrik, İndüksiyon akımı; program dışı zenginleştirme): metal dedektörü. Yalnızca web (Swift karşılığı yok).
// Yandan görünüş: yatay bobin toprağın üstünde, toprakta metal/yalıtkan parçalar. Bobinden alternatif akım → bobin ekseninde yön değiştiren alan B(t) = sin(ωt)
// (yukarı +; çizimde yavaşlatılmış). Metalde ε = −dΦ/dt: dB/dt > 0 iken indüksiyon akımı, yukarıdan bakınca SAAT YÖNÜNDE (Lenz: yukarı artan alana karşı
// aşağı yönlü alan üretir). Yandan görünüşte ön (alt) yay SOLA, arka (üst) yay SAĞA gider; dB/dt < 0 iken tersi. Metalin kendi alanı merkezde −B yönündedir
// (aşağı), bobine ulaşıp ek gerilim indükler → dedektör sinyali.
// Model (elle doğrulandı): kavrama c = iletkenlik · exp(−(dx/80)²) · exp(−derinlik/90); dx bobin–nesne yatay uzaklığı (px), derinlik toprak yüzeyinden (px).
//   Metal M1 (derinlik 42 px, dx = 0): c = exp(−0,4667) = 0,627; derin metal (derinlik 122 px, dx = 0): 0,258; plastik (iletkenlik 0): 0.
//   Gösterge ibresi v = min(1, 1,35·Σc): M1 → 0,847; derin metal → 0,349; plastik → 0.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { alfaRenk, sinirla, pencere, yumusat, karistir } from "../anim/cizim.js";
import { TC, pano } from "../anim/teknikCizim.js";
import { arka, yay } from "./_manyetikKuvvet.js";
import { uc, hat, nokta, yaziS as yazi, etiketS as etiket, GERILIM, HALKA } from "./_induksiyon.js";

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
const MOR = TC.konum, AKIM = TC.ivme, TEAL = TC.konum, INK = TC.cizgi, KIRMIZI = TC.kuvvet, YESIL = GERILIM;
const BX = 405, BY = 8, BW = 172, BH = 128;            // gösterge kutusu
const GCX = 502, GCY = 120, GR = 54;                    // kadran

/** Dipol benzeri alan çizgileri: merkez (cx, cy), eksen dikey. yon +1: eksende yukarı. */
function dipolCizgileri(ctx, cx, cy, L, yon, renk, kalinlik, alfa, kesik = null) {
  if (!(alfa > 0.01)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  for (const taraf of [1, -1]) for (const l of L) {
    const nk = [];
    for (let i = 0; i <= 40; i++) {
      const f = 0.2 + ((Math.PI - 0.4) * i) / 40, r = l * Math.sin(f) ** 2;
      nk.push([cx + taraf * r * Math.sin(f), cy - r * Math.cos(f)]);
    }
    hat(ctx, nk, renk, kalinlik, kesik);
    {
      // ok: φ = π/2 noktasında, alan aşağı (yon > 0) ya da yukarı
      const x = cx + taraf * l, y = cy;
      uc(ctx, x, y, 0, yon > 0 ? 1 : -1, 14, renk);
    }
  }
  ctx.restore();
}
function toprak(ctx, w, h) {
  ctx.fillStyle = "rgba(190,150,100,0.2)"; ctx.fillRect(0, TOPRAK, w, h - TOPRAK);
  hat(ctx, [[2, TOPRAK], [w - 2, TOPRAK]], TC.cizgi, 2.4);
  for (let x = 16; x < w; x += 16) hat(ctx, [[x, TOPRAK + 2], [x - 8, TOPRAK + 11]], alfaRenk(TC.cizgi, 0.45), 1);
  for (let i = 0; i < 70; i++) nokta(ctx, (i * 83.7) % w, TOPRAK + 16 + ((i * 47.3) % (h - TOPRAK - 22)), 1.4, alfaRenk(TC.cizgi, 0.3));
}
function nesne(ctx, n, alfa) {
  if (!(alfa > 0.01)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const renk = n.tur === "metal" ? TC.cizgi : HALKA;
  const elips = (dy, a0, a1) => yay(ctx, n.x, n.y + dy, 32, 10, a0, a1, renk, 2, n.tur === "metal" ? null : [5, 4]);
  ctx.beginPath(); ctx.ellipse(n.x, n.y, 32, 10, 0, 0, Math.PI * 2); ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(renk, n.tur === "metal" ? 0.4 : 0.18); ctx.fill();
  elips(0, 0, Math.PI * 2); elips(7, 0, Math.PI);
  for (const x of [n.x - 32, n.x + 32]) hat(ctx, [[x, n.y], [x, n.y + 7]], renk, 2);
  ctx.restore();
}
/** Nesnedeki indüksiyon akımı: halka + iki ok. k: 0…1 şiddet; turev > 0 → ön yay sola. */
function girdap(ctx, n, k, turev) {
  if (!(k > 0.04)) return;
  const sol = turev > 0;                       // ön (alt) yay sola mı
  ctx.save(); ctx.globalAlpha *= sinirla(k * 1.3);
  ctx.strokeStyle = AKIM; ctx.lineWidth = 3 + 2 * k;
  ctx.beginPath(); ctx.ellipse(n.x, n.y - 1, 46, 16, 0, 0, Math.PI * 2); ctx.stroke();
  uc(ctx, n.x, n.y - 1 + 16, sol ? -1 : 1, 0, 17, AKIM);     // ön
  uc(ctx, n.x, n.y - 1 - 16, sol ? 1 : -1, 0, 17, AKIM);     // arka
  ctx.restore();
}
function bobin(ctx, x, parlak) {
  if (parlak > 0.01) {
    ctx.save(); ctx.shadowColor = alfaRenk(KIRMIZI, parlak); ctx.shadowBlur = 16 * parlak;
    ctx.beginPath(); ctx.ellipse(x, BOBIN_Y, 72, 15, 0, 0, Math.PI * 2); ctx.lineWidth = 9; ctx.strokeStyle = alfaRenk(KIRMIZI, 0.55 * parlak); ctx.stroke(); ctx.restore();
  }
  for (let i = 0; i < 3; i++) yay(ctx, x, BOBIN_Y - 4 + i * 4.5, 70, 14, 0, Math.PI * 2, i === 2 ? AKIM : alfaRenk(AKIM, 0.75), 2.6);
  // kablo kutuya
  const p0 = [x + 68, BOBIN_Y - 4], [p1, p2] = x + 68 < BX - 10 ? [[x + 110, 150], [BX, 112]] : [[x + 80, 170], [Math.min(x + 40, BX + BW - 30), BY + BH]];
  hat(ctx, Array.from({ length: 17 }, (_, i) => { const t = i / 16, u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; }), TC.cizgi, 2.6);
}
function gosterge(ctx, v, ortam, sessiz) {
  pano(ctx, BX, BY, BW, BH, 12);
  // kadran
  ctx.beginPath(); ctx.arc(GCX, GCY, GR, Math.PI, 2 * Math.PI); ctx.lineWidth = 6; ctx.strokeStyle = alfaRenk(TC.cizgi, 0.25); ctx.stroke();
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
  pano(ctx, 8, 8, 160, 72, 10);
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const x = 18 + (i / 60) * 130, y = 36 - 16 * Math.sin((i / 60) * 4 * Math.PI); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.lineWidth = 3; ctx.strokeStyle = AKIM; ctx.stroke();
  const f = ((t ?? 0.4) / 3.2) % 1, px = 18 + 130 * (f * 2 % 1) , py = 36 - 16 * Math.sin((f * 2 % 1) * 4 * Math.PI);
  ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = KIRMIZI; ctx.fill();
  yazi(ctx, "alternatif akım", 88, 66, { boyut: 19, kalin: true, hiza: "center", taban: "middle", renk: AKIM });
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const idx = kare.indeks;
  const p = (ad) => kare.ilerleme(ad);
  const { b, turev } = alanDurumu(ortam);
  const xc = bobinX(kare);
  const yon = b >= 0 ? 1 : -1;                         // eksende yukarı (+) / aşağı (−)

  // arka plan
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  toprak(ctx, w, h);

  // bobinin alan çizgileri (alternatif: ok yönü ve şiddet B ile)
  const aCoil = idx === 0 ? pencere(kare.oynayanIlerleme, 0.15, 0.6) : 1;
  dipolCizgileri(ctx, xc, BOBIN_Y, [58, 98, 138], yon, MOR, 2.4, aCoil * (0.35 + 0.6 * Math.abs(b)));

  // nesneler
  const metalA = idx === 5 ? pencere(kare.gecen, 0, 0.5) : 0;
  const gorunen = (n) => (n.x === 300 ? (idx >= 3 ? 1 : idx === 2 ? pencere(kare.gecen, 0, 0.8) : 0) : metalA);
  const ek = idx === 3 ? pencere(kare.oynayanIlerleme, 0.55, 0.9) : 0;
  let toplam = 0;
  for (const n of NESNELER) {
    const a = gorunen(n);
    nesne(ctx, n, a);
    const c = kavrama(xc - n.x, n.y - TOPRAK, n.iletken) * a;
    toplam += c;
    const k = idx >= 2 ? c / 0.627 : 0;
    if (n.iletken && k > 0.03) {
      girdap(ctx, n, k, turev);
      // metalin geri tepki alanı (merkezde eddy akımının alanı: dB/dt > 0 iken aşağı)
      const yr = idx === 3 ? pencere(kare.oynayanIlerleme, 0, 0.55) : idx > 3 ? 1 : 0;
      dipolCizgileri(ctx, n.x, n.y, [36, 62], turev > 0 ? -1 : 1, TEAL, 2.4, yr * sinirla(k) * (0.5 + 0.5 * Math.abs(turev)), [7, 5]);
    }
  }

  // bobin: ek gerilim vurgusu
  bobin(ctx, xc, ek);

  // gösterge: ibre yalnızca "signal" evresinden sonra
  const oturan = idx < 4 ? 0 : idx === 4 ? yumusat(pencere(kare.gecen / 4.5, 0, 0.6)) : 1;
  const v = Math.min(1, 1.35 * toplam) * oturan;
  gosterge(ctx, v, ortam, idx === 1);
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
    etiket(ctx, "derin: zayıf", 440, 332, { opaklik: pencere(te, 3.8, 4.3), renk: TC.ivme, sinirW: w });
  }
  yazi(ctx, "toprak", 16, h - 18, { kalin: true });
  ctx.restore();
}
