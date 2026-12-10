// `airPressureColumns` sahnesi (9. sınıf Akışkanlar, "Açık Hava Basıncı"): cıva ve su barometresi, hesap, yoğunluk–yükseklik grafiği, birimler.
// Swift: FizikKit/.../Animations/AirPressureColumns.swift (model) + FizikDers/.../Views/Animations/AirPressureColumnsView.swift (çizim).
import { RENK, yumusat, dikeyGrad, yuvarlakDikdortgen, ok, alfaRenk, sayiTR } from "../anim/cizim.js";

// ---------- Model ----------
const YERCEKIMI = 9.8, CIVA_YOGUNLUK = 13600, SU_YOGUNLUK = 1000, YAG_YOGUNLUK = 800, ATMOSFER = 101300, CIVA_YUKSEKLIGI = 0.76;
const sutunYuksekligi = (yogunluk, basinc = ATMOSFER) => basinc / (yogunluk * YERCEKIMI);
const SU_YUKSEKLIGI = sutunYuksekligi(SU_YOGUNLUK), YAG_YUKSEKLIGI = sutunYuksekligi(YAG_YOGUNLUK);
const YOGUNLUK_MAX = 15000, YOGUNLUK_ADIM = 5000, YUKSEKLIK_MAX = 14, YUKSEKLIK_ADIM = 4;
const BIRIM_METINLERI = ["1 atm", "= 76 cmHg", "= 760 mmHg", "= 101 300 Pa"];
const G = {
  width: 585, height: 395, leftWidth: 270, surfaceY: 244, rimY: 230, bowlBottomY: 276, bowlHalfWidth: 40, mercuryX: 70, waterX: 210,
  tubeWidth: 20, mouthY: 262, mercuryPointsPerMeter: 140, waterTubeTopY: 18, waterTopY: 40, breakTopY: 112, breakBottomY: 128,
  arrowLength: 34, rulerX: 6, rulerWidth: 12,
};
const civaY = (yukseklik) => G.surfaceY - yukseklik * G.mercuryPointsPerMeter;
const suY = (yukseklik) => G.surfaceY - (G.surfaceY - G.waterTopY) * Math.min(Math.max(yukseklik / SU_YUKSEKLIGI, 0), 1);

const pencere = (p, bas, son) => son > bas ? Math.min(Math.max((p - bas) / (son - bas), 0), 1) : (p >= son ? 1 : 0);

function gercekZaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** AirPressureColumns.state(frame, ambient:) */
function durum(kare, ortam) {
  const time = gercekZaman(kare), saat = ortam ?? time;
  const m = kare.ilerleme("mercury"), w = kare.ilerleme("water"), g = kare.ilerleme("graph"), u = kare.ilerleme("units");
  const toWater = pencere(g, 0.18, 0.62), toOil = pencere(g, 0.72, 0.88);
  const curve = CIVA_YOGUNLUK - (CIVA_YOGUNLUK - SU_YOGUNLUK) * toWater - (SU_YOGUNLUK - YAG_YOGUNLUK) * toOil;
  return {
    time, intro: pencere(m, 0, 0.15), waterIntro: pencere(w, 0, 0.12),
    mercuryArrow: pencere(m, 0.12, 0.35), waterArrow: pencere(w, 0.1, 0.3),
    mercuryColumn: CIVA_YUKSEKLIGI * pencere(m, 0.3, 0.72), waterColumn: SU_YUKSEKLIGI * pencere(w, 0.25, 0.72),
    mercuryCalc: pencere(m, 0.6, 0.95), waterCalc: pencere(w, 0.65, 0.97), calcShown: 1 - pencere(g, 0, 0.1),
    graph: pencere(g, 0, 0.12), curveDensity: curve,
    mercuryDot: pencere(g, 0.08, 0.18), waterDot: pencere(g, 0.6, 0.66), oilDot: pencere(g, 0.86, 0.92),
    constantNote: pencere(g, 0.9, 1), cursor: pencere(g, 0.14, 0.2),
    units: [[0, 0.2], [0.25, 0.45], [0.5, 0.7], [0.75, 0.95]].map(([a, b]) => pencere(u, a, b)),
    wave: 2 * Math.PI * saat / 2.4, pulse: 0.5 + 0.5 * Math.sin(2 * Math.PI * saat / 1.6),
  };
}

// ---------- Çizim ----------
const R = {
  ink: "#2A313B", ikincil: "#5B6470", kagit: RENK.kagit, halo: "#FFFFFF", force: RENK.kuvvet, accent: RENK.vurgu, warning: RENK.uyari,
  mercuryLight: "#DCE5EF", mercuryDark: "#8EA1B8", mercuryText: "#4A5A70", surfaceLine: "#1F3A6E",
  waterTop: "#D3E8FB", waterBottom: "#A9D0F2", bowlEdge: "#2F3F52", tubeEdge: "#35506E", voidFill: "#F6F9FC", glassFill: "#E3EBF3",
  plateEdge: "#7F95AA", labTop: RENK.labUst, labBottom: RENK.labAlt, paperGrid: "#9CCBD6", paperGridMajor: "#6FB3C4",
};
const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
const SATIR = 24; // SwiftUI 20 pt kalın yazı satır yüksekliği

/** Yazı: kalın (bold) ya da orta (medium) 20 px. taban her zaman "middle" (Swift anchor .center/.leading/.trailing). */
function yz(ctx, metin, x, y, { kalin = false, renk = R.ink, hiza = "left" } = {}) {
  ctx.font = `${kalin ? "bold" : "500"} 20px ${FONT}`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(metin, x, y);
}
function gen(ctx, metin, kalin = false) { ctx.font = `${kalin ? "bold" : "500"} 20px ${FONT}`; return ctx.measureText(metin).width; }

function yerlesim(w, h) {
  const u = Math.max(Math.min(w / G.width, h / G.height), 0.1);
  const L = { w, h, u, p: (x, y) => [x * u, y * u], s: (v) => v * u };
  L.noteCenter = h - 4 - SATIR / 2;
  L.stripCenter = h - 4 - SATIR - 6 - SATIR / 2;
  const split = Math.round((G.leftWidth + 6) * u), cardBottom = L.stripCenter - SATIR / 2 - 2 - 6;
  L.card = { x: split, y: 6, w: w - 6 - split, h: cardBottom - 6 };
  L.axisX = L.card.x + 58; L.plotRight = L.card.x + L.card.w - 36; L.plotTop = L.card.y + 50; L.plotBottom = L.card.y + L.card.h - 58;
  L.plotWidth = L.plotRight - L.axisX; L.plotHeight = L.plotBottom - L.plotTop;
  L.px = (d) => L.axisX + L.plotWidth * (d / YOGUNLUK_MAX);
  L.py = (yy) => L.plotBottom - L.plotHeight * (yy / YUKSEKLIK_MAX);
  return L;
}

function yumusakGolge(ctx, cx, cy, genislik, yukseklik, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(yukseklik * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, genislik / 2, yukseklik / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

const ripple = (x, wave, faz) => 0.9 * Math.sin(x / 9 - wave + faz) + 0.5 * Math.sin(x / 4 + 1.7 * wave + faz);

function kapCiz(ctx, L, merkezX, ust, alt, wave, dalgaFazi) {
  const sol = merkezX - G.bowlHalfWidth, sag = merkezX + G.bowlHalfWidth, pah = 8;
  yumusakGolge(ctx, ...L.p(merkezX, G.bowlBottomY + 3), L.s(G.bowlHalfWidth * 2 + 18), 10, 0.22);
  const cerceve = (ic) => {
    ctx.beginPath(); ctx.moveTo(...L.p(sol + ic, G.rimY));
    ctx.lineTo(...L.p(sol + ic, G.bowlBottomY - pah)); ctx.lineTo(...L.p(sol + pah, G.bowlBottomY - ic));
    ctx.lineTo(...L.p(sag - pah, G.bowlBottomY - ic)); ctx.lineTo(...L.p(sag - ic, G.bowlBottomY - pah)); ctx.lineTo(...L.p(sag - ic, G.rimY));
  };
  cerceve(0); ctx.closePath(); ctx.fillStyle = alfaRenk(R.glassFill, 0.5); ctx.fill();
  const noktalar = [];
  let x = sol + 1.75;
  while (x < sag - 1.75) { noktalar.push(L.p(x, G.surfaceY + ripple(x, wave, dalgaFazi) / L.u)); x += 4; }
  noktalar.push(L.p(sag - 1.75, G.surfaceY + ripple(sag - 1.75, wave, dalgaFazi) / L.u));
  ctx.beginPath(); ctx.moveTo(...L.p(sol + 1.75, G.bowlBottomY - pah));
  ctx.lineTo(...L.p(sol + pah, G.bowlBottomY - 1.75)); ctx.lineTo(...L.p(sag - pah, G.bowlBottomY - 1.75)); ctx.lineTo(...L.p(sag - 1.75, G.bowlBottomY - pah));
  for (let i = noktalar.length - 1; i >= 0; i--) ctx.lineTo(...noktalar[i]);
  ctx.closePath();
  ctx.fillStyle = dikeyGrad(ctx, L.p(0, G.surfaceY)[1], L.p(0, G.bowlBottomY)[1], ust, alt); ctx.fill();
  ctx.beginPath(); noktalar.forEach((n, k) => k === 0 ? ctx.moveTo(...n) : ctx.lineTo(...n));
  ctx.strokeStyle = R.surfaceLine; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  cerceve(0); ctx.strokeStyle = R.bowlEdge; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
}

function adlariCiz(ctx, L, ad, yogunluk, merkezX, renk) {
  const ilk = L.p(merkezX, G.bowlBottomY + 6)[1] + SATIR / 2, metin = "d = " + yogunluk;
  const yari = gen(ctx, metin) / 2;
  const x = Math.min(Math.max(L.p(merkezX, 0)[0], yari + 4), L.p(G.leftWidth, 0)[0] - yari);
  yz(ctx, ad, x, ilk, { kalin: true, renk, hiza: "center" });
  yz(ctx, metin, x, ilk + SATIR, { renk: R.ink, hiza: "center" });
}

function plaka(ctx, metin, solX, y) {
  const g = gen(ctx, metin, true);
  yuvarlakDikdortgen(ctx, solX, y - SATIR / 2 - 1, g + 8, SATIR + 2, 5);
  ctx.fillStyle = alfaRenk(R.kagit, 0.9); ctx.fill();
  yz(ctx, metin, solX + 4, y, { kalin: true });
}

function cetvelCiz(ctx, L) {
  const ustY = civaY(1);
  const sx = L.p(G.rulerX, 0)[0], sy = L.p(0, ustY)[1], sw = L.s(G.rulerWidth), sh = L.s(G.surfaceY - ustY);
  ctx.fillStyle = alfaRenk(R.kagit, 0.95); ctx.fillRect(sx, sy, sw, sh);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh);
  const sag = L.p(G.rulerX + G.rulerWidth, 0)[0];
  for (let cm = 0; cm <= 100; cm += 10) {
    const y = L.p(0, civaY(cm / 100))[1], buyuk = cm % 20 === 0;
    ctx.beginPath(); ctx.moveTo(sag, y); ctx.lineTo(sag - L.s(buyuk ? 10 : 6), y);
    ctx.strokeStyle = R.ink; ctx.lineWidth = buyuk ? 2.5 : 1.5; ctx.lineCap = "butt"; ctx.stroke();
  }
  for (const cm of [40, 60]) plaka(ctx, String(cm), sag + 3, L.p(0, civaY(cm / 100))[1]);
}

function camYolu(ctx, hw, uzunluk) {
  const k = 0.5523;
  ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(-hw, -uzunluk + hw);
  ctx.bezierCurveTo(-hw, -uzunluk + hw - k * hw, -k * hw, -uzunluk, 0, -uzunluk);
  ctx.bezierCurveTo(k * hw, -uzunluk, hw, -uzunluk + hw - k * hw, hw, -uzunluk + hw);
  ctx.lineTo(hw, 0);
}

function boruCiz(ctx, L, merkezX, ustY, seviyeY, ust, alt, yuzeyGoster) {
  ctx.save();
  const kaynak = L.p(merkezX, G.mouthY);
  ctx.translate(kaynak[0], kaynak[1]);
  const hw = L.s(G.tubeWidth) / 2, uzunluk = L.s(G.mouthY - ustY);
  camYolu(ctx, hw - 1.5, uzunluk - 1.5); ctx.closePath();
  ctx.fillStyle = R.voidFill; ctx.fill();
  ctx.save(); ctx.clip();
  const sy = L.s(G.mouthY - seviyeY);
  ctx.fillStyle = dikeyGrad(ctx, -sy, 0, ust, alt); ctx.fillRect(-hw, -sy, 2 * hw, sy);
  if (yuzeyGoster) {
    ctx.beginPath(); ctx.moveTo(-hw, -sy); ctx.lineTo(hw, -sy);
    ctx.strokeStyle = R.surfaceLine; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
  }
  ctx.restore();
  camYolu(ctx, hw, uzunluk);
  ctx.strokeStyle = R.tubeEdge; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();
}

function civaBorusuCiz(ctx, L, d) {
  const seviye = civaY(d.mercuryColumn);
  boruCiz(ctx, L, G.mercuryX, civaY(1), seviye, R.mercuryLight, R.mercuryDark, d.mercuryColumn > 0.002);
  if (d.mercuryColumn > 0.002) {
    ctx.beginPath(); ctx.moveTo(...L.p(G.mercuryX - G.tubeWidth / 2 - 2, seviye)); ctx.lineTo(...L.p(G.rulerX + G.rulerWidth, seviye));
    ctx.strokeStyle = alfaRenk(R.surfaceLine, 0.8); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
  }
}

function suBorusuCiz(ctx, L, d) {
  const seviye = suY(d.waterColumn), cx = L.p(G.waterX, 0)[0];
  ctx.save();
  // Kırık çizgi bandı dışında çiz (ters kırpma)
  ctx.beginPath(); ctx.rect(-10, -10, L.w + 20, L.h + 20);
  ctx.rect(cx - L.s(G.tubeWidth) / 2 - 8, L.p(0, G.breakTopY)[1], L.s(G.tubeWidth) + 16, L.s(G.breakBottomY - G.breakTopY));
  ctx.clip("evenodd");
  boruCiz(ctx, L, G.waterX, G.waterTubeTopY, seviye, R.waterTop, R.waterBottom, d.waterColumn > 0.002);
  ctx.restore();
  const hw = G.tubeWidth / 2 + 4;
  for (const y of [G.breakTopY, G.breakBottomY]) {
    ctx.beginPath(); ctx.moveTo(...L.p(G.waterX - hw, y));
    for (let k = 1; k <= 4; k++) ctx.lineTo(...L.p(G.waterX - hw + 2 * hw * k / 4, y + (k % 2 === 1 ? -3.5 : 3.5)));
    ctx.strokeStyle = R.tubeEdge; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
}

function oklariCiz(ctx, L, d) {
  const oklar = (merkezX, buyume) => {
    if (!(buyume > 0.003)) return;
    const g = yumusat(buyume);
    for (const dx of [-26, 26]) {
      const x = merkezX + dx, uc = L.p(x, G.surfaceY - 6), kuyruk = L.p(x, G.surfaceY - 6 - G.arrowLength);
      ok(ctx, kuyruk[0], kuyruk[1], kuyruk[0] + (uc[0] - kuyruk[0]) * g, kuyruk[1] + (uc[1] - kuyruk[1]) * g, { renk: R.force, kalinlik: 5 });
    }
  };
  oklar(G.mercuryX, d.mercuryArrow * d.intro);
  oklar(G.waterX, d.waterArrow * d.waterIntro);
}

function okumaKutusu(ctx, metin, kenarX, y, solaHizali) {
  const g = gen(ctx, metin, true) + 16, h = SATIR + 6, x = solaHizali ? kenarX : kenarX - g;
  yuvarlakDikdortgen(ctx, x, y - h / 2, g, h, 8);
  ctx.fillStyle = alfaRenk(R.kagit, 0.94); ctx.fill();
  ctx.strokeStyle = alfaRenk(R.plateEdge, 0.7); ctx.lineWidth = 1; ctx.stroke();
  yz(ctx, metin, x + g / 2, y, { kalin: true, hiza: "center" });
}

function okumalariCiz(ctx, L, d) {
  if (d.mercuryColumn > 0.002) {
    const p = L.p(G.mercuryX + G.tubeWidth / 2 + 6, 168);
    okumaKutusu(ctx, sayiTR(Math.round(d.mercuryColumn * 100), 0) + " cm", p[0], p[1], true);
  }
  if (d.waterColumn > 0.002) {
    const p = L.p(G.waterX - G.tubeWidth / 2 - 6, 76);
    okumaKutusu(ctx, sayiTR(d.waterColumn, 1) + " m", p[0], p[1], false);
  }
}

function blok(ctx, x, y, baslik, baslikRenk, satirlar, sonRenk, oran) {
  yz(ctx, baslik, x, y, { renk: baslikRenk });
  const toplam = satirlar.reduce((a, s) => a + [...s].length, 0);
  let kalan = Math.round(oran * toplam);
  satirlar.forEach((s, k) => {
    const harf = [...s], goster = Math.min(Math.max(kalan, 0), harf.length);
    kalan -= harf.length;
    if (goster <= 0) return;
    yz(ctx, harf.slice(0, goster).join(""), x, y + SATIR * (k + 1), { kalin: true, renk: k === satirlar.length - 1 ? sonRenk : R.ink });
  });
}

function hesapCiz(ctx, L, d) {
  const x = L.card.x + 14;
  let y = L.card.y + 8 + SATIR / 2;
  yz(ctx, "P₀ = h·d·g", x, y, { kalin: true });
  y += SATIR;
  yz(ctx, "h: m, d: kg/m³, g: N/kg", x, y, { renk: R.ikincil });
  y += SATIR * 1.5;
  blok(ctx, x, y, "Cıva sütunu", R.mercuryText, ["0,76 · 13 600 · 9,8", "≈ 101 300 Pa"], R.force, d.mercuryCalc);
  if (d.waterIntro > 0.003) {
    ctx.save(); ctx.globalAlpha = yumusat(d.waterIntro);
    blok(ctx, x, y + SATIR * 3.4, "Su sütunu", R.accent, ["101 300 ÷ (1000·9,8)", "≈ 10,3 m"], R.accent, d.waterCalc);
    ctx.restore();
  }
}

function disk(ctx, x, y, r, renk, alfa = 1) {
  ctx.fillStyle = alfa < 1 ? alfaRenk(renk, alfa) : renk; ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2); ctx.fill();
}

function grafikCiz(ctx, L, d) {
  const { axisX, plotRight: sag, plotTop: ust, plotBottom: alt, card } = L;
  const yog = [], yuk = [], yarYog = [], yarYuk = [];
  for (let v = 0; v <= YOGUNLUK_MAX + 1e-9; v += YOGUNLUK_ADIM) yog.push(v);
  for (let v = 0; v <= YUKSEKLIK_MAX; v += YUKSEKLIK_ADIM) yuk.push(v);
  for (let v = YOGUNLUK_ADIM / 2; v < YOGUNLUK_MAX; v += YOGUNLUK_ADIM) yarYog.push(v);
  for (let v = YUKSEKLIK_ADIM / 2; v < YUKSEKLIK_MAX; v += YUKSEKLIK_ADIM) yarYuk.push(v);
  const izgara = (yogL, yukL, renk, lw) => {
    ctx.beginPath();
    for (const v of yogL) { ctx.moveTo(L.px(v), ust); ctx.lineTo(L.px(v), alt); }
    for (const v of yukL) { ctx.moveTo(axisX, L.py(v)); ctx.lineTo(sag, L.py(v)); }
    ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.stroke();
  };
  izgara(yarYog, yarYuk, alfaRenk(R.paperGrid, 0.5), 0.6);
  izgara(yog, yuk, alfaRenk(R.paperGridMajor, 0.7), 1);
  // Eksenler
  ctx.beginPath(); ctx.moveTo(axisX, alt); ctx.lineTo(sag + 8, alt); ctx.moveTo(axisX, alt); ctx.lineTo(axisX, ust - 6);
  ctx.strokeStyle = R.ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sag + 12, alt); ctx.lineTo(sag + 3, alt - 5); ctx.lineTo(sag + 3, alt + 5); ctx.closePath();
  ctx.moveTo(axisX, ust - 10); ctx.lineTo(axisX - 5, ust - 1); ctx.lineTo(axisX + 5, ust - 1); ctx.closePath();
  ctx.fillStyle = R.ink; ctx.fill();
  yz(ctx, "Sütun yüksekliği (m)", card.x + 12, card.y + 20, { kalin: true });
  for (const v of yuk) yz(ctx, sayiTR(v, 0), axisX - 12, L.py(v), { renk: R.ikincil, hiza: "right" });
  for (const v of yog) yz(ctx, sayiTR(v / 1000, 0), L.px(v), alt + 14, { renk: R.ikincil, hiza: "center" });
  yz(ctx, "Yoğunluk (bin kg/m³)", sag + 8, alt + 44, { kalin: true, hiza: "right" });

  const not = yumusat(d.constantNote);
  if (not > 0.003) {
    ctx.save(); ctx.globalAlpha = not;
    const cx = axisX + L.plotWidth * 0.52, cy = alt - L.plotHeight * 0.5, g = gen(ctx, "h·d sabit", true);
    yuvarlakDikdortgen(ctx, cx - g / 2 - 8, cy - SATIR / 2 - 3, g + 16, SATIR + 6, 8);
    ctx.fillStyle = alfaRenk(R.kagit, 0.94); ctx.fill();
    ctx.strokeStyle = alfaRenk(R.plateEdge, 0.7); ctx.lineWidth = 1; ctx.stroke();
    yz(ctx, "h·d sabit", cx, cy, { kalin: true, hiza: "center" });
    ctx.restore();
  }
  // Eğri
  const bas = CIVA_YOGUNLUK, son = d.curveDensity;
  if (son < bas - 1e-6 && d.mercuryDot > 0) {
    ctx.beginPath();
    for (let k = 0; k <= 90; k++) {
      const dd = bas + (son - bas) * k / 90, x = L.px(dd), y = L.py(sutunYuksekligi(dd));
      k === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = alfaRenk(R.ink, 0.85); ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  const noktalar = [
    [CIVA_YOGUNLUK, d.mercuryDot, "cıva", R.mercuryText, true], [SU_YOGUNLUK, d.waterDot, "su", R.accent, false], [YAG_YOGUNLUK, d.oilDot, "yağ", R.warning, false],
  ];
  for (const [dens, gor, ad, renk, yukari] of noktalar) {
    const a = yumusat(gor);
    if (!(a > 0.003)) continue;
    const cx = L.px(dens), cy = L.py(sutunYuksekligi(dens));
    disk(ctx, cx, cy, 8.5 * a, "#FFFFFF"); disk(ctx, cx, cy, 6.5 * a, renk);
    ctx.save(); ctx.globalAlpha = a;
    if (yukari) yz(ctx, ad, cx, cy - 20, { kalin: true, renk, hiza: "center" });
    else yz(ctx, ad, cx + 16, cy, { kalin: true, renk });
    ctx.restore();
  }
  const imlec = yumusat(d.cursor);
  if (imlec > 0.003) {
    ctx.save(); ctx.globalAlpha = imlec;
    const x = L.px(son), y = L.py(sutunYuksekligi(son));
    disk(ctx, x, y, 9 + 3 * d.pulse, R.ink, 0.18); disk(ctx, x, y, 7, "#FFFFFF"); disk(ctx, x, y, 5, R.ink);
    ctx.restore();
  }
}

function kartCiz(ctx, L, d) {
  const c = L.card;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, c.x, c.y, c.w, c.h, 12); ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
  const hesap = yumusat(d.calcShown);
  if (hesap > 0.003) { ctx.save(); ctx.globalAlpha = hesap; hesapCiz(ctx, L, d); ctx.restore(); }
  const gr = yumusat(d.graph);
  if (gr > 0.003) { ctx.save(); ctx.globalAlpha = gr; grafikCiz(ctx, L, d); ctx.restore(); }
}

function birimleriCiz(ctx, L, d) {
  const ilk = yumusat(d.units[0]);
  if (!(ilk > 0.003)) return;
  const bosluk = 14, genislikler = BIRIM_METINLERI.map((t) => gen(ctx, t, true));
  const toplam = genislikler.reduce((a, b) => a + b, 0) + bosluk * (genislikler.length - 1);
  const plakaG = Math.min(toplam + 24, L.w - 8);
  ctx.save(); ctx.globalAlpha = ilk;
  yuvarlakDikdortgen(ctx, (L.w - plakaG) / 2, L.stripCenter - SATIR / 2 - 2, plakaG, SATIR + 4, 10);
  ctx.fillStyle = alfaRenk(R.kagit, 0.96); ctx.fill();
  ctx.strokeStyle = alfaRenk(R.plateEdge, 0.7); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
  let x = (L.w - toplam) / 2;
  BIRIM_METINLERI.forEach((t, k) => {
    const a = yumusat(d.units[k]);
    if (a > 0.003) {
      ctx.save(); ctx.globalAlpha = a;
      yz(ctx, t, x, L.stripCenter, { kalin: true, renk: k === BIRIM_METINLERI.length - 1 ? R.force : R.ink });
      ctx.restore();
    }
    x += genislikler[k] + bosluk;
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan) {
  const L = yerlesim(w, h), d = durum(kare, ortam);
  ctx.save();
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labTop, R.labBottom); ctx.fillRect(0, 0, w, h);
  const intro = yumusat(d.intro);
  if (intro > 0.003) {
    ctx.save(); ctx.globalAlpha = intro;
    cetvelCiz(ctx, L);
    kapCiz(ctx, L, G.mercuryX, R.mercuryLight, R.mercuryDark, d.wave, 0);
    adlariCiz(ctx, L, "cıva", "13 600", G.mercuryX, R.mercuryText);
    civaBorusuCiz(ctx, L, d);
    ctx.restore();
  }
  const suGiris = yumusat(d.waterIntro);
  if (suGiris > 0.003) {
    ctx.save(); ctx.globalAlpha = suGiris;
    kapCiz(ctx, L, G.waterX, R.waterTop, R.waterBottom, d.wave, 2.1);
    adlariCiz(ctx, L, "su", "1000", G.waterX, R.accent);
    suBorusuCiz(ctx, L, d);
    ctx.restore();
  }
  oklariCiz(ctx, L, d);
  okumalariCiz(ctx, L, d);
  if (intro > 0.003) { ctx.save(); ctx.globalAlpha = intro; kartCiz(ctx, L, d); ctx.restore(); }
  birimleriCiz(ctx, L, d);
  yz(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.noteCenter, { renk: R.ikincil });
  ctx.restore();
}

export const model = { durum, SU_YUKSEKLIGI, YAG_YUKSEKLIGI, sutunYuksekligi };
