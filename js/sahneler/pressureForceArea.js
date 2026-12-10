// `pressureForceArea` sahnesi (9. sınıf Akışkanlar, "Basınç"): süngere bastıran blok; basınç–kuvvet ve basınç–alan grafikleri.
// Swift: FizikKit/.../Animations/PressureForceArea.swift (model) + FizikDers/.../Views/Animations/PressureForceAreaView.swift (çizim).
// Not: Swift `GraphicsContext.opacity` atanır (çarpılmaz); burada da `ctx.globalAlpha` atanarak aynı davranış korunur.
import { RENK, yumusat, dikeyGrad, yuvarlakDikdortgen, ok, alfaRenk, sayiTR, nicelikTR } from "../anim/cizim.js";

// ---------- Model ----------
const ALAN1 = 0.5, KUVVET1_MAKS = 240, ALAN2 = 0.25, KUVVET2_MAKS = 120, KUVVET_ADIM = 60;
const EGRI_KUVVET = 120, EGRI_ALANLARI = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1.0, 1.2], EGRI_BASI = 0.2, EGRI_SONU = 1.2;
const KUVVET_EKSEN_MAKS = 240, KUVVET_EKSEN_ADIM = 60, BASINC_EKSEN_MAKS = 600, BASINC_KUVVET_ADIM = 120;
const ALAN_EKSEN_MAKS = 1.2, ALAN_EKSEN_ADIM = 0.2, BASINC_ALAN_ADIM = 100;
const basinc = (kuvvet, alan) => kuvvet / alan;

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** PressureForceArea.state(frame, ambient:) */
function durum(kare, ortam) {
  const time = gercekZaman(kare), clock = ortam ?? time;
  const r = kare.ilerleme("forceRise"), s = kare.ilerleme("smallerArea"), c = kare.ilerleme("areaCurve"), h = kare.ilerleme("half");
  let force, area;
  if (h > 0) {
    force = EGRI_KUVVET;
    area = EGRI_SONU - 0.7 * pencere(h, 0, 0.15) + 0.5 * pencere(h, 0.4, 0.7);
  } else if (c > 0) {
    force = EGRI_KUVVET;
    area = ALAN2 - 0.05 * pencere(c, 0, 0.15) + (EGRI_SONU - EGRI_BASI) * pencere(c, 0.15, 0.9);
  } else if (s > 0) {
    force = KUVVET1_MAKS * (1 - pencere(s, 0, 0.2)) + KUVVET2_MAKS * pencere(s, 0.4, 0.8);
    area = ALAN1 - (ALAN1 - ALAN2) * pencere(s, 0.2, 0.4);
  } else {
    force = KUVVET1_MAKS * pencere(r, 0.2, 1);
    area = ALAN1;
  }
  const line1 = KUVVET1_MAKS * pencere(r, 0.2, 1), line2 = KUVVET2_MAKS * pencere(s, 0.4, 0.8);
  const curve = EGRI_BASI + (EGRI_SONU - EGRI_BASI) * pencere(c, 0.15, 0.9), areaGraph = pencere(c, 0, 0.15);
  return {
    time, intro: pencere(r, 0, 0.2), force, area, pressure: basinc(force, area), forceGraph: 1 - areaGraph, areaGraph, line1, line2,
    dots1: [1, 2, 3, 4].map((k) => pencere(line1, KUVVET_ADIM * k - 10, KUVVET_ADIM * k)),
    dots2: [1, 2].map((k) => pencere(line2, KUVVET_ADIM * k - 10, KUVVET_ADIM * k)),
    curve,
    dots3: EGRI_ALANLARI.map((a) => { const lo = a >= EGRI_SONU ? a - 0.04 : a; return pencere(curve, lo, lo + 0.04); }),
    mark1: pencere(h, 0.15, 0.25), mark2: pencere(h, 0.7, 0.8), note: pencere(h, 0.8, 0.95),
    pulse: 0.5 + 0.5 * Math.sin(2 * Math.PI * clock / 1.6),
  };
}

// ---------- Çizim ----------
const R = {
  ink: "#2A313B", ikincil: "#5B6470", kagit: RENK.kagit, halo: "#FFFFFF", force: RENK.kuvvet, accent: RENK.vurgu, warning: RENK.uyari,
  spongeTop: "#F6DB78", spongeBottom: "#E3B93F", spongePore: "#B98A22", steelTop: RENK.celikUst, steelBottom: RENK.celikAlt,
  labTop: RENK.labUst, labBottom: RENK.labAlt, paperGrid: "#9CCBD6", paperGridMajor: "#6FB3C4",
};
const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
const SATIR = 24;
const BLOK_YUKSEKLIGI = 30, SUNGER_YARI = 100, SUNGER_YUKSEKLIGI = 100, BLOK_ALAN = 150, OK_NEWTON = 0.4, CUKME_PASCAL = 0.07;
const KUVVET_GORUNUM_MAKS = 260, ALAN_GORUNUM_MAKS = 1.3;
const GOZENEK = [[-0.62, 0.55, 3.2], [-0.15, 0.7, 2.6], [0.45, 0.62, 3.4], [0.7, 0.88, 2.4], [-0.5, 0.88, 2.8], [0.1, 0.92, 3.0], [-0.8, 0.3, 2.2], [0.82, 0.4, 2.6], [-0.3, 0.38, 2.0], [0.28, 0.45, 2.2]];

function yz(ctx, metin, x, y, { kalin = false, renk = R.ink, hiza = "left", italik = false } = {}) {
  ctx.font = `${italik ? "italic " : ""}${kalin ? "bold" : "500"} 20px ${FONT}`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
function gen(ctx, metin, kalin = false, italik = false) { ctx.font = `${italik ? "italic " : ""}${kalin ? "bold" : "500"} 20px ${FONT}`; return ctx.measureText(metin).width; }
function disk(ctx, x, y, r, renk, alfa = 1) { ctx.fillStyle = alfa < 1 ? alfaRenk(renk, alfa) : renk; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2); ctx.fill(); }
function kagitKart(ctx, x, y, w, h, r = 12) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
}
function yumusakGolge(ctx, cx, cy, genislik, yukseklik, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(yukseklik * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, genislik / 2, yukseklik / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function nicelik(ctx, simge, geri, sol, y, renk) {
  const g = gen(ctx, simge, true, true);
  yz(ctx, simge, sol, y, { kalin: true, renk, italik: true });
  yz(ctx, geri, sol + g, y, { kalin: true, renk });
}
const nicelikGenisligi = (ctx, simge, geri) => gen(ctx, simge, true, true) + gen(ctx, geri, true);
const ortaliNicelik = (ctx, simge, geri, cx, y, renk) => nicelik(ctx, simge, geri, cx - nicelikGenisligi(ctx, simge, geri) / 2, y, renk);
function alanYazisi(alan) {
  const onda = alan * 10, basamak = Math.abs(onda - Math.round(onda)) < 0.005 ? 1 : 2;
  return nicelikTR(alan, "m²", basamak);
}

function yerlesim(w, h) {
  const u = Math.min(w / 585, h / 395), L = { w, h, u };
  L.noteCenter = h - 4 - SATIR / 2; L.noteTop = h - 4 - SATIR;
  const split = Math.round(0.40 * w);
  L.center = split / 2;
  L.surface = 4 + 2 * SATIR + 12 + (BLOK_YUKSEKLIGI + 240 * OK_NEWTON) * u;
  L.card = { x: split, y: 6, w: w - 6 - split, h: L.noteTop - 12 };
  L.axisX = L.card.x + 54; L.plotRight = L.card.x + L.card.w - 20; L.plotTop = L.card.y + 50; L.plotBottom = L.card.y + L.card.h - 58;
  L.plotWidth = L.plotRight - L.axisX; L.plotHeight = L.plotBottom - L.plotTop;
  L.pxK = (f) => L.axisX + L.plotWidth * (f / KUVVET_GORUNUM_MAKS);
  L.pxA = (a) => L.axisX + L.plotWidth * (a / ALAN_GORUNUM_MAKS);
  L.py = (p) => L.plotBottom - L.plotHeight * (p / BASINC_EKSEN_MAKS);
  return L;
}

function sungerCiz(ctx, L, d) {
  const u = L.u, xc = L.center, yuzey = L.surface, yari = SUNGER_YARI * u, boy = SUNGER_YUKSEKLIGI * u;
  const dent = d.pressure * CUKME_PASCAL * u, blokYari = d.area * BLOK_ALAN * u / 2, alt = yuzey + boy;
  yumusakGolge(ctx, xc, alt + 3, 2 * yari + 10, 10, 0.25);
  const omuz = Math.max(Math.min(6 * u + 0.3 * dent, yari - blokYari - 1), 0);
  const govde = () => {
    ctx.beginPath(); ctx.moveTo(xc - yari, alt); ctx.lineTo(xc - yari, yuzey); ctx.lineTo(xc - blokYari - omuz, yuzey);
    ctx.bezierCurveTo(xc - blokYari - omuz * 0.45, yuzey, xc - blokYari, yuzey + dent * 0.4, xc - blokYari, yuzey + dent);
    ctx.lineTo(xc + blokYari, yuzey + dent);
    ctx.bezierCurveTo(xc + blokYari, yuzey + dent * 0.4, xc + blokYari + omuz * 0.45, yuzey, xc + blokYari + omuz, yuzey);
    ctx.lineTo(xc + yari, yuzey); ctx.lineTo(xc + yari, alt); ctx.closePath();
  };
  govde(); ctx.fillStyle = dikeyGrad(ctx, yuzey, alt, R.spongeTop, R.spongeBottom); ctx.fill();
  ctx.save(); govde(); ctx.clip();
  for (const [px, py, pr] of GOZENEK) {
    ctx.beginPath(); ctx.ellipse(xc + px * yari, yuzey + py * boy, pr * u, pr * 0.7 * u, 0, 0, Math.PI * 2);
    ctx.fillStyle = alfaRenk(R.spongePore, 0.55); ctx.fill();
  }
  ctx.restore();
  govde(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
  if (dent > 0.5) {
    ctx.beginPath(); ctx.moveTo(xc - yari - 2, yuzey); ctx.lineTo(xc + yari + 2, yuzey);
    ctx.strokeStyle = alfaRenk(R.ink, 0.75); ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  }
  const ust = yuzey - BLOK_YUKSEKLIGI * u + dent;
  yuvarlakDikdortgen(ctx, xc - blokYari, ust, 2 * blokYari, BLOK_YUKSEKLIGI * u, 4);
  ctx.fillStyle = dikeyGrad(ctx, ust, ust + BLOK_YUKSEKLIGI * u, R.steelTop, R.steelBottom); ctx.fill();
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.2; ctx.stroke();
  ok(ctx, xc, ust - d.force * OK_NEWTON * u, xc, ust - 2, { renk: R.force, kalinlik: 4 });
  ortaliNicelik(ctx, "F", " = " + nicelikTR(Math.round(d.force), "N", 0), xc, 4 + SATIR / 2, R.force);
  ortaliNicelik(ctx, "A", " = " + alanYazisi(d.area), xc, 4 + SATIR * 1.5, R.ink);
  ortaliNicelik(ctx, "P", " = " + nicelikTR(Math.round(d.pressure), "Pa", 0), xc, alt + 10 + SATIR / 2, R.accent);
}

function izgaraCiz(ctx, L, xAna, xKucuk, yAna, yKucuk) {
  const ciz = (xs, ys, renk, lw) => {
    ctx.beginPath();
    for (const x of xs) { ctx.moveTo(x, L.plotTop); ctx.lineTo(x, L.plotBottom); }
    for (const y of ys) { ctx.moveTo(L.axisX, y); ctx.lineTo(L.plotRight, y); }
    ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.stroke();
  };
  ciz(xKucuk, yKucuk, alfaRenk(R.paperGrid, 0.5), 0.6);
  ciz(xAna, yAna, alfaRenk(R.paperGridMajor, 0.7), 1);
}

function sayilariCiz(ctx, L, yEtiket, xEtiket) {
  for (const [m, y] of yEtiket) yz(ctx, m, L.axisX - 14, y, { renk: R.ikincil, hiza: "right" });
  let enGeniş = 0;
  for (const [m] of xEtiket) enGeniş = Math.max(enGeniş, gen(ctx, m));
  const aralik = xEtiket.length > 1 ? Math.abs(xEtiket[1][1] - xEtiket[0][1]) : 100, her = aralik - enGeniş < 10 ? 2 : 1;
  xEtiket.forEach(([m, x], k) => { if (k % her === 0) yz(ctx, m, x, L.plotBottom + 14, { renk: R.ikincil, hiza: "center" }); });
}

function imlecCiz(ctx, x, y, pulse) {
  disk(ctx, x, y, 9 + 3 * pulse, R.ink, 0.18); disk(ctx, x, y, 7, "#FFFFFF"); disk(ctx, x, y, 5, R.ink);
}
function noktaCiz(ctx, x, y, renk, gor) {
  const a = yumusat(gor);
  if (!(a > 0.003)) return;
  disk(ctx, x, y, 10.5 * a, "#FFFFFF"); disk(ctx, x, y, 8 * a, renk);
}
function kunye(ctx, sag, y, geri, renk, opaklik, simge = "A") {
  if (!(opaklik > 0.003)) return;
  ctx.save(); ctx.globalAlpha = opaklik;
  nicelik(ctx, simge, geri, sag - nicelikGenisligi(ctx, simge, geri), y, renk);
  ctx.restore();
}

function kuvvetGrafigi(ctx, L, d) {
  const kuvvetler = [0, 1, 2, 3, 4].map((k) => k * KUVVET_EKSEN_ADIM), basinclar = [0, 1, 2, 3, 4, 5].map((k) => k * BASINC_KUVVET_ADIM);
  const yarimK = [30, 90, 150, 210], yarimB = [60, 180, 300, 420, 540];
  izgaraCiz(ctx, L, kuvvetler.map(L.pxK), yarimK.map(L.pxK), basinclar.map(L.py), yarimB.map(L.py));
  sayilariCiz(ctx, L, basinclar.map((p) => [sayiTR(p, 0), L.py(p)]), kuvvetler.map((f) => [sayiTR(f, 0), L.pxK(f)]));
  yz(ctx, "Kuvvet (N)", L.plotRight, L.plotBottom + 44, { kalin: true, hiza: "right" });
  for (const [alan, uzunluk, renk] of [[ALAN1, d.line1, R.accent], [ALAN2, d.line2, R.warning]]) {
    if (!(uzunluk > 0.01)) continue;
    ctx.beginPath(); ctx.moveTo(L.pxK(0), L.py(0)); ctx.lineTo(L.pxK(uzunluk), L.py(basinc(uzunluk, alan)));
    ctx.strokeStyle = renk; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
  }
  d.dots1.forEach((a, k) => { const f = KUVVET_ADIM * (k + 1); noktaCiz(ctx, L.pxK(f), L.py(basinc(f, ALAN1)), R.accent, a); });
  d.dots2.forEach((a, k) => { const f = KUVVET_ADIM * (k + 1); noktaCiz(ctx, L.pxK(f), L.py(basinc(f, ALAN2)), R.warning, a); });
  const ikinci = yumusat(Math.min(Math.max(d.line2 / 10, 0), 1));
  kunye(ctx, L.plotRight, L.plotBottom - 8 - SATIR * 1.5, " = " + alanYazisi(ALAN1), R.accent, 1);
  kunye(ctx, L.plotRight, L.plotBottom - 8 - SATIR * 0.5, " = " + alanYazisi(ALAN2), R.warning, ikinci);
  imlecCiz(ctx, L.pxK(d.force), L.py(d.pressure), d.pulse);
}

function yarimIsaretleri(ctx, L, d) {
  for (const [alan, gor] of [[0.5, d.mark1], [1.0, d.mark2]]) {
    const g = yumusat(gor);
    if (!(g > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = g;
    const p = basinc(EGRI_KUVVET, alan), x = L.pxA(alan), y = L.py(p), r = 15 + 3 * d.pulse;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = R.warning; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(L.axisX, y); ctx.lineTo(x - r, y); ctx.moveTo(x, y + r); ctx.lineTo(x, L.plotBottom);
    ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
    yz(ctx, nicelikTR(p, "Pa", 0), x - 8, y + 30, { kalin: true, renk: R.warning, hiza: "right" });
    ctx.restore();
  }
  const not = yumusat(d.note);
  if (not > 0.003) {
    ctx.save(); ctx.globalAlpha = not;
    const x = L.pxA(0.58), y = L.plotTop + 10 + SATIR * 2.4;
    yz(ctx, "Alan 2 katı,", x, y, { kalin: true, renk: R.warning });
    yz(ctx, "basınç yarı.", x, y + SATIR, { kalin: true, renk: R.warning });
    ctx.restore();
  }
}

function alanGrafigi(ctx, L, d) {
  const alanlar = [0, 1, 2, 3, 4, 5, 6].map((k) => k * ALAN_EKSEN_ADIM), basinclar = [0, 1, 2, 3, 4, 5, 6].map((k) => k * BASINC_ALAN_ADIM);
  const yarimA = [0.1, 0.3, 0.5, 0.7, 0.9, 1.1], yarimB = [50, 150, 250, 350, 450, 550];
  izgaraCiz(ctx, L, alanlar.map(L.pxA), yarimA.map(L.pxA), basinclar.map(L.py), yarimB.map(L.py));
  sayilariCiz(ctx, L, basinclar.map((p) => [sayiTR(p, 0), L.py(p)]), alanlar.map((a) => [sayiTR(a, 1), L.pxA(a)]));
  yz(ctx, "Yüzey alanı (m²)", L.plotRight, L.plotBottom + 44, { kalin: true, hiza: "right" });
  if (d.curve > EGRI_BASI + 0.001) {
    ctx.beginPath();
    for (let k = 0; k <= 80; k++) {
      const a = EGRI_BASI + (d.curve - EGRI_BASI) * k / 80, x = L.pxA(a), y = L.py(basinc(EGRI_KUVVET, a));
      k === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = R.accent; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  EGRI_ALANLARI.forEach((a, k) => noktaCiz(ctx, L.pxA(a), L.py(basinc(EGRI_KUVVET, a)), R.accent, d.dots3[k]));
  kunye(ctx, L.plotRight, L.plotTop + 10 + SATIR / 2, " = " + nicelikTR(EGRI_KUVVET, "N", 0), R.force, 1, "F");
  yarimIsaretleri(ctx, L, d);
  imlecCiz(ctx, L.pxA(d.area), L.py(d.pressure), d.pulse);
}

function grafikCiz(ctx, L, d) {
  const C = L.card, { axisX, plotRight: sag, plotTop: ust, plotBottom: alt } = L;
  kagitKart(ctx, C.x, C.y, C.w, C.h, 12);
  ctx.beginPath(); ctx.moveTo(axisX, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(axisX, alt); ctx.lineTo(axisX, ust - 6);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(axisX, ust - 10); ctx.lineTo(axisX - 5, ust - 1); ctx.lineTo(axisX + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = R.ink; ctx.fill();
  yz(ctx, "Basınç (Pa)", C.x + 12, C.y + 20, { kalin: true });
  const kg = yumusat(d.forceGraph);
  if (kg > 0.003) { ctx.save(); ctx.globalAlpha = kg; kuvvetGrafigi(ctx, L, d); ctx.restore(); }
  const ag = yumusat(d.areaGraph);
  if (ag > 0.003) { ctx.save(); ctx.globalAlpha = ag; alanGrafigi(ctx, L, d); ctx.restore(); }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labTop, R.labBottom); ctx.fillRect(0, 0, w, h);
  const giris = yumusat(d.intro);
  if (giris > 0.003) {
    ctx.save(); ctx.globalAlpha = giris;
    sungerCiz(ctx, L, d); grafikCiz(ctx, L, d);
    ctx.restore();
  }
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.noteCenter, { renk: R.ikincil });
  ctx.restore();
}

export const model = { durum, basinc };
