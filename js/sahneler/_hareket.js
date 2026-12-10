// 10. sınıf "Kuvvet ve Hareket" animasyon sahnelerinin ortak çizim araçları (gasBrakeMotion, accelGraphs, slowStopReverse,
// sameVTDifferentStart, ovalTrackDisplacement, constantVelocityGraphs, abRoundTrip, catchAndMeet, trainPassing, threeRunnersRace).
// Swift karşılıkları: FizikDers/.../Views/Animations/MotionVisuals.swift (otomobil, asfalt yol, koşucu), SceneStyle.swift
// (laboratuvar zemini, kâğıt kartı, yumuşak gölge, ışıltı, gölgeli top, haleli ok), SimulationControls.swift `PlotMapping`,
// AnimationSlides.swift `SceneSpace`. Yalnızca açık tema.
import { RENK, yumusat, yuvarlakDikdortgen, alfaRenk, ok as okCiz, sayiTR } from "../anim/cizim.js";

/** SceneStyle.Palette (açık) + Theme.Palette anlamsal renkleri. */
export const C = {
  mürekkep: "#2A313B", ikincil: "#5B6470", hale: "#FFFFFF", labUst: "#F5F6F7", labAlt: "#E7E9EC",
  railEdge: "#7D858F", railBottom: "#A3ABB4", railTop: "#D3D8DD", kagit: "#FBFAF4", kagitIzgara: "#9CCBD6",
  tekerlek: "#15181C", kenar: "#15181C", cartTop: "#4C545E", cartBottom: "#262B31", cartCap: "#B23A30",
  hiz: RENK.vurgu,         // Theme.Palette.velocity (= accent) 0066E6
  ivme: RENK.uyari,        // Theme.Palette.acceleration (= warning) A65A00
  konum: RENK.hareketKuvvet, // Theme.Palette.hareketKuvvet 3A2BB0
  kuvvet: RENK.kuvvet,     // Theme.Palette.force CC1F3A
  dogru: RENK.dogru,       // Theme.Palette.correct 1B7A3A
};

export const DAR = " ";   // TRFormat.narrowSpace
export const EKSI = "−";  // TRFormat.minus
export const SATIR = 24;       // SwiftUI 20 pt satır yüksekliği (Text.measure)

const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export { yumusat };

/** Swift `TRFormat.number`: virgül, sondaki sıfırlar atılır, 4 haneli sayılar gruplanmaz. */
export function sayi(deger, ondalik = 2) {
  if (!Number.isFinite(deger)) return "—";
  const olcek = 10 ** Math.max(0, Math.min(ondalik, 9));
  const olcekli = Math.round(Math.abs(deger) * olcek);
  const tam = Math.floor(olcekli / olcek), kes = olcekli % olcek;
  let s = String(tam);
  if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, DAR);
  if (ondalik > 0 && kes > 0) s += "," + String(kes).padStart(Math.max(0, Math.min(ondalik, 9)), "0").replace(/0+$/, "");
  if (deger < 0 && olcekli > 0) s = EKSI + s;
  return s;
}
/** Swift `TRFormat.quantity`. */
export const nicelik = (deger, birim, ondalik = 2) => sayi(deger, ondalik) + DAR + birim;
export { sayiTR, alfaRenk };

/** Saydamlığı ÇARPAN katman (Swift `layer.opacity *= a`): içindeki bütün çizimler a ile soluklaşır. */
export function katman(ctx, a, cizici) {
  ctx.save(); ctx.globalAlpha *= a;
  try { cizici(); } finally { ctx.restore(); }
}

/**
 * Swift `context.draw(Text, at:, anchor:)`. `anchor`: topLeading, topTrailing, top, bottom, bottomLeading, bottomTrailing,
 * leading, trailing, center. `agirlik`: 500 (medium) ya da 700 (bold). `*v*` parçaları italik (RichText.attributed).
 */
export function metin(ctx, s, x, y, anchor, renk, agirlik = 500) {
  const parcalar = String(s).split(/(\*[^*]+\*)/).filter(Boolean)
    .map((p) => (p.length > 2 && p.startsWith("*") && p.endsWith("*") ? { t: p.slice(1, -1), i: true } : { t: p, i: false }));
  const font = (i) => `${i ? "italic " : ""}${agirlik} 20px ${AILE}`;
  let toplam = 0;
  ctx.save();
  for (const p of parcalar) { ctx.font = font(p.i); p.g = ctx.measureText(p.t).width; toplam += p.g; }
  const yatay = /Leading$|^leading$/.test(anchor) ? "sol" : /Trailing$|^trailing$/.test(anchor) ? "sag" : "orta";
  const dikey = /^top/.test(anchor) ? "ust" : /^bottom/.test(anchor) ? "alt" : "orta";
  let cx = yatay === "sol" ? x : yatay === "sag" ? x - toplam : x - toplam / 2;
  const cy = dikey === "ust" ? y + SATIR / 2 : dikey === "alt" ? y - SATIR / 2 : y;
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = font(p.i); ctx.fillText(p.t, cx, cy); cx += p.g; }
  ctx.restore();
  return toplam;
}
export const kalin = 700, orta = 500;

// ---------- Geometri araçları ----------
/** CGRect: {x, y, w, h, minX, maxX, minY, maxY, midX, midY}. */
export function dik(x, y, w, h) { return { x, y, w, h, minX: x, maxX: x + w, minY: y, maxY: y + h, midX: x + w / 2, midY: y + h / 2 }; }

/** PlotMapping: dünya koordinatından ekrana. */
export function harita(rect, xAralik, yAralik) {
  const sx = xAralik[1] - xAralik[0], sy = yAralik[1] - yAralik[0];
  const ekranX = (x) => rect.minX + rect.w * (sx > 0 ? (x - xAralik[0]) / sx : 0);
  const ekranY = (y) => rect.maxY - rect.h * (sy > 0 ? (y - yAralik[0]) / sy : 0);
  return { rect, ekranX, ekranY, nokta: (x, y) => [ekranX(x), ekranY(y)] };
}

/** SceneSpace: sabit ölçekli (metre başına nokta) dünya eşlemesi, ortalanır. */
export function sahneUzayi(w, h, xAralik, yAralik, dolgu = 24) {
  const gen = Math.max(w - 2 * dolgu, 1), yuk = Math.max(h - 2 * dolgu, 1);
  const sx = gen / Math.max(xAralik[1] - xAralik[0], 1e-9), sy = yuk / Math.max(yAralik[1] - yAralik[0], 1e-9);
  const olcek = Math.min(sx, sy);
  const kullanilanGen = (xAralik[1] - xAralik[0]) * olcek, kullanilanYuk = (yAralik[1] - yAralik[0]) * olcek;
  const ox = (w - kullanilanGen) / 2, oy = (h + kullanilanYuk) / 2;
  return { olcek, nokta: (x, y) => [ox + (x - xAralik[0]) * olcek, oy - (y - yAralik[0]) * olcek], uzunluk: (m) => m * olcek };
}

// ---------- Temel çizim ----------
export function daire(ctx, cx, cy, r, renk) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
}
export function halka(ctx, cx, cy, r, renk, kalinlik) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.stroke();
}
function yolCiz(ctx, noktalar, kapali = false) {
  ctx.beginPath();
  noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (kapali) ctx.closePath();
}
/** Çizgi (Swift stroke): uç butt, birleşim miter varsayılan (SwiftUI StrokeStyle varsayılanı). */
export function cizgi(ctx, noktalar, renk, kalinlik, { uc = "butt", birlesim = "miter", kesik = null } = {}) {
  ctx.save();
  yolCiz(ctx, noktalar);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = birlesim;
  if (kesik) ctx.setLineDash(kesik);
  ctx.stroke(); ctx.restore();
}
/** Kapalı çokgen dolgusu. */
export function dolgu(ctx, noktalar, renk) { ctx.save(); yolCiz(ctx, noktalar, true); ctx.fillStyle = renk; ctx.fill(); ctx.restore(); }
export function cokgenCizgi(ctx, noktalar, renk, kalinlik, birlesim = "miter") {
  ctx.save(); yolCiz(ctx, noktalar, true); ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineJoin = birlesim; ctx.stroke(); ctx.restore();
}
export function dikdortgenDolgu(ctx, r, renk, yaricap = 0) {
  ctx.save();
  if (yaricap > 0) yuvarlakDikdortgen(ctx, r.x, r.y, r.w, r.h, yaricap); else { ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); }
  ctx.fillStyle = renk; ctx.fill(); ctx.restore();
}
export function elipsDolgu(ctx, r, renk) { ctx.save(); ctx.beginPath(); ctx.ellipse(r.x + r.w / 2, r.y + r.h / 2, r.w / 2, r.h / 2, 0, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill(); ctx.restore(); }

/** Haleli vektör oku (Swift `drawVector(from:to:color:halo:lineWidth:)`). */
export function vektor(ctx, [x0, y0], [x1, y1], renk, kalinlik) { okCiz(ctx, x0, y0, x1, y1, { renk, kalinlik, hale: true }); }
/** Halesiz vektör oku (kâğıt grafik eksenleri). */
export function eksenOku(ctx, [x0, y0], [x1, y1], renk, kalinlik) { okCiz(ctx, x0, y0, x1, y1, { renk, kalinlik, hale: false }); }

/** Laboratuvar duvarı (drawLabBackdrop). */
export function labZemini(ctx, w, h) {
  const g = ctx.createLinearGradient(w / 2, 0, w / 2, h);
  g.addColorStop(0, C.labUst); g.addColorStop(1, C.labAlt);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}

/** Kâğıt kartı (drawPaperCard): gölgeli, köşe yarıçapı 12. */
export function kagitKarti(ctx, r, yaricap = 12) {
  const olcek = ctx.getTransform().a || 1;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 5 * olcek; ctx.shadowOffsetY = 3 * olcek;
  yuvarlakDikdortgen(ctx, r.x, r.y, r.w, r.h, yaricap);
  ctx.fillStyle = C.kagit; ctx.fill();
  ctx.restore();
}

/** Kareli kâğıt kartı (ConstantVelocityGraphs.drawPaperGrid): kart + 18 pt ızgara. */
export function kareliKagit(ctx, r) {
  kagitKarti(ctx, r, 12);
  ctx.save(); ctx.beginPath();
  const adim = 18;
  for (let x = r.minX + adim; x < r.maxX - 4; x += adim) { ctx.moveTo(x, r.minY + 4); ctx.lineTo(x, r.maxY - 4); }
  for (let y = r.minY + adim; y < r.maxY - 4; y += adim) { ctx.moveTo(r.minX + 4, y); ctx.lineTo(r.maxX - 4, y); }
  ctx.strokeStyle = alfaRenk(C.kagitIzgara, 0.30); ctx.lineWidth = 0.7; ctx.stroke();
  ctx.restore();
}

/** Yumuşak gölge (drawSoftShadow): bulanık elips. */
export function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik = 0.22) {
  ctx.save();
  const olcek = ctx.getTransform().a || 1;
  if ("filter" in ctx) ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5) * olcek}px)`;
  else opaklik *= 0.6; // süzgeç yoksa (eski Safari): bulanıksız ama soluk
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** Işık halesi (drawGlow): ortada renk, kenarda saydam. */
export function isilti(ctx, cx, cy, r, [kr, kg, kb], opaklik = 0.5) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${kr},${kg},${kb},${opaklik})`); g.addColorStop(1, `rgba(${kr},${kg},${kb},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
}

/** Gölgeli top (drawShadedBall): taban renk, kenarda koyulaşma, sol üstte ışık. */
export function golgeliTop(ctx, cx, cy, r, renk) {
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = renk; ctx.fill();
  const koyu = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  koyu.addColorStop(0, "rgba(0,0,0,0)"); koyu.addColorStop(0.55, "rgba(0,0,0,0)"); koyu.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = koyu; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  const isik = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  isik.addColorStop(0, "rgba(255,255,255,0.9)"); isik.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = isik; ctx.fill();
  ctx.restore();
}

// ---------- MotionVisuals ----------
/** Otomobilin yüksekliği (`length` ölçeğinde, yol üstünden kabin tepesine). */
export function otomobilTepesi(yolUstY, uzunluk) { return yolUstY - 52 * (uzunluk / 92); }

/** Asfalt yol + isteğe bağlı hafif manzara (MotionVisuals.drawAsphaltRoad). */
export function asfaltYol(ctx, { soldan, sagdan, yolUstY, yolYuk = 14, buyukCentik = [], kucukCentik = [], manzara = false }) {
  const gen = Math.max(sagdan - soldan, 10);
  if (manzara) {
    dikdortgenDolgu(ctx, dik(soldan, yolUstY - 6, gen, 6), "rgba(184,214,179,0.65)"); // (0.72, 0.84, 0.70)
    const agacSayisi = Math.max(3, Math.min(7, Math.trunc(gen / 95)));
    for (let i = 0; i < agacSayisi; i++) {
      const tx = soldan + ((i + 0.5) / agacSayisi) * gen;
      const boy = i % 2 === 0 ? 26 : 20;
      cizgi(ctx, [[tx, yolUstY - 4], [tx, yolUstY - boy * 0.55]], "rgba(138,115,97,0.32)", 2.5); // (0.54, 0.45, 0.38)
      ctx.save(); ctx.beginPath();
      ctx.ellipse(tx, yolUstY - boy + (boy * 0.62) / 2, (boy * 0.68) / 2, (boy * 0.62) / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(143,189,148,0.36)"; ctx.fill(); ctx.restore(); // (0.56, 0.74, 0.58)
    }
  }
  // Asfalt gövde.
  const g = ctx.createLinearGradient(soldan, yolUstY, soldan, yolUstY + yolYuk);
  g.addColorStop(0, "rgb(84,94,107)"); g.addColorStop(1, "rgb(59,66,79)"); // (0.33,0.37,0.42) → (0.23,0.26,0.31)
  ctx.save(); yuvarlakDikdortgen(ctx, soldan, yolUstY, gen, yolYuk, 4); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  // Beyaz kesikli şerit.
  cizgi(ctx, [[soldan + 8, yolUstY + yolYuk * 0.5], [sagdan - 8, yolUstY + yolYuk * 0.5]], "rgba(255,255,255,0.75)", 1.8, { kesik: [10, 8] });
  // Üst kenar vurgusu.
  cizgi(ctx, [[soldan + 2, yolUstY], [sagdan - 2, yolUstY]], alfaRenk(C.railEdge, 0.65), 1);
  // Mesafe çentikleri.
  ctx.save(); ctx.beginPath();
  for (const x of kucukCentik) if (x >= soldan && x <= sagdan) { ctx.moveTo(x, yolUstY + yolYuk); ctx.lineTo(x, yolUstY + yolYuk + 4); }
  ctx.strokeStyle = alfaRenk(C.ikincil, 0.55); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath();
  for (const x of buyukCentik) if (x >= soldan && x <= sagdan) { ctx.moveTo(x, yolUstY + yolYuk); ctx.lineTo(x, yolUstY + yolYuk + 7); }
  ctx.strokeStyle = C.ikincil; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

/** Sade-gerçekçi otomobil (MotionVisuals.drawAutomobile). `bakis`: +1 sağa, −1 sola; `fren`: stop lambası yanar. */
export function otomobil(ctx, { merkezX, yolUstY, uzunluk = 78, bakis = 1, govde, fren = false }) {
  const s = uzunluk / 92;
  const tekerYari = 10.5 * s, govdeYuk = 24 * s, kabinYuk = 19 * s;
  const govdeY = yolUstY - tekerYari * 0.72 - govdeYuk, govdeX = merkezX - uzunluk * 0.5;
  const kabinUst = govdeY - kabinYuk;

  yumusakGolge(ctx, merkezX, yolUstY + 1, uzunluk * 0.96, Math.max(4, 5 * s), 0.25);

  // Cam kabin.
  const kabin = [
    [merkezX - bakis * uzunluk * 0.34, govdeY + 1], [merkezX - bakis * uzunluk * 0.23, kabinUst],
    [merkezX + bakis * uzunluk * 0.06, kabinUst], [merkezX + bakis * uzunluk * 0.21, govdeY + 1],
  ];
  ctx.save();
  const kg = ctx.createLinearGradient(merkezX, kabinUst, merkezX, govdeY);
  kg.addColorStop(0, "rgb(217,235,250)"); kg.addColorStop(1, "rgb(173,204,230)"); // (0.85,0.92,0.98) → (0.68,0.80,0.90)
  yolCiz(ctx, kabin, true); ctx.fillStyle = kg; ctx.fill();
  ctx.strokeStyle = C.mürekkep; ctx.lineWidth = Math.max(1.6, 2.2 * s); ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();

  // Orta direk.
  cizgi(ctx, [[merkezX - bakis * uzunluk * 0.08, kabinUst + 1], [merkezX - bakis * uzunluk * 0.08, govdeY]],
    alfaRenk(C.mürekkep, 0.65), Math.max(1.2, 1.6 * s));

  // Gövde.
  ctx.save();
  yuvarlakDikdortgen(ctx, govdeX, govdeY, uzunluk, govdeYuk, 9 * s);
  ctx.fillStyle = govde; ctx.fill();
  const gg = ctx.createLinearGradient(merkezX, govdeY, merkezX, govdeY + govdeYuk);
  gg.addColorStop(0, "rgba(255,255,255,0.22)"); gg.addColorStop(0.5, "rgba(255,255,255,0)");
  gg.addColorStop(0.5, "rgba(0,0,0,0)"); gg.addColorStop(1, "rgba(0,0,0,0.16)");
  ctx.fillStyle = gg; ctx.fill();
  ctx.strokeStyle = C.mürekkep; ctx.lineWidth = Math.max(1.6, 2.2 * s); ctx.stroke();
  ctx.restore();

  // Ön far.
  const farR = Math.max(2.6, 4.2 * s);
  daire(ctx, merkezX + bakis * (uzunluk * 0.5 - 6.5 * s), govdeY + 8.5 * s, farR, "rgb(255,247,209)");

  // Arka stop lambası.
  const sx = merkezX - bakis * (uzunluk * 0.5 - 4.5 * s), sy = govdeY + 8.5 * s, stopR = Math.max(2.2, 3.4 * s);
  if (fren) isilti(ctx, sx, sy, 13 * s, [242, 36, 31], 0.75);
  daire(ctx, sx, sy, stopR, fren ? "rgb(255,41,36)" : "rgb(184,41,41)");

  // Tekerlekler + jant göbeği.
  const gobekR = Math.max(2.8, 4.2 * s);
  for (const kayma of [-0.29, 0.29]) {
    const cx = merkezX + kayma * uzunluk, cy = yolUstY - tekerYari;
    daire(ctx, cx, cy, tekerYari, C.tekerlek);
    daire(ctx, cx, cy, gobekR, "rgb(219,227,235)");
  }
}

/** 2B koşucu (MotionVisuals.drawRunnerFigure). `adimFazi`: radyan; `forma`: forma rengi. */
export function kosucu(ctx, { ayakX, zeminY, boy = 40, bakis = 1, adimFazi = 0, forma }) {
  const s = boy / 44, d = bakis >= 0 ? 1 : -1;
  const salinim = Math.sin(adimFazi), siçrama = Math.abs(Math.cos(adimFazi)) * 1.8 * s;
  yumusakGolge(ctx, ayakX, zeminY + 1, 20 * s, 4 * s, 0.22);

  const kalca = [ayakX - d * 1.5 * s, zeminY - 17 * s - siçrama];
  const omuz = [kalca[0] + d * 4.5 * s, kalca[1] - 13 * s];
  const bas = [omuz[0] + d * 2.0 * s, omuz[1] - 6.5 * s];
  const ten = "rgb(230,184,148)"; // (0.90, 0.72, 0.58)
  const sort = alfaRenk(C.mürekkep, 0.88), arkaUzuv = alfaRenk(C.mürekkep, 0.45);
  const uzuv = (pts, renk, kal) => cizgi(ctx, pts, renk, kal, { uc: "round", birlesim: "round" });

  // Arka bacak.
  const arkaDiz = [kalca[0] - d * salinim * 6.5 * s, kalca[1] + 8.5 * s];
  const arkaAyak = [arkaDiz[0] - d * (2.5 + salinim * 4.5) * s, zeminY - Math.max(0, salinim * 3.5) * s];
  uzuv([kalca, arkaDiz, arkaAyak], arkaUzuv, 3.4 * s);
  // Arka kol.
  const arkaDirsek = [omuz[0] + d * salinim * 5.0 * s, omuz[1] + 5.5 * s];
  const arkaEl = [arkaDirsek[0] + d * (4.0 + salinim * 2.5) * s, arkaDirsek[1] - 2.0 * s];
  uzuv([omuz, arkaDirsek, arkaEl], alfaRenk(forma, 0.55), 2.8 * s);
  // Ön bacak.
  const onDiz = [kalca[0] + d * salinim * 7.5 * s, kalca[1] + 8.0 * s];
  const onAyak = [onDiz[0] + d * (salinim * 4.5 - 2.0) * s, zeminY - Math.max(0, -salinim * 3.5) * s];
  uzuv([kalca, onDiz, onAyak], sort, 3.6 * s);
  // Gövde.
  cizgi(ctx, [kalca, omuz], forma, 6.4 * s, { uc: "round" });
  // Ön kol.
  const onDirsek = [omuz[0] - d * salinim * 5.5 * s, omuz[1] + 5.5 * s];
  const onEl = [onDirsek[0] + d * (5.0 - salinim * 2.5) * s, onDirsek[1] - 2.2 * s];
  uzuv([omuz, onDirsek, onEl], forma, 3.0 * s);
  // Baş + saç şeridi.
  const bs = 4.6 * s;
  daire(ctx, bas[0], bas[1], bs, ten);
  halka(ctx, bas[0], bas[1], bs, alfaRenk(C.mürekkep, 0.65), 1.0 * s);
  ctx.save();
  ctx.beginPath(); ctx.arc(bas[0], bas[1], bs, (200 * Math.PI) / 180, (350 * Math.PI) / 180, false);
  ctx.strokeStyle = C.mürekkep; ctx.lineWidth = 2.2 * s; ctx.lineCap = "round"; ctx.stroke();
  ctx.restore();
}

/** Ortak sahne başlığı satırı: sol üstte kalın, sağ üstte ikincil renkte saat (çoğu sahnede y = 8). */
export function ustSatir(ctx, w, sol, solRenk, sag, padX, y = 8) {
  metin(ctx, sol, padX, y, "topLeading", solRenk, kalin);
  metin(ctx, sag, w - padX, y, "topTrailing", C.ikincil, orta);
}

/** Eksenleri çizer (x ekseni `xY` yüksekliğinde, y ekseni plot.minX'te): kalınlık 2 (varsayılan). */
export function eksenler(ctx, plot, xY = plot.maxY, kalinlik = 2) {
  eksenOku(ctx, [plot.minX, xY], [plot.maxX, xY], C.mürekkep, kalinlik);
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, kalinlik);
}
