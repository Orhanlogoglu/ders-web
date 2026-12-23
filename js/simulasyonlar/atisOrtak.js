// Atış simülasyonları için ortak hesap ve çizim parçaları (11. sınıf, İki Boyutta Sabit İvmeli Hareket). Yalnızca web.
// Kullanan: projectileSpecialLab, launchFromHeightLab, movingVehicleLaunchLab, inclineProjectileLab. g = 10 m/s², hava direnci yok.
// Görünüş: "teknik çizim" (blueprint) stili (anim/teknikCizim.js), tümüyle 2B. Hız TC.hiz, konum/ölçü TC.konum, ivme TC.ivme.
import { TC, zemin, kalem, ok, top, etiket, yaz, saydam, alfaRenk, sinirla } from "../anim/teknikCizim.js";
export { TC, zemin, kalem, ok, top, etiket, yaz, saydam, alfaRenk, sinirla, olcuDusey, olcuYatay, evre } from "../anim/teknikCizim.js";
export { sinir } from "./manyetikOrtak.js";

export const G = 10;
const NS = " ";

// ---- Sayılar ----
// Ders kitabındaki yuvarlak değerler: sin 37° = 0,6; cos 37° = 0,8; sin 53° = 0,8; cos 53° = 0,6. Öteki açılar tam hesaplanır.
const HAZIR = { 37: [0.6, 0.8], 53: [0.8, 0.6] };
export const sinD = (a) => (HAZIR[Math.abs(a)] ? Math.sign(a) * HAZIR[Math.abs(a)][0] : Math.sin((a * Math.PI) / 180));
export const cosD = (a) => (HAZIR[Math.abs(a)] ? HAZIR[Math.abs(a)][1] : Math.abs(a) === 90 ? 0 : Math.cos((a * Math.PI) / 180));
/** En çok `b` basamaklı Türkçe sayı ("2", "2,4", "−1,25"). */
export const sy = (v, b = 2) => String(+v.toFixed(b) || 0).replace(".", ",").replace("-", "−");
export const nb = (v, birim, b = 2) => `${sy(v, b)}${NS}${birim}`;

// ---- Atış (yerden h yükseklikten, yatayla aci derece) ----
export function atis(v, aci, h = 0) {
  const vx = v * cosD(aci), vy = v * sinD(aci);
  const T = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G;
  return {
    vx, vy, T, R: vx * T,
    H: h + (vy > 0 ? (vy * vy) / (2 * G) : 0), tTepe: Math.max(0, vy / G),
    vSon: Math.hypot(vx, vy - G * T),
    x: (t) => vx * t, y: (t) => h + vy * t - (G / 2) * t * t,
  };
}

/** Canlandırma zamanı (gerçek zaman): kısa beliriş, uçuş (0…T), 1,5 s bekleme, sönme ve yeniden. Ayar değişince baştan.
 *  Döner: { tau, alfa } — alfa topun ve izinin saydamlığı (başa dönüş sıçramasız olsun). "Hareketi azalt": son durum. */
export function kosuZamani(durum, T) {
  const y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.t0 = durum.t; }
  if (durum.azHareket) return { tau: T, alfa: 1 };
  const GIRIS = 0.4, BEKLE = 1.5, SONME = 0.35;
  const u = Math.max(0, durum.t - (y.t0 ?? 0)) % (GIRIS + T + BEKLE + SONME);
  return { tau: sinirla(u - GIRIS, 0, T), alfa: Math.min(sinirla(u / 0.3), sinirla((GIRIS + T + BEKLE + SONME - u) / SONME)) };
}
/** Eksenlerin ve planlanan yolların kalemle belirme oranı (ilk 1,2 s). */
export const acilisOrani = (durum) => (durum.azHareket ? 1 : sinirla(durum.t / 1.2));

// ---- Çizim ----
/** Eğri noktaları: f(t) → [px, py]. */
export function noktalar(f, t0, t1, n = 90) {
  return Array.from({ length: n + 1 }, (_, i) => f(t0 + ((t1 - t0) * i) / n));
}
/** Eğri: kalemle çizilir (oran), istenirse kesikli. */
export function egri(ctx, f, t0, t1, renk, { kalin = 3, kesik = null, oran = 1 } = {}) {
  if (t1 > t0) kalem(ctx, noktalar(f, t0, t1), renk, kalin, { kesik, oran });
}
export const cizgi = (ctx, x0, y0, x1, y1, renk = TC.soluk, kal = 1.5, kesik = null, oran = 1) => kalem(ctx, [[x0, y0], [x1, y1]], renk, kal, { kesik, oran });
export function halka(ctx, x, y, r, renk, kal = 2.5, a0 = 0, a1 = 2 * Math.PI) {
  ctx.save(); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); ctx.restore();
}
/** Cisim: beyaz konturlu teknik resim topu, istenirse renkli halkayla ayırt edilir. */
export function cisim(ctx, x, y, { r = 8, renk = null } = {}) {
  top(ctx, x, y, r);
  if (renk) halka(ctx, x, y, r + 2, renk);
}
/** Taranmış dolgu: çokgenin içi 45° çizgilerle. */
export function tarali(ctx, nk, { renk = TC.cizgi, aralik = 12, alfa = 0.22, kal = 2 } = {}) {
  const cevre = () => { ctx.beginPath(); nk.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
  ctx.save();
  cevre();
  ctx.fillStyle = alfaRenk(TC.cizgi, 0.07); ctx.fill();
  ctx.save(); ctx.clip(); ctx.beginPath();
  for (let x = -420; x < 660; x += aralik) { ctx.moveTo(x, 420); ctx.lineTo(x + 420, 0); }
  ctx.strokeStyle = alfaRenk(renk, alfa); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  cevre(); // tarama yolu hâlâ etkin: kontur için çokgen yeniden kurulur
  ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();
}
/** Fırlatma rampası: topun altında, atış açısında duran levha ve menteşesi (beyaz kontur). */
export function firlatici(ctx, x, y, aciler) {
  for (const a of aciler) {
    const r = (a * Math.PI) / 180, dx = Math.cos(r), dy = -Math.sin(r), ax = x - 9 * dy * -1, ay = y + 9 * dx;
    cizgi(ctx, ax - 26 * dx, ay - 26 * dy, ax + 4 * dx, ay + 4 * dy, TC.cizgi, 3.5);
  }
  halka(ctx, x, y + 9, 3.5, TC.cizgi, 2);
}
/** Taranmış zemin çizgisi ve yatay uzaklık çentikleri. px(x m) → piksel. */
export function yerCizgisi(ctx, y, px, xMax, { adim = 10, etiketli = true, x0 = 0, sag = 610, oran = 1 } = {}) {
  cizgi(ctx, 12, y, 628, y, TC.cizgi, 2, null, oran);
  for (let x = 16; x < 628 * oran; x += 12) cizgi(ctx, x, y, x - 7, y + 7, alfaRenk(TC.cizgi, 0.4), 1);
  for (let x = x0; x <= xMax + 1e-9; x += adim) {
    const p = px(x);
    if (p > sag * oran) break;
    cizgi(ctx, p, y - 6, p, y + 8, TC.cizgi, 2);
    if (etiketli) etiket(ctx, nb(x, "m"), p, y + 19, TC.soluk, "center", 500);
  }
}
export function kart(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = alfaRenk(TC.kart, 0.92); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = alfaRenk(TC.cizgi, 0.5); ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
  ctx.restore();
}
/** Alt açıklama satırı. */
export const aciklamaYazisi = (ctx, metin, renk = TC.cizgi) => yaz(ctx, metin, 320, 405, { ag: 700, renk, capa: "center" });
/** Uygun ızgara adımı (1, 2, 5, 10, 20…). */
export function guzelAdim(x) {
  const u = Math.pow(10, Math.floor(Math.log10(x)));
  return [1, 2, 5, 10].map((k) => k * u).find((a) => a >= x);
}
