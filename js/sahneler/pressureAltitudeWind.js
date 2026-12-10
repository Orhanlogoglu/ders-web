// `pressureAltitudeWind` sahnesi (9. sınıf Akışkanlar, "Açık Hava Basıncı"): balonla basınç–yükseklik grafiği, yüksek/alçak basınç haritası, rüzgâr ve kesit.
// Swift: FizikKit/.../Animations/PressureAltitudeWind.swift (model) + FizikDers/.../Views/Animations/PressureAltitudeWindView.swift (çizim).
// Not: Swift `GraphicsContext.opacity` atanır (çarpılmaz); burada da `ctx.globalAlpha` atanarak aynı davranış korunur.
import { RENK, yumusat, dikeyGrad, yuvarlakDikdortgen, ok, alfaRenk, sayiTR } from "../anim/cizim.js";

// ---------- Model ----------
const PROFIL = [[0, 101.3], [1, 89.9], [2, 79.5], [3, 70.1], [4, 61.6], [5, 54.0], [6, 47.2], [7, 41.1], [8, 35.6], [9, 30.7], [10, 26.5]];
const MAKS_YUKSEKLIK = 10, BASINC_MAKS = 120, BASINC_ADIM = 40, YUKSEKLIK_ADIM = 2;
const YUKSEK_BASINC = 102, ALCAK_BASINC = 99;

function basinc(km) {
  const h = Math.min(Math.max(km, 0), MAKS_YUKSEKLIK), i = Math.min(Math.floor(h), PROFIL.length - 2);
  const a = PROFIL[i], b = PROFIL[i + 1];
  return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]);
}
const azalma = (km) => PROFIL[km][1] - PROFIL[km + 1][1];

const PARCACIK_SAYISI = 110, SALINIM_X = 0.018, SALINIM_Y = 0.004, SALINIM_HIZI = 1.7;
const PARCACIKLAR = (() => {
  const alanlar = [];
  for (let i = 0; i < PROFIL.length - 1; i++) alanlar.push((PROFIL[i][1] + PROFIL[i + 1][1]) / 2);
  const toplam = alanlar.reduce((a, b) => a + b, 0), altin = 0.6180339887498949;
  return Array.from({ length: PARCACIK_SAYISI }, (_, k) => {
    let hedef = (k + 0.5) / PARCACIK_SAYISI * toplam, km = 0;
    while (km < alanlar.length - 1 && hedef > alanlar[km]) { hedef -= alanlar[km]; km++; }
    const v = (km + Math.min(hedef / alanlar[km], 1)) / MAKS_YUKSEKLIK;
    return { x: (k * altin) % 1, v, fazX: (k * 2.3999632297286533) % (2 * Math.PI), fazY: (k * 1.7320508075688772) % (2 * Math.PI) };
  });
})();
const parcacikKonumu = (p, saat) => [p.x + SALINIM_X * Math.sin(SALINIM_HIZI * saat + p.fazX), p.v + SALINIM_Y * Math.cos(SALINIM_HIZI * 1.3 * saat + p.fazY)];

const HARITA = {
  highCenter: 0.22, lowCenter: 0.78, radiusX: 0.17, radiusY: 0.30, arrowLanes: [-0.2, 0, 0.2], flowLanes: [-0.1, 0.1],
  shrunkFraction: 0.575, highDots: 26, lowDots: 14, ringInner: 0.72, ringOuter: 0.95, flowInset: 0.6, flowPerLane: 4, flowSpeed: 0.2,
};
function halkaNoktalari(adet, tohum) {
  return Array.from({ length: adet }, (_, k) => {
    const t = (k + 0.5) / adet;
    const r = Math.sqrt(HARITA.ringInner ** 2 + (HARITA.ringOuter ** 2 - HARITA.ringInner ** 2) * t);
    const aci = k * 2.399963229728653 + tohum * 0.7;
    return { ex: r * Math.cos(aci), ey: r * Math.sin(aci), fazX: (k + tohum) * 1.3, fazY: (k + tohum) * 2.1 };
  });
}
const YUKSEK_NOKTALAR = halkaNoktalari(HARITA.highDots, 1), ALCAK_NOKTALAR = halkaNoktalari(HARITA.lowDots, 5);
const NOKTA_SALINIMI = 0.035;
const alanNoktasi = (d, saat) => [d.ex + NOKTA_SALINIMI * Math.sin(SALINIM_HIZI * saat + d.fazX), d.ey + NOKTA_SALINIMI * Math.cos(SALINIM_HIZI * saat + d.fazY)];

const AKAN = [];
HARITA.flowLanes.forEach((_, serit) => { for (let j = 0; j < HARITA.flowPerLane; j++) AKAN.push({ serit, kayma: (j + 0.37 * (serit % 2)) / HARITA.flowPerLane }); });
function akis(d, saat) {
  const boyunca = (d.kayma + HARITA.flowSpeed * saat) % 1, kenar = 0.15;
  return { boyunca, sonuk: Math.max(Math.min(boyunca / kenar, (1 - boyunca) / kenar, 1), 0) };
}

const KESIT_SUTUN = [-1, -1 / 3, 1 / 3, 1];
const SOGUK = Array.from({ length: 10 }, (_, k) => ({ x: KESIT_SUTUN[k % 4], kayma: k / 10 }));
const SICAK = Array.from({ length: 6 }, (_, k) => ({ x: KESIT_SUTUN[(k + 1) % 4], kayma: k / 6 }));
const KESIT_HIZI = 0.2;
function kesitYolu(d, saat) {
  const a = (d.kayma + KESIT_HIZI * saat) % 1, kenar = 0.2;
  return { boyunca: a, sonuk: Math.max(Math.min(a / kenar, (1 - a) / kenar, 1), 0) };
}

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);
function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const haritaYuksekligi = (shrink) => 1 - (1 - HARITA.shrunkFraction) * Math.min(Math.max(shrink, 0), 1);

/** PressureAltitudeWind.state(frame, ambient:) */
function durum(kare, ortam) {
  const time = gercekZaman(kare), clock = ortam ?? time;
  const c = kare.ilerleme("climb"), v = kare.ilerleme("curve"), f = kare.ilerleme("fronts"), w = kare.ilerleme("wind"), h = kare.ilerleme("heat");
  const altitude = 5 * pencere(c, 0.15, 1) + 5 * pencere(v, 0, 0.85), swap = pencere(f, 0, 0.3);
  return {
    time, clock, intro: pencere(c, 0, 0.15), altitude, pressure: basinc(altitude), cursor: pencere(c, 0.1, 0.2),
    pulse: 0.5 + 0.5 * Math.sin(2 * Math.PI * clock / 1.6), firstDrop: pencere(v, 0.55, 0.7), lastDrop: pencere(v, 0.88, 1),
    graphStage: 1 - swap, mapStage: swap, blobs: pencere(f, 0.2, 0.5), values: pencere(f, 0.5, 0.8), dots: pencere(f, 0.3, 0.7),
    arrows: pencere(w, 0, 0.45), flow: pencere(w, 0.3, 0.7), windLabel: pencere(w, 0.6, 0.9),
    shrink: pencere(h, 0, 0.35), section: pencere(h, 0.25, 0.5), coldArrows: pencere(h, 0.4, 0.65), warmArrows: pencere(h, 0.6, 0.85),
    sectionLabels: pencere(h, 0.8, 1),
  };
}

// ---------- Çizim ----------
const R = {
  ink: "#2A313B", ikincil: "#5B6470", kagit: RENK.kagit, halo: "#FFFFFF", accent: RENK.vurgu, warning: RENK.uyari,
  skyTop: "#E8F1F9", skyBottom: "#FAFCFE", earthTop: "#CDC3A6", earthBottom: "#B0A586", earthEdge: "#6F6549", air: "#4A6C8F",
  plateEdge: "#7F95AA", balloonLight: "#F6A25A", basket: "#8A6A3F", labTop: RENK.labUst, labBottom: RENK.labAlt,
  paperGrid: "#9CCBD6", paperGridMajor: "#6FB3C4",
};
const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
const SATIR = 24;

function yz(ctx, metin, x, y, { kalin = false, renk = R.ink, hiza = "left", boyut = 20, agirlik = null } = {}) {
  ctx.font = `${agirlik ?? (kalin ? "bold" : "500")} ${boyut}px ${FONT}`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
function gen(ctx, metin, kalin = false) { ctx.font = `${kalin ? "bold" : "500"} 20px ${FONT}`; return ctx.measureText(metin).width; }
function disk(ctx, x, y, r, renk, alfa = 1) { ctx.fillStyle = alfa < 1 ? alfaRenk(renk, alfa) : renk; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2); ctx.fill(); }
function kagitKart(ctx, x, y, w, h, r = 12) {
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = R.kagit; ctx.fill(); ctx.restore();
}
function haleliOk(ctx, x0, y0, x1, y1, renk) { ok(ctx, x0, y0, x1, y1, { renk, kalinlik: 5 }); }

function yerlesim(w, h, shrink) {
  const u = Math.max(Math.min(w / 585, h / 395), 0.1), L = { w, h, u };
  L.noteCenter = h - 4 - SATIR / 2; L.bottom = L.noteCenter - SATIR / 2 - 4;
  L.panel = { x: 6, y: 6, w: 186 * u, h: L.bottom - 6 };
  L.card = { x: L.panel.x + L.panel.w + 8, y: 6, w: w - 6 - (L.panel.x + L.panel.w + 8), h: L.bottom - 6 };
  L.groundY = L.panel.y + L.panel.h - 22 * u; L.topY = L.panel.y + 10 * u + 51 * u; L.scaleX = L.panel.x + 70 * u;
  L.axisX = L.card.x + 58; L.plotRight = L.card.x + L.card.w - 30; L.plotTop = L.card.y + 48; L.plotBottom = L.card.y + L.card.h - 58;
  const usable = L.bottom - 6, mapH = usable * haritaYuksekligi(shrink);
  L.map = { x: 6, y: 6, w: w - 12, h: mapH };
  L.section = { x: 6, y: L.map.y + L.map.h + 8, w: w - 12, h: Math.max(L.bottom - (L.map.y + L.map.h + 8), 0) };
  L.s = (v) => v * u;
  L.kmOlcek = (L.groundY - L.topY) / MAKS_YUKSEKLIK; L.ky = (km) => L.groundY - L.kmOlcek * km;
  L.plotWidth = L.plotRight - L.axisX; L.plotHeight = L.plotBottom - L.plotTop;
  L.px = (km) => L.axisX + L.plotWidth * (km / MAKS_YUKSEKLIK); L.py = (kPa) => L.plotBottom - L.plotHeight * (kPa / BASINC_MAKS);
  return L;
}

function balonCiz(ctx, L, bx, by) {
  const u = L.u, sepetUst = by - 11 * u, zarfAlt = sepetUst - 6 * u, rx = 14 * u, ry = 17 * u, cx = bx, cy = zarfAlt - ry;
  ctx.beginPath();
  for (const sx of [-1, 1]) { ctx.moveTo(cx + sx * 6 * u, zarfAlt - 2 * u); ctx.lineTo(cx + sx * 5 * u, sepetUst); }
  ctx.strokeStyle = R.ink; ctx.lineWidth = 1.8; ctx.lineCap = "butt"; ctx.stroke();
  yuvarlakDikdortgen(ctx, bx - 7 * u, sepetUst, 14 * u, 11 * u, 2);
  ctx.fillStyle = R.basket; ctx.fill(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2; ctx.stroke();
  const zarf = () => { ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); };
  zarf();
  const g = ctx.createLinearGradient(cx - rx, cy, cx + rx, cy); g.addColorStop(0, R.balloonLight); g.addColorStop(1, R.warning);
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); zarf(); ctx.clip();
  ctx.beginPath(); ctx.ellipse(cx, cy, 5 * u, ry + 2, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
  zarf(); ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.stroke();
}

function panelCiz(ctx, L, d) {
  const P = L.panel;
  kagitKart(ctx, P.x, P.y, P.w, P.h, 12);
  ctx.save();
  yuvarlakDikdortgen(ctx, P.x, P.y, P.w, P.h, 12); ctx.clip();
  yuvarlakDikdortgen(ctx, P.x, P.y, P.w, P.h, 12);
  ctx.fillStyle = dikeyGrad(ctx, P.y, L.groundY, R.skyTop, R.skyBottom); ctx.fill();
  const intro = yumusat(d.intro);
  const sol = P.x + 80 * L.u, sag = P.x + P.w - 8 * L.u, yaricap = 3 * L.u;
  for (const p of PARCACIKLAR) {
    const q = parcacikKonumu(p, d.clock);
    disk(ctx, sol + q[0] * (sag - sol), L.ky(q[1] * MAKS_YUKSEKLIK), yaricap, R.air, 0.85 * intro);
  }
  const dugum = [[132, 0], [148, 0.8], [160, 1.3], [172, 2.0], [186, 2.6]];
  const toprak = dikeyGrad(ctx, L.ky(2.6), P.y + P.h, R.earthTop, R.earthBottom);
  ctx.fillStyle = toprak; ctx.fillRect(P.x, L.groundY, P.w, P.y + P.h - L.groundY);
  ctx.beginPath(); ctx.moveTo(P.x + L.s(dugum[0][0]), L.groundY);
  for (const k of dugum.slice(1)) ctx.lineTo(P.x + L.s(k[0]), L.ky(k[1]));
  ctx.lineTo(P.x + P.w, P.y + P.h); ctx.lineTo(P.x + L.s(dugum[0][0]), P.y + P.h); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(P.x, L.groundY); ctx.lineTo(P.x + L.s(dugum[0][0]), L.groundY);
  for (const k of dugum.slice(1)) ctx.lineTo(P.x + L.s(k[0]), L.ky(k[1]));
  ctx.strokeStyle = R.earthEdge; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();

  if (intro > 0.003) {
    ctx.globalAlpha = intro;
    ctx.beginPath(); ctx.moveTo(L.scaleX, L.groundY); ctx.lineTo(L.scaleX, L.topY);
    ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.stroke();
    for (let km = 0; km <= 10; km++) {
      const y = L.ky(km), buyuk = km % 2 === 0;
      ctx.beginPath(); ctx.moveTo(L.scaleX, y); ctx.lineTo(L.scaleX + L.s(buyuk ? 10 : 6), y);
      ctx.strokeStyle = R.ink; ctx.lineWidth = buyuk ? 2.5 : 1.5; ctx.stroke();
      if (buyuk) yz(ctx, km === 10 ? "10 km" : String(km), L.scaleX - 7, y, { renk: R.ikincil, hiza: "right" });
    }
    const sepetY = L.ky(d.altitude), balonX = P.x + 112 * L.u;
    ctx.beginPath(); ctx.moveTo(L.scaleX, sepetY); ctx.lineTo(balonX - 14 * L.u, sepetY);
    ctx.strokeStyle = alfaRenk(R.ink, 0.55); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
    disk(ctx, L.scaleX, sepetY, 6, "#FFFFFF"); disk(ctx, L.scaleX, sepetY, 4.5, R.warning);
    balonCiz(ctx, L, balonX, sepetY);
  }
  ctx.restore();
}

function okumaKutusu(ctx, metin, ax, ay, solaHizali, kenar, sinir) {
  const g = gen(ctx, metin, true) + 16, h = SATIR + 6;
  let x = solaHizali ? ax : ax - g, y = ay;
  if (sinir) {
    x = Math.min(Math.max(x, sinir.x), sinir.x + sinir.w - g);
    y = Math.min(Math.max(y, sinir.y + h / 2), sinir.y + sinir.h - h / 2);
  }
  yuvarlakDikdortgen(ctx, x, y - h / 2, g, h, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fill();
  ctx.strokeStyle = alfaRenk(kenar, 0.85); ctx.lineWidth = kenar === R.warning ? 2.5 : 1; ctx.stroke();
  yz(ctx, metin, x + g / 2, y, { kalin: true, hiza: "center" });
}

function kartCiz(ctx, L, d) {
  const C = L.card, { axisX, plotRight: sag, plotTop: ust, plotBottom: alt } = L;
  kagitKart(ctx, C.x, C.y, C.w, C.h, 12);
  const kucuk = [], buyuk = [];
  for (let km = 0; km <= 10; km++) (km % YUKSEKLIK_ADIM === 0 ? buyuk : kucuk).push([L.px(km), ust, L.px(km), alt]);
  for (let k = 0; k <= BASINC_MAKS; k += BASINC_ADIM / 2) (k % BASINC_ADIM === 0 ? buyuk : kucuk).push([axisX, L.py(k), sag, L.py(k)]);
  const ciz = (liste, renk, lw) => { ctx.beginPath(); for (const [a, b, c, e] of liste) { ctx.moveTo(a, b); ctx.lineTo(c, e); } ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.stroke(); };
  ciz(kucuk, alfaRenk(R.paperGrid, 0.5), 0.6); ciz(buyuk, alfaRenk(R.paperGridMajor, 0.7), 1);
  ctx.beginPath(); ctx.moveTo(axisX, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(axisX, alt); ctx.lineTo(axisX, ust - 6);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(axisX, ust - 10); ctx.lineTo(axisX - 5, ust - 1); ctx.lineTo(axisX + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = R.ink; ctx.fill();
  yz(ctx, "Açık hava basıncı (kPa)", C.x + 12, C.y + 20, { kalin: true });
  for (let k = 0; k <= BASINC_MAKS; k += BASINC_ADIM) yz(ctx, sayiTR(k, 0), axisX - 12, L.py(k), { renk: R.ikincil, hiza: "right" });
  for (let km = 0; km <= 10; km += YUKSEKLIK_ADIM) yz(ctx, String(km), L.px(km), alt + 14, { renk: R.ikincil, hiza: "center" });
  yz(ctx, "Yükseklik (km)", sag + 8, alt + 44, { kalin: true, hiza: "right" });

  const intro = yumusat(d.intro);
  if (!(intro > 0.003)) return;
  ctx.beginPath(); ctx.moveTo(L.px(0), L.py(PROFIL[0][1]));
  for (const [km, kPa] of PROFIL.slice(1)) if (km < d.altitude) ctx.lineTo(L.px(km), L.py(kPa));
  ctx.lineTo(L.px(d.altitude), L.py(d.pressure));
  ctx.strokeStyle = alfaRenk(R.ink, 0.85); ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();

  for (const [indeks, gor] of [[0, d.firstDrop], [9, d.lastDrop]]) {
    if (!(gor > 0.003)) continue;
    ctx.save(); ctx.globalAlpha = yumusat(gor);
    ctx.beginPath(); ctx.moveTo(L.px(indeks), L.py(PROFIL[indeks][1])); ctx.lineTo(L.px(indeks + 1), L.py(PROFIL[indeks + 1][1]));
    ctx.strokeStyle = R.warning; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.stroke();
    ctx.restore();
  }
  PROFIL.forEach(([km, kPa], i) => {
    const a = i === 0 ? intro : Math.min(Math.max((d.altitude - i) / 0.15, 0), 1);
    if (!(a > 0.003)) return;
    disk(ctx, L.px(km), L.py(kPa), 7.5 * a, "#FFFFFF"); disk(ctx, L.px(km), L.py(kPa), 5.5 * a, R.ink);
  });

  const imlec = yumusat(d.cursor);
  if (imlec > 0.003) {
    ctx.save(); ctx.globalAlpha = imlec;
    const tx = L.px(d.altitude), ty = L.py(d.pressure);
    disk(ctx, tx, ty, 9 + 3 * d.pulse, R.ink, 0.18); disk(ctx, tx, ty, 7, "#FFFFFF"); disk(ctx, tx, ty, 5, R.warning);
    const metin = sayiTR(d.altitude, 1) + " km · " + sayiTR(d.pressure, 1) + " kPa";
    okumaKutusu(ctx, metin, tx + 14, ty + 38, true, R.plateEdge, { x: C.x + 6, y: C.y + 4, w: C.w - 12, h: alt - 4 - (C.y + 4) });
    ctx.restore();
  }
  [[0, d.firstDrop], [9, d.lastDrop]].forEach(([km, gor], k) => {
    if (!(gor > 0.003)) return;
    ctx.save(); ctx.globalAlpha = yumusat(gor);
    okumaKutusu(ctx, `${km}–${km + 1} km: −${sayiTR(azalma(km), 1)} kPa`, sag, ust + 16 + k * 34, false, R.warning, null);
    ctx.restore();
  });
}

function alanlar(L) {
  const rx = L.map.w * HARITA.radiusX, ry = L.map.h * HARITA.radiusY, cy = L.map.y + L.map.h / 2;
  return [{ cx: L.map.x + L.map.w * HARITA.highCenter, cy, rx, ry }, { cx: L.map.x + L.map.w * HARITA.lowCenter, cy, rx, ry }];
}

function haritaCiz(ctx, L, d) {
  const M = L.map;
  kagitKart(ctx, M.x, M.y, M.w, M.h, 12);
  const adim = 40 * L.u;
  ctx.beginPath();
  for (let x = M.x + adim; x < M.x + M.w - 1; x += adim) { ctx.moveTo(x, M.y + 4); ctx.lineTo(x, M.y + M.h - 4); }
  for (let y = M.y + adim; y < M.y + M.h - 1; y += adim) { ctx.moveTo(M.x + 4, y); ctx.lineTo(M.x + M.w - 4, y); }
  ctx.strokeStyle = alfaRenk(R.paperGrid, 0.45); ctx.lineWidth = 0.8; ctx.lineCap = "butt"; ctx.stroke();

  const [yuksek, alcak] = alanlar(L);
  const gor = yumusat(d.blobs), degerler = yumusat(d.values), noktalar = yumusat(d.dots);
  if (gor > 0.003) {
    ctx.save(); ctx.globalAlpha = gor;
    for (const [b, renk, ad] of [[yuksek, R.accent, "yüksek basınç"], [alcak, R.warning, "alçak basınç"]]) {
      ctx.beginPath(); ctx.ellipse(b.cx, b.cy, b.rx, b.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = alfaRenk(renk, 0.16); ctx.fill();
      ctx.strokeStyle = renk; ctx.lineWidth = 3.5; ctx.setLineDash([9, 6]); ctx.stroke(); ctx.setLineDash([]);
      yz(ctx, ad, b.cx, M.y + 8 + SATIR / 2, { kalin: true, hiza: "center" });
    }
    ctx.restore();
  }
  if (noktalar > 0.003) {
    for (const [b, liste] of [[yuksek, YUKSEK_NOKTALAR], [alcak, ALCAK_NOKTALAR]]) {
      for (const n of liste) { const p = alanNoktasi(n, d.clock); disk(ctx, b.cx + p[0] * b.rx, b.cy + p[1] * b.ry, 4.5, R.air, 0.9 * noktalar); }
    }
  }
  if (degerler > 0.003 || gor > 0.003) {
    for (const [b, harf, renk, deger] of [[yuksek, "Y", R.accent, YUKSEK_BASINC], [alcak, "A", R.warning, ALCAK_BASINC]]) {
      ctx.save(); ctx.globalAlpha = gor;
      yz(ctx, harf, b.cx, b.cy - 14, { agirlik: 800, boyut: 32, renk, hiza: "center" });
      ctx.globalAlpha = degerler;
      yz(ctx, sayiTR(deger, 0) + " kPa", b.cx, b.cy + 20, { kalin: true, hiza: "center" });
      ctx.restore();
    }
  }
  const ruzgar = yumusat(d.arrows), basX = yuksek.cx + yuksek.rx + 8, sonX = alcak.cx - alcak.rx - 8;
  if (ruzgar > 0.003) {
    for (const serit of HARITA.arrowLanes) {
      const yy = M.y + M.h / 2 + serit * M.h;
      haleliOk(ctx, basX, yy, basX + (sonX - basX) * ruzgar, yy, R.accent);
    }
  }
  const akisG = yumusat(d.flow);
  if (akisG > 0.003) {
    const bas = yuksek.cx + yuksek.rx * HARITA.flowInset, son = alcak.cx - alcak.rx * HARITA.flowInset;
    for (const n of AKAN) {
      const f = akis(n, d.clock), cx = bas + (son - bas) * f.boyunca, cy = M.y + M.h / 2 + HARITA.flowLanes[n.serit] * M.h;
      disk(ctx, cx, cy, 6.5, "#FFFFFF", 0.95 * akisG * f.sonuk); disk(ctx, cx, cy, 5, R.accent, akisG * f.sonuk);
    }
  }
  const etiket = yumusat(d.windLabel);
  if (etiket > 0.003) {
    ctx.save(); ctx.globalAlpha = etiket;
    const ustSerit = M.y + M.h / 2 + HARITA.arrowLanes[0] * M.h;
    okumaKutusu(ctx, "rüzgâr", (basX + sonX) / 2 - 40, ustSerit - 26, true, R.accent, null);
    ctx.restore();
  }
}

function kesitCiz(ctx, L, d) {
  const gor = yumusat(d.section);
  if (!(gor > 0.003) || L.section.h <= 20) return;
  ctx.save(); ctx.globalAlpha = gor;
  const S = L.section, ortaX = L.map.x + L.map.w * 0.5;
  kagitKart(ctx, S.x, S.y, S.w, S.h, 12);
  ctx.save();
  yuvarlakDikdortgen(ctx, S.x, S.y, S.w, S.h, 12); ctx.clip();
  ctx.fillStyle = alfaRenk(R.accent, 0.10); ctx.fillRect(S.x, S.y, ortaX - S.x, S.h);
  ctx.fillStyle = alfaRenk(R.warning, 0.14); ctx.fillRect(ortaX, S.y, S.x + S.w - ortaX, S.h);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(ortaX, S.y + 6); ctx.lineTo(ortaX, S.y + S.h - 6);
  ctx.strokeStyle = alfaRenk(R.plateEdge, 0.7); ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
  yuvarlakDikdortgen(ctx, S.x, S.y, S.w, S.h, 12); ctx.strokeStyle = alfaRenk(R.plateEdge, 0.6); ctx.lineWidth = 1; ctx.stroke();

  const [yuksek, alcak] = alanlar(L);
  const etiketY = S.y + 8 + SATIR / 2, harfY = S.y + S.h - 20, bolgeUst = etiketY + SATIR / 2 + 8, bolgeAlt = harfY - 20;
  const bolgeH = Math.max(bolgeAlt - bolgeUst, 10), yariGen = 69 * L.u, sutunlar = [-46 * L.u, 0, 46 * L.u];

  ctx.save(); ctx.globalAlpha = gor * yumusat(d.sectionLabels);
  yz(ctx, "soğur, alçalır", yuksek.cx, etiketY, { kalin: true, hiza: "center" });
  yz(ctx, "ısınır, yükselir", alcak.cx, etiketY, { kalin: true, hiza: "center" });
  yz(ctx, "Y", yuksek.cx, harfY, { agirlik: 800, boyut: 32, renk: R.accent, hiza: "center" });
  yz(ctx, "A", alcak.cx, harfY, { agirlik: 800, boyut: 32, renk: R.warning, hiza: "center" });
  ctx.restore();

  const soguk = yumusat(d.coldArrows), sicak = yumusat(d.warmArrows), okBoyu = bolgeH - 8;
  for (const dx of sutunlar) {
    if (soguk > 0.003) { const x = yuksek.cx + dx, y = bolgeUst + 4; haleliOk(ctx, x, y, x, y + okBoyu * soguk, R.accent); }
    if (sicak > 0.003) { const x = alcak.cx + dx, y = bolgeAlt - 4; haleliOk(ctx, x, y, x, y - okBoyu * sicak, R.warning); }
  }
  if (soguk > 0.003) for (const n of SOGUK) { const a = kesitYolu(n, d.clock); disk(ctx, yuksek.cx + n.x * yariGen, bolgeUst + bolgeH * a.boyunca, 4.5, R.air, 0.9 * soguk * a.sonuk); }
  if (sicak > 0.003) for (const n of SICAK) { const a = kesitYolu(n, d.clock); disk(ctx, alcak.cx + n.x * yariGen, bolgeAlt - bolgeH * a.boyunca, 4.5, R.air, 0.9 * sicak * a.sonuk); }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const d = durum(kare, ortam), L = yerlesim(w, h, d.shrink);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labTop, R.labBottom); ctx.fillRect(0, 0, w, h);
  if (d.graphStage > 0.003) {
    ctx.save(); ctx.globalAlpha = d.graphStage;
    panelCiz(ctx, L, d); kartCiz(ctx, L, d);
    ctx.restore();
  }
  if (d.mapStage > 0.003) {
    ctx.save(); ctx.globalAlpha = d.mapStage;
    haritaCiz(ctx, L, d); kesitCiz(ctx, L, d);
    ctx.restore();
  }
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.noteCenter, { renk: R.ikincil });
  ctx.restore();
}

export const model = { durum, basinc, azalma, PARCACIKLAR };
