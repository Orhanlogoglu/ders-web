// 10. sınıf Enerji sahnelerinin (windUpCarEnergy, bulbEnergyCompare, solarDayCycle, workAreaMotion, cranePowerRace,
// sledEnergyBars, skaterRampEnergy) ortak Swift karşılıkları: SceneStyle.Palette (açık), drawLabBackdrop, drawPaperCard,
// drawSoftShadow, drawGlow, drawShadedBall, PlotMapping, Text(anchor:), MotionVisuals.drawAutomobile / drawRunnerFigure.
import { sinirla, yumusat, yuvarlakDikdortgen, dikeyGrad, alfaRenk, ok } from "../anim/cizim.js";

export { sinirla, yumusat, alfaRenk };

/** SceneStyle.Palette(.light) + Theme.Palette (açık). */
export const R = {
  labUst: "#F5F6F7", labAlt: "#E7E9EC", mürekkep: "#2A313B", ikincil: "#5B6470", hale: "#FFFFFF",
  cartTop: "#4C545E", wheel: "#15181C", hub: "#8D959E", railBottom: "#A3ABB4", railEdge: "#7D858F",
  kagit: "#FBFAF4",
  hiz: "#0066E6",        // Theme.Palette.velocity (= accent)
  ivme: "#A65A00",       // Theme.Palette.acceleration (= warning)
  dogru: "#1B7A3A", yanlis: "#CC1F3A", hareketKuvvet: "#3A2BB0",
};

export const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
export const DAR = " ", EKSI = "−";
export const SATIR = 24; // SwiftUI 20 pt satır yüksekliği

/** Swift `.rounded()` (yarımlar sıfırdan uzağa). */
export const yuvarla = (v) => Math.sign(v) * Math.round(Math.abs(v));

/** Swift `TRFormat.number`: virgül, sondaki sıfırlar atılır, 4 haneye kadar gruplanmaz. */
export function sayi(deger, ondalik = 2) {
  if (!Number.isFinite(deger)) return "—";
  const olcek = 10 ** Math.max(0, Math.min(ondalik, 9));
  const olcekli = Math.round(Math.abs(deger) * olcek);
  const tam = Math.floor(olcekli / olcek), kes = olcekli % olcek;
  let s = String(tam);
  if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, DAR);
  if (ondalik > 0 && kes > 0) s += "," + String(kes).padStart(Math.min(ondalik, 9), "0").replace(/0+$/, "");
  if (deger < 0 && olcekli > 0) s = EKSI + s;
  return s;
}
/** Swift `TRFormat.quantity`. */
export const nicelik = (deger, birim, ondalik = 2) => sayi(deger, ondalik) + DAR + birim;

/** Swift `window`. */
export const pencere = (ilerleme, bas, son) => (son > bas ? sinirla((ilerleme - bas) / (son - bas)) : ilerleme >= son ? 1 : 0);

/**
 * Swift `context.draw(Text, at:, anchor:)`. `bag` = UnitPoint [yatay, dikey] (0 leading/top, 0,5 orta, 1 trailing/bottom).
 * kalin: .bold (700) ya da .medium (500). `*eğik*` parçaları (RichText) italik yazılır.
 */
export function yaz(ctx, metin, x, y, { renk = R.mürekkep, kalin = true, bag = [0, 0] } = {}) {
  const agirlik = kalin ? 700 : 500;
  const parcalar = String(metin).split(/(\*[^*]+\*)/).filter(Boolean)
    .map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { t: p.slice(1, -1), i: true } : { t: p, i: false }));
  const font = (i) => `${i ? "italic " : ""}${agirlik} 20px ${AILE}`;
  let toplam = 0;
  for (const p of parcalar) { ctx.font = font(p.i); p.g = ctx.measureText(p.t).width; toplam += p.g; }
  let cx = x - bag[0] * toplam;
  const cy = y - bag[1] * SATIR + SATIR / 2;
  ctx.save();
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = font(p.i); ctx.fillText(p.t, cx, cy); cx += p.g; }
  ctx.restore();
  return toplam;
}

/** Saydamlığı AYARLAYAN katman (Swift `var g = context; g.opacity = a`). */
export function katman(ctx, a, cizici) {
  ctx.save(); ctx.globalAlpha = a;
  try { cizici(); } finally { ctx.restore(); }
}

export function labZemini(ctx, w, h) {
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt);
  ctx.fillRect(0, 0, w, h);
}

/** drawPaperCard: gölgeli kâğıt dolgusu. */
export function kagitKarti(ctx, x, y, gen, yuk, yaricap = 12) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, yaricap);
  ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}

/** drawSoftShadow: bulanık elips. */
export function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik = 0.22) {
  ctx.save();
  ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** drawGlow: merkezde renk, kenarda saydam. */
export function parlama(ctx, cx, cy, yaricap, hex, opaklik = 0.5) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, yaricap);
  g.addColorStop(0, alfaRenk(hex, opaklik)); g.addColorStop(1, alfaRenk(hex, 0));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, yaricap, 0, Math.PI * 2); ctx.fill();
}

/** fillCircle. */
export function daire(ctx, cx, cy, r, renk) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
}

/** drawShadedBall (sol üstte ışık, kenarda koyulaşma). */
export function golgeliTop(ctx, cx, cy, r, hex, opaklik = 1) {
  ctx.save(); ctx.globalAlpha *= opaklik;
  const disk = () => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); };
  disk(); ctx.fillStyle = hex; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  disk(); ctx.fillStyle = g; ctx.fill();
  const lx = cx - r * 0.35, ly = cy - r * 0.4;
  g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  disk(); ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}

/** PlotMapping. */
export function harita(rect, xa, xb, ya, yb) {
  const [rx, ry, rw, rh] = rect;
  const sx = (x) => rx + rw * ((xb - xa) > 0 ? (x - xa) / (xb - xa) : 0);
  const sy = (y) => ry + rh - rh * ((yb - ya) > 0 ? (y - ya) / (yb - ya) : 0);
  return { sx, sy, p: (x, y) => [sx(x), sy(y)] };
}

/** Eksen oku: drawVector (halesiz), kalınlık 2. */
export function eksen(ctx, [x0, y0], [x1, y1], renk) {
  ok(ctx, x0, y0, x1, y1, { renk, kalinlik: 2, hale: false });
}
/** Haleli ok: drawVector(halo:). */
export function haleliOk(ctx, [x0, y0], [x1, y1], renk, kalinlik) {
  ok(ctx, x0, y0, x1, y1, { renk, kalinlik, hale: true });
}

/** Çoklu nokta yolu çizgisi. */
export function cizgi(ctx, noktalar, renk, kalinlik, { uc = "butt", birlesim = "miter", kesik = null } = {}) {
  ctx.save();
  ctx.beginPath(); noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = birlesim;
  if (kesik) ctx.setLineDash(kesik);
  ctx.stroke(); ctx.restore();
}

export function yolSekli(ctx, noktalar, kapali = false) {
  ctx.beginPath(); noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (kapali) ctx.closePath();
}

/** Yuvarlak dikdörtgen dolgu / çizgi. */
export function ydDolgu(ctx, x, y, w, h, r, renk) { yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = renk; ctx.fill(); }
export function ydCizgi(ctx, x, y, w, h, r, renk, kalinlik) { yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.stroke(); }

/** MotionVisuals.drawAutomobile (yan görünüm otomobil). */
export function otomobil(ctx, cx, yolUstY, { uzunluk = 78, yon = 1, govde, fren = false } = {}) {
  const s = uzunluk / 92.0;
  const tekerYar = 10.5 * s, govdeY = 24.0 * s, kabinY = 19.0 * s;
  const gx = cx - uzunluk * 0.5, gy = yolUstY - tekerYar * 0.72 - govdeY;
  const kabinTepe = gy - kabinY;
  yumusakGolge(ctx, cx, yolUstY + 1, uzunluk * 0.96, Math.max(4, 5 * s), 0.25);

  // Cam kabin
  ctx.beginPath();
  ctx.moveTo(cx - yon * uzunluk * 0.34, gy + 1); ctx.lineTo(cx - yon * uzunluk * 0.23, kabinTepe);
  ctx.lineTo(cx + yon * uzunluk * 0.06, kabinTepe); ctx.lineTo(cx + yon * uzunluk * 0.21, gy + 1); ctx.closePath();
  const cg = ctx.createLinearGradient(0, kabinTepe, 0, gy);
  cg.addColorStop(0, "rgb(217,235,250)"); cg.addColorStop(1, "rgb(173,204,230)");
  ctx.fillStyle = cg; ctx.fill();
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = Math.max(1.6, 2.2 * s); ctx.lineJoin = "round"; ctx.stroke();

  // Orta direk
  ctx.beginPath(); ctx.moveTo(cx - yon * uzunluk * 0.08, kabinTepe + 1); ctx.lineTo(cx - yon * uzunluk * 0.08, gy);
  ctx.strokeStyle = alfaRenk(R.mürekkep, 0.65); ctx.lineWidth = Math.max(1.2, 1.6 * s); ctx.lineCap = "butt"; ctx.stroke();

  // Gövde
  yuvarlakDikdortgen(ctx, gx, gy, uzunluk, govdeY, 9 * s);
  ctx.fillStyle = govde; ctx.fill();
  const gg = ctx.createLinearGradient(0, gy, 0, gy + govdeY);
  gg.addColorStop(0, "rgba(255,255,255,0.22)"); gg.addColorStop(0.5, "rgba(0,0,0,0)"); gg.addColorStop(1, "rgba(0,0,0,0.16)");
  yuvarlakDikdortgen(ctx, gx, gy, uzunluk, govdeY, 9 * s); ctx.fillStyle = gg; ctx.fill();
  yuvarlakDikdortgen(ctx, gx, gy, uzunluk, govdeY, 9 * s);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = Math.max(1.6, 2.2 * s); ctx.stroke();

  // Ön far
  const farR = Math.max(2.6, 4.2 * s);
  daire(ctx, cx + yon * (uzunluk * 0.5 - 6.5 * s), gy + 8.5 * s, farR, "rgb(255,247,209)");
  // Arka stop
  const sx = cx - yon * (uzunluk * 0.5 - 4.5 * s), sy = gy + 8.5 * s, stopR = Math.max(2.2, 3.4 * s);
  if (fren) parlama(ctx, sx, sy, 13 * s, "#F22420", 0.75);
  daire(ctx, sx, sy, stopR, fren ? "rgb(255,41,36)" : "rgb(184,41,41)");

  // Tekerlekler
  const gobek = Math.max(2.8, 4.2 * s);
  for (const o of [-0.29, 0.29]) {
    const tx = cx + o * uzunluk, ty = yolUstY - tekerYar;
    daire(ctx, tx, ty, tekerYar, R.wheel);
    daire(ctx, tx, ty, gobek, "rgb(219,227,235)");
  }
}

/** MotionVisuals.drawRunnerFigure (2B koşucu; kayakçıda da kullanılır). */
export function kosucu(ctx, ayakX, zeminY, { boy = 40, yon = 1, adim = 0, forma } = {}) {
  const s = boy / 44.0, d = yon >= 0 ? 1 : -1;
  const sal = Math.sin(adim), zipla = Math.abs(Math.cos(adim)) * 1.8 * s;
  yumusakGolge(ctx, ayakX, zeminY + 1, 20 * s, 4 * s, 0.22);

  const kalca = [ayakX - d * 1.5 * s, zeminY - 17 * s - zipla];
  const omuz = [kalca[0] + d * 4.5 * s, kalca[1] - 13 * s];
  const bas = [omuz[0] + d * 2.0 * s, omuz[1] - 6.5 * s];
  const ten = "rgb(230,184,148)";
  const sort = alfaRenk(R.mürekkep, 0.88), arka = alfaRenk(R.mürekkep, 0.45);

  const hat = (pts, renk, lw) => {
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = renk; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  };
  // Arka bacak
  const arkaDiz = [kalca[0] - d * sal * 6.5 * s, kalca[1] + 8.5 * s];
  const arkaAyak = [arkaDiz[0] - d * (2.5 + sal * 4.5) * s, zeminY - Math.max(0, sal * 3.5) * s];
  hat([kalca, arkaDiz, arkaAyak], arka, 3.4 * s);
  // Arka kol
  const arkaDirsek = [omuz[0] + d * sal * 5.0 * s, omuz[1] + 5.5 * s];
  const arkaEl = [arkaDirsek[0] + d * (4.0 + sal * 2.5) * s, arkaDirsek[1] - 2.0 * s];
  hat([omuz, arkaDirsek, arkaEl], alfaRenk(forma, 0.55), 2.8 * s);
  // Ön bacak
  const onDiz = [kalca[0] + d * sal * 7.5 * s, kalca[1] + 8.0 * s];
  const onAyak = [onDiz[0] + d * (sal * 4.5 - 2.0) * s, zeminY - Math.max(0, -sal * 3.5) * s];
  hat([kalca, onDiz, onAyak], sort, 3.6 * s);
  // Gövde
  hat([kalca, omuz], forma, 6.4 * s);
  // Ön kol
  const onDirsek = [omuz[0] - d * sal * 5.5 * s, omuz[1] + 5.5 * s];
  const onEl = [onDirsek[0] + d * (5.0 - sal * 2.5) * s, onDirsek[1] - 2.2 * s];
  hat([omuz, onDirsek, onEl], forma, 3.0 * s);
  // Baş + saç
  const hr = 4.6 * s;
  ctx.beginPath(); ctx.arc(bas[0], bas[1], hr, 0, Math.PI * 2); ctx.fillStyle = ten; ctx.fill();
  ctx.strokeStyle = alfaRenk(R.mürekkep, 0.65); ctx.lineWidth = 1.0 * s; ctx.stroke();
  ctx.beginPath(); ctx.arc(bas[0], bas[1], hr, 200 * Math.PI / 180, 350 * Math.PI / 180);
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.2 * s; ctx.lineCap = "round"; ctx.stroke();
}
