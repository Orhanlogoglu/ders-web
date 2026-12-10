// Yatay doğrultuda hareket (10. sınıf, FİZ.10.1): sabit hızlı ve sabit ivmeli hareket simülasyonlarının ortak gövdesi.
// Birebir taşıma: FizikKit/Physics/LinearMotion.swift (model), FizikKit/FizikTheme/GraphLayout.swift (eksen bölmeleri),
// FizikDers/Views/MotionSimulation.swift (MotionSimulation, MotionRoadCanvas, LiveMotionGraph) ve
// Views/Animations/MotionVisuals.swift (asfalt yol, otomobil). Yalnızca açık tema.
// Bu dosya simülasyon değildir (kimliği yok); constantVelocityMotion.js ve constantAccelerationMotion.js kullanır.
import { RENK, alfaRenk, ok, sayiTR, nicelikTR, zenginYazi, yazi, yuvarlakDikdortgen, dikeyGrad } from "../anim/cizim.js";

// ---- Model (LinearMotion) ----
export const SURE = 10;                         // hareketin süresi (s)
export const HIZ_ARALIGI = [-8, 8];             // MotionSimulation.velocityRange
export const IVME_ARALIGI = [-2, 2];            // MotionSimulation.accelerationRange

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

export function hareketKur(ilkHiz, ivme) {
  const v0 = Number.isFinite(ilkHiz) ? ilkHiz : 0, a = Number.isFinite(ivme) ? ivme : 0;
  const m = {
    v0, a, sure: SURE,
    konum: (t) => { t = sinir(t, 0, SURE); return v0 * t + 0.5 * a * t * t; },
    hiz: (t) => v0 + a * sinir(t, 0, SURE),
    donusZamani: null,
  };
  if (a !== 0) { const t = -v0 / a; m.donusZamani = t > 1e-9 && t < SURE - 1e-9 ? t : null; }
  m.yol = (t) => {
    t = sinir(t, 0, SURE);
    if (m.donusZamani !== null && m.donusZamani < t) {
      return Math.abs(m.konum(m.donusZamani)) + Math.abs(m.konum(t) - m.konum(m.donusZamani));
    }
    return Math.abs(m.konum(t));
  };
  const konumlar = [0, m.konum(SURE)];
  if (m.donusZamani !== null) konumlar.push(m.konum(m.donusZamani));
  m.konumAraligi = [Math.min(...konumlar), Math.max(...konumlar)];
  const hizlar = [0, v0, m.hiz(SURE)];
  m.hizAraligi = [Math.min(...hizlar), Math.max(...hizlar)];
  m.ivmeAraligi = [Math.min(0, a), Math.max(0, a)];
  /** Her tam saniyedeki konum: yolda bırakılan izler. */
  m.izler = (t) => {
    const son = Math.floor(sinir(t, 0, SURE) + 1e-9);
    return Array.from({ length: Math.max(son, 0) + 1 }, (_, i) => m.konum(i));
  };
  /** 0'dan t'ye `adet` aralıklı (zaman, değer) örnekleri. */
  m.ornekler = (t, deger, adet = 60) => {
    const son = sinir(t, 0, SURE), n = Math.max(adet, 1);
    return Array.from({ length: n + 1 }, (_, i) => { const ti = son * i / n; return { t: ti, v: deger(ti) }; });
  };
  return m;
}

// ---- Eksen bölmeleri (GraphLayout.axis) ----
const temiz = (v) => Math.round(v * 1e9) / 1e9;
export function eksen(alt, ust, istenen = 4, istenenAdim = null) {
  const lo = Math.min(0, Number.isFinite(alt) ? alt : 0);
  let hi = Math.max(0, Number.isFinite(ust) ? ust : 0);
  if (hi - lo < 1e-12) hi = lo + 1;
  const ham = (hi - lo) / Math.max(1, istenen);
  const buyukluk = Math.pow(10, Math.floor(Math.log10(ham)));
  const otomatik = [1, 2, 2.5, 5, 10].map((k) => k * buyukluk).find((k) => k >= ham - 1e-12) ?? 10 * buyukluk;
  const adim = istenenAdim && istenenAdim > 0 && (hi - lo) / istenenAdim <= 12 ? istenenAdim : otomatik;
  const ilk = Math.floor(lo / adim), son = Math.ceil(hi / adim);
  const bolmeler = [];
  for (let i = ilk; i <= son + 1e-9; i++) bolmeler.push(temiz(i * adim));
  const altSinir = ilk < 0 ? temiz(ilk * adim - adim / 2) : 0;
  return { bolmeler, alan: [altSinir, temiz(son * adim + adim / 2)] };
}

/** Dünya koordinatından ekrana (PlotMapping). */
function harita(dik, xa, ya) {
  const [x0, x1] = xa, [y0, y1] = ya;
  return {
    sx: (x) => dik.x + dik.w * ((x1 - x0) > 0 ? (x - x0) / (x1 - x0) : 0),
    sy: (y) => dik.y + dik.h - dik.h * ((y1 - y0) > 0 ? (y - y0) / (y1 - y0) : 0),
  };
}

// ---- Çizim yardımcıları ----
const SAHNE = { ink: "#2A313B", ikincil: "#5B6470", tekerlek: "#15181C", kenar: "#7D858F" };

function yumusakGolge(ctx, cx, cy, genislik, yukseklik, opaklik) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(genislik / 2, Math.max(yukseklik, 1) / 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(0,0,0,${opaklik})`); g.addColorStop(0.6, `rgba(0,0,0,${opaklik * 0.5})`); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function isik(ctx, cx, cy, yaricap, [r, g, b], opaklik) {
  const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, yaricap);
  gr.addColorStop(0, `rgba(${r},${g},${b},${opaklik})`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, yaricap, 0, Math.PI * 2); ctx.fill();
}

/** MotionVisuals.carTopY */
const arabaTepe = (yolUstY, uzunluk) => yolUstY - 52 * (uzunluk / 92);

/** MotionVisuals.drawAsphaltRoad */
function asfaltYol(ctx, x0, x1, yolUstY, yolYuksekligi, buyukCentikX, manzara) {
  const genislik = Math.max(x1 - x0, 10);
  if (manzara) {
    ctx.fillStyle = "rgba(184,214,179,0.65)"; ctx.fillRect(x0, yolUstY - 6, genislik, 6);
    const agac = Math.max(3, Math.min(7, Math.trunc(genislik / 95)));
    for (let i = 0; i < agac; i++) {
      const tx = x0 + (i + 0.5) / agac * genislik, boy = i % 2 === 0 ? 26 : 20;
      ctx.strokeStyle = "rgba(138,115,97,0.32)"; ctx.lineWidth = 2.5; ctx.lineCap = "butt";
      ctx.beginPath(); ctx.moveTo(tx, yolUstY - 4); ctx.lineTo(tx, yolUstY - boy * 0.55); ctx.stroke();
      ctx.fillStyle = "rgba(143,189,148,0.36)";
      ctx.beginPath(); ctx.ellipse(tx, yolUstY - boy + boy * 0.31, boy * 0.34, boy * 0.31, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  yuvarlakDikdortgen(ctx, x0, yolUstY, genislik, yolYuksekligi, 4);
  ctx.fillStyle = dikeyGrad(ctx, yolUstY, yolUstY + yolYuksekligi, "rgb(84,94,107)", "rgb(59,66,79)"); ctx.fill();
  ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 1.8; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(x0 + 8, yolUstY + yolYuksekligi * 0.5); ctx.lineTo(x1 - 8, yolUstY + yolYuksekligi * 0.5); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = alfaRenk(SAHNE.kenar, 0.65); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x0 + 2, yolUstY); ctx.lineTo(x1 - 2, yolUstY); ctx.stroke();
  ctx.strokeStyle = SAHNE.ikincil; ctx.lineWidth = 2; ctx.beginPath();
  for (const x of buyukCentikX) if (x >= x0 && x <= x1) { ctx.moveTo(x, yolUstY + yolYuksekligi); ctx.lineTo(x, yolUstY + yolYuksekligi + 7); }
  ctx.stroke();
}

/** MotionVisuals.drawAutomobile */
function otomobil(ctx, cx, yolUstY, uzunluk, yon, govdeRenk, fren) {
  const s = uzunluk / 92, tekerYari = 10.5 * s, govdeY = 24 * s, kabinY = 19 * s;
  const gx = cx - uzunluk * 0.5, gy = yolUstY - tekerYari * 0.72 - govdeY, kabinUst = gy - kabinY;
  yumusakGolge(ctx, cx, yolUstY + 1, uzunluk * 0.96, Math.max(4, 5 * s), 0.25);
  // Cam kabin
  ctx.beginPath();
  ctx.moveTo(cx - yon * uzunluk * 0.34, gy + 1); ctx.lineTo(cx - yon * uzunluk * 0.23, kabinUst);
  ctx.lineTo(cx + yon * uzunluk * 0.06, kabinUst); ctx.lineTo(cx + yon * uzunluk * 0.21, gy + 1); ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, kabinUst, gy, "rgb(217,235,250)", "rgb(173,204,230)"); ctx.fill();
  ctx.strokeStyle = SAHNE.ink; ctx.lineWidth = Math.max(1.6, 2.2 * s); ctx.lineJoin = "round"; ctx.stroke();
  // Orta direk
  ctx.strokeStyle = alfaRenk(SAHNE.ink, 0.65); ctx.lineWidth = Math.max(1.2, 1.6 * s); ctx.beginPath();
  ctx.moveTo(cx - yon * uzunluk * 0.08, kabinUst + 1); ctx.lineTo(cx - yon * uzunluk * 0.08, gy); ctx.stroke();
  // Gövde
  yuvarlakDikdortgen(ctx, gx, gy, uzunluk, govdeY, 9 * s);
  ctx.fillStyle = govdeRenk; ctx.fill();
  const gr = ctx.createLinearGradient(0, gy, 0, gy + govdeY);
  gr.addColorStop(0, "rgba(255,255,255,0.22)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,0.16)");
  ctx.fillStyle = gr; ctx.fill();
  ctx.strokeStyle = SAHNE.ink; ctx.lineWidth = Math.max(1.6, 2.2 * s); ctx.stroke();
  // Ön far
  const far = [cx + yon * (uzunluk * 0.5 - 6.5 * s), gy + 8.5 * s], farR = Math.max(2.6, 4.2 * s);
  ctx.fillStyle = "rgb(255,247,209)"; ctx.beginPath(); ctx.arc(far[0], far[1], farR, 0, Math.PI * 2); ctx.fill();
  // Arka stop lambası
  const arka = [cx - yon * (uzunluk * 0.5 - 4.5 * s), gy + 8.5 * s], arkaR = Math.max(2.2, 3.4 * s);
  if (fren) isik(ctx, arka[0], arka[1], 13 * s, [242, 36, 31], 0.75);
  ctx.fillStyle = fren ? "rgb(255,41,36)" : "rgb(184,41,41)"; ctx.beginPath(); ctx.arc(arka[0], arka[1], arkaR, 0, Math.PI * 2); ctx.fill();
  // Tekerlekler
  const gobekR = Math.max(2.8, 4.2 * s);
  for (const k of [-0.29, 0.29]) {
    const tx = cx + k * uzunluk, ty = yolUstY - tekerYari;
    ctx.fillStyle = SAHNE.tekerlek; ctx.beginPath(); ctx.arc(tx, ty, tekerYari, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgb(219,227,235)"; ctx.beginPath(); ctx.arc(tx, ty, gobekR, 0, Math.PI * 2); ctx.fill();
  }
}

/** MotionRoadDrawing.drawVector: haleli yatay ok ve ucunda adı; çok kısa ok çizilmez. */
function yolOku(ctx, x, y, uzunluk, ad, renk, minX, maxX) {
  if (Math.abs(uzunluk) < 6) return;
  const uc = sinir(x + uzunluk, minX, maxX);
  if (Math.abs(uc - x) < 6) return;
  ok(ctx, x, y, uc, y, { renk, kalinlik: 4 });
  const yon = uzunluk > 0 ? 1 : -1;
  yazi(ctx, ad, uc + yon * 8, y, { boyut: 22, kalin: true, renk, hiza: yon > 0 ? "left" : "right", taban: "middle", italik: false });
}

function kart(ctx, x, y, w, h) {
  yuvarlakDikdortgen(ctx, x, y, w, h, 14);
  ctx.fillStyle = RENK.yuzey; ctx.fill();
  ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5; ctx.stroke();
}

const FONT = '20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** LiveMotionGraph: oklu eksenler, kesik kılavuz çizgileri, kalın eğri, son noktada nokta, istenirse altındaki alan. */
function canliGrafik(ctx, kx, ky, kw, kh, { yEtiket, yEksen, tEksen, noktalar, renk, alan }) {
  kart(ctx, kx, ky, kw, kh);
  const ink = RENK.yazi, yumusak = RENK.ikincil;
  const dik = { x: kx + 54, y: ky + 4 + 30, w: Math.max(kw - 54 - 12, 10), h: Math.max(kh - 8 - 30 - 28, 10) };
  const hr = harita(dik, tEksen.alan, yEksen.alan);
  const sifirY = hr.sy(0), kokenX = hr.sx(0);
  ctx.save();
  ctx.beginPath(); ctx.rect(kx, ky, kw, kh); ctx.clip();

  // Kesik kılavuz çizgileri
  ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = RENK.izgara; ctx.lineWidth = 1; ctx.beginPath();
  for (const t of tEksen.bolmeler) if (t !== 0) { ctx.moveTo(hr.sx(t), dik.y); ctx.lineTo(hr.sx(t), dik.y + dik.h); }
  for (const v of yEksen.bolmeler) if (v !== 0) { ctx.moveTo(dik.x, hr.sy(v)); ctx.lineTo(dik.x + dik.w, hr.sy(v)); }
  ctx.stroke(); ctx.restore();

  // Altındaki alan
  if (alan && noktalar.length > 1) {
    ctx.beginPath(); ctx.moveTo(hr.sx(noktalar[0].t), sifirY);
    for (const p of noktalar) ctx.lineTo(hr.sx(p.t), hr.sy(p.v));
    ctx.lineTo(hr.sx(noktalar[noktalar.length - 1].t), sifirY); ctx.closePath();
    ctx.fillStyle = alfaRenk(renk, 0.22); ctx.fill();
  }

  // Oklu eksenler
  ok(ctx, dik.x, sifirY, dik.x + dik.w, sifirY, { renk: ink, kalinlik: 2.5, hale: false });
  ok(ctx, kokenX, dik.y + dik.h, kokenX, dik.y, { renk: ink, kalinlik: 2.5, hale: false });

  // Sayılar: zaman ekseni
  ctx.font = FONT; ctx.fillStyle = yumusak; ctx.textBaseline = "top"; ctx.textAlign = "center";
  for (const t of tEksen.bolmeler) if (t !== 0) ctx.fillText(sayiTR(t, 1), hr.sx(t), sifirY + 3);
  // Y sayıları: önce uç değerler, sonra 0, sonra ara değerler; her biri öncekilerden en az 26 uzakta.
  const sifirKenarda = Math.abs(sifirY - dik.y) < 3 || Math.abs(sifirY - (dik.y + dik.h)) < 3;
  const sifirMerkezY = sifirKenarda ? sifirY : sifirY + 15;
  const alt = Math.min(...yEksen.bolmeler), ust = Math.max(...yEksen.bolmeler);
  const adaylar = [ust, alt, 0];
  for (const v of yEksen.bolmeler) if (!adaylar.includes(v)) adaylar.push(v);
  const gosterilen = [];
  for (const v of adaylar) {
    const cy = v === 0 ? sifirMerkezY : hr.sy(v);
    if (gosterilen.some((g) => Math.abs(g.y - cy) < 26)) continue;
    gosterilen.push({ v, y: cy });
  }
  for (const g of gosterilen) {
    ctx.fillStyle = yumusak; ctx.textAlign = "right";
    if (g.v === 0) { ctx.textBaseline = sifirKenarda ? "middle" : "top"; ctx.fillText("0", kokenX - 14, sifirKenarda ? sifirY : sifirY + 3); }
    else { ctx.textBaseline = "middle"; ctx.fillText(sayiTR(g.v, 2), kokenX - 6, g.y); }
  }

  // Eğri ve son nokta
  if (noktalar.length > 1) {
    ctx.strokeStyle = renk; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
    noktalar.forEach((p, i) => (i === 0 ? ctx.moveTo(hr.sx(p.t), hr.sy(p.v)) : ctx.lineTo(hr.sx(p.t), hr.sy(p.v))));
    ctx.stroke();
  }
  if (noktalar.length) {
    const son = noktalar[noktalar.length - 1];
    ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(hr.sx(son.t), hr.sy(son.v), 7, 0, Math.PI * 2); ctx.fill();
  }

  // Eksen adları
  zenginYazi(ctx, yEtiket, kokenX + 10, dik.y - 2, { boyut: 20, renk: ink, taban: "bottom" });
  zenginYazi(ctx, "*t* (s)", dik.x + dik.w, sifirY - 5, { boyut: 20, renk: ink, hiza: "right", taban: "bottom" });
  ctx.restore();
}

/** Ayar değişince hareket baştan başlar (Swift: ayar `motion.setX` ile başa alır); Sıfırla yerel durumu boşaltır. */
function hareketZamani(durum) {
  if (durum.azHareket) return SURE;           // Hareketi Azalt: son durum
  const y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.turBasi = durum.t; }
  if (durum.t < y.turBasi) y.turBasi = durum.t;
  return sinir(durum.t - y.turBasi, 0, SURE);
}

/** MotionSimulation: ivmeli = true ise ilk hız + ivme kaydırıcıları ve üç grafik. */
export function hareketCiz(ctx, w, h, durum, ivmeli) {
  const m = hareketKur(durum.deger.initialVelocity, ivmeli ? durum.deger.acceleration : 0);
  const t = hareketZamani(durum);
  const konum = m.konum(t), hiz = m.hiz(t);

  // Eksenler hareket başlamadan, bütün hareketin aralığından hesaplanır; oynarken kaymaz.
  const zaman = eksen(0, SURE, 4, 2);
  const yolEks = eksen(m.konumAraligi[0], m.konumAraligi[1]);
  const konumEks = eksen(m.konumAraligi[0], m.konumAraligi[1], 2);
  const hizEks = eksen(m.hizAraligi[0], m.hizAraligi[1], 2);
  const ivmeEks = eksen(m.ivmeAraligi[0], m.ivmeAraligi[1], 2);

  // Üstte değerler: t, x, v, alınan yol.
  const okuma = [
    ["*t*", nicelikTR(t, "s", 1), RENK.yazi], ["*x*", nicelikTR(konum, "m", 1), RENK.yazi],
    ["*v*", nicelikTR(hiz, "m/s", 1), RENK.hiz], ["Alınan yol", nicelikTR(m.yol(t), "m", 1), RENK.yazi],
  ];
  let ox = 6;
  for (const [ad, deger, renk] of okuma) {
    ox += zenginYazi(ctx, ad, ox, 18, { boyut: 20, renk, taban: "middle" });
    ox += zenginYazi(ctx, " = ", ox, 18, { boyut: 20, renk: RENK.ikincil, taban: "middle" });
    ox += zenginYazi(ctx, deger, ox, 18, { boyut: 20, renk: RENK.yazi, taban: "middle" }) + 22;
  }

  // Yol sahnesi: laboratuvar duvarı, asfalt, cetvel, izler, otomobil, oklar.
  const yx = 0, yy = 36, yw = w, yh = 172;
  ctx.save();
  yuvarlakDikdortgen(ctx, yx, yy, yw, yh, 16); ctx.clip();
  ctx.fillStyle = dikeyGrad(ctx, yy, yy + yh, RENK.labUst, RENK.labAlt); ctx.fillRect(yx, yy, yw, yh);
  ctx.translate(0, yy);
  const yolUstY = yh - 46, aralik = 86 * 0.56 + 14;
  const hr = harita({ x: aralik, y: 0, w: Math.max(yw - 2 * aralik, 10), h: Math.max(yh, 10) }, yolEks.alan, [0, 1]);
  asfaltYol(ctx, 8, yw - 8, yolUstY, 14, yolEks.bolmeler.map(hr.sx), ivmeli);
  ctx.font = FONT; ctx.fillStyle = SAHNE.ikincil; ctx.textBaseline = "top"; ctx.textAlign = "center";
  for (const c of yolEks.bolmeler) ctx.fillText(nicelikTR(c, "m", 1), hr.sx(c), yolUstY + 22);
  for (const iz of m.izler(t)) {
    ctx.fillStyle = "rgb(255,214,77)"; ctx.beginPath(); ctx.arc(hr.sx(iz), yolUstY + 7, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  const yon = hiz < -1e-9 || (Math.abs(hiz) <= 1e-9 && m.a < 0) ? -1 : 1;
  const fren = ivmeli && hiz * m.a < -1e-6;
  const arabaX = hr.sx(konum);
  otomobil(ctx, arabaX, yolUstY, 86, yon, RENK.hareketKuvvet, fren);
  const vY = Math.max(40, arabaTepe(yolUstY, 86) - 16), aY = Math.max(16, vY - 26);
  const enBuyukHiz = Math.max(Math.abs(m.hizAraligi[0]), Math.abs(m.hizAraligi[1]), 1);
  yolOku(ctx, arabaX, vY, 125 * (hiz / enBuyukHiz), "v", RENK.hiz, 28, yw - 28);
  if (ivmeli) yolOku(ctx, arabaX, aY, 42 * m.a, "a", RENK.uyari, 28, yw - 28);
  ctx.restore();
  yuvarlakDikdortgen(ctx, yx + 0.75, yy + 0.75, yw - 1.5, yh - 1.5, 16);
  ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5; ctx.stroke();

  // Grafikler: konum–zaman, hız–zaman (altı yer değiştirme), ivmeli harekette ivme–zaman.
  const gy = 216, gh = h - gy - 4, adet = ivmeli ? 3 : 2, bosluk = 8, gw = (w - bosluk * (adet - 1)) / adet;
  const grafikler = [
    { yEtiket: "*x* (m)", yEksen: konumEks, noktalar: m.ornekler(t, m.konum), renk: RENK.vurgu, alan: false },
    { yEtiket: "*v* (m/s)", yEksen: hizEks, noktalar: m.ornekler(t, m.hiz), renk: RENK.hiz, alan: true },
  ];
  if (ivmeli) grafikler.push({ yEtiket: "*a* (m/s²)", yEksen: ivmeEks, noktalar: m.ornekler(t, () => m.a, 2), renk: RENK.uyari, alan: true });
  grafikler.forEach((g, i) => canliGrafik(ctx, i * (gw + bosluk), gy, gw, gh, { ...g, tEksen: zaman }));
}

export function hareketAciklama(deger, ivmeli) {
  const m = hareketKur(deger.initialVelocity, ivmeli ? deger.acceleration : 0);
  return `Yatay yolda hareket eden araç; ilk hız ${sayiTR(m.v0, 0)} m/s` + (ivmeli ? `, ivme ${sayiTR(m.a, 1)} m/s²` : "");
}
