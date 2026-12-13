// `oscilloscope` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet; PROGRAM DIŞI ek içerik): katot ışın tüplü osiloskop.
// Solda elektron tabancası, dikey saptırma levha çifti (üst/alt), tüpün sonunda ekran. Sağda ekran önden görünüşü: 8 × 6 kare ızgara.
// Elektron (−) olduğundan (+) levhaya doğru sapar; sapma gerilimle orantılıdır (2 katı gerilim → 2 katı sapma). Yatay süpürme noktayı
// soldan sağa götürür; gerilim zamanla değişince ekranda dalga biçimi (iz) çizilir. Okuma: kare sayısı × ölçek.
// Yalnızca web: Swift karşılığı yok. Sayılar konu soruları (q90) ile uyumlu: 2 V/kare, tepe 3 kare = 6 V; 5 ms/kare, periyot 4 kare = 20 ms.
// Görünüş (Enerji ünitesi stili): katot ışın tüpü (cam boyun ve huni), elektron tabancası, saptırma levhaları, yandan ekran ve
//   önden ekran çerçevesi 3B laboratuvarda (elektrik3d.js); demet, levha yükleri, ekran ızgarası, iz, grafikler ve yazılar 2B
//   üstte. WebGL yoksa aynı çizim 2B.
import { RENK, yumusat, pencere, karistir, alfaRenk, yazi as yaziHam, yaziGenisligi, zenginYazi, ok, yuvarlakDikdortgen, etiket as etiketHam, kesikli } from "../anim/cizim.js";
import { etema, R3, R3E, katmanli, yuvarlakKutu } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "noVoltage", duration: 3 },
  { name: "dcVoltage", duration: 5 },
  { name: "acVoltage", duration: 4 },
  { name: "sweep", duration: 5 },
  { name: "reading", duration: 5 },
];

// ---------- Model (çizimden bağımsız) ----------
export const V_DC = 3; // dcVoltage'ın ilk basamağı (V); ikinci basamak 2 katı
export const V_TEPE = 6; // alternatif gerilimin tepe değeri (V)
export const T_AC = 2; // sahne zamanında (s) bir periyot (yavaş çekim)
export const SAPMA_KATSAYI = 0.5; // kare / V: 2 V/kare ölçeği
export const KARE_PX = 27; // ızgarada bir karenin kenarı
export const SUPURME_SURESI = 4; // soldan sağa tam süpürme (s) = 8 kare = iki periyot
export const V_PER_KARE = 2, MS_PER_KARE = 5; // okuma ölçekleri

/** Ekranda sapma (kare): gerilimle doğru orantılı; (+) işaret = yukarı (üst levha (+)). */
export const sapma = (V) => SAPMA_KATSAYI * V;
/** Sinüs biçimli gerilimin t anındaki iz noktası: gerilim (V) = genlik·cos(2π t / periyot). */
export const izNoktasi = (t, genlik, periyot) => ({ t, v: genlik * Math.cos(2 * Math.PI * t / periyot) });
/** Okuma: tepe değeri (V) = kare sayısı × (V/kare); periyot (ms) = kare sayısı × (ms/kare). */
export const tepeOkuma = (kare, vKare = V_PER_KARE) => kare * vKare;
export const periyotOkuma = (kare, msKare = MS_PER_KARE) => kare * msKare;

const ANAHTAR = (ad) => fazlar.findIndex((f) => f.name === ad);
/** Levhalara uygulanan gerilim (V; + = üst levha (+)). Her evre öncekinin bitmiş hâlinden sürer. */
export function gerilim(ad, p) {
  switch (ad) {
    case "noVoltage": return 0;
    case "dcVoltage": return V_DC * yumusat(pencere(p, 0.12, 0.32)) + V_DC * yumusat(pencere(p, 0.55, 0.75));
    case "acVoltage": return izNoktasi(p * fazlar[ANAHTAR("acVoltage")].duration, V_TEPE, T_AC).v; // cos: dc'nin 6 V'undan sürer
    default: return izNoktasi(fazlar[ANAHTAR("acVoltage")].duration + zaman(ad, p), V_TEPE, T_AC).v;
  }
}
/** Süpürme zamanı (s): sweep'te artar, reading'de tamamlanmıştır. */
export function zaman(ad, p) {
  if (ad === "sweep") return SUPURME_SURESI * pencere(p, 0.04, 0.84);
  return ad === "reading" ? SUPURME_SURESI : 0;
}
/** Noktanın ekrandaki (kare cinsinden) konumu: x ızgaranın solundan, y merkezden yukarı. */
export function nokta(ad, p) {
  const t = zaman(ad, p);
  return { x: ad === "sweep" || ad === "reading" ? 8 * t / SUPURME_SURESI : 4, y: sapma(gerilim(ad, p)) };
}
export const durumAd = (ad, p) => ({ V: gerilim(ad, p), ...nokta(ad, p), t: zaman(ad, p) });
export const durum = (kare) => durumAd(kare.faz, kare.oynayanIlerleme ?? 1);

// ---------- Düzen ----------
const TAM = Math.PI * 2;
const CY = 200;
const GUN_X1 = 70, PL_X0 = 96, PL_X1 = 166, EKR_X = 335, GAP = 26; // levha aralığı yarısı
const PL_L = PL_X1 - PL_X0, UZ_L = EKR_X - PL_X1;
const GX0 = 359, GY0 = 119, GW = 8 * KARE_PX, GH = 6 * KARE_PX; // ızgara (önden görünüş)
const GCX = GX0 + GW / 2;
const MAVI = etema.guney, KIRMIZI = etema.kuzey, MOR = etema.alan, GRI = "#6B7482", KOYU = "#2A313B";
const DEMET = etema.hiz;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: etema.yazi, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: etema.yazi, ...s });
let K = null; // katmanli() geçişi (taslak kipi): cisim geçişinde 3B cisimler kaydedilir
/** Cisim: cisim geçişinde 3B kaydı; üst geçişte 3B çizilemediyse 2B yedeği. */
const cisim = (f3, f2) => { if (!K.ust) K.govde(f3); else if (!K.boyutlu) f2(); };
const P2 = Math.PI / 2;
const EKR_ARKA = "#0F2A20", EKR_IZGARA = "#2F5B46", EKR_TEMEL = "#4F8A6C", IZ = "#7CFFB2", AMBER = "#FFD166", MAVIS = "#7FD1FF";

function zEtiket(ctx, m, x, y, { renk = etema.yazi, opaklik = 1, sinirW = null } = {}) {
  if (!(opaklik > 0)) return;
  ctx.save(); ctx.globalAlpha *= yumusat(opaklik);
  const g = yaziGenisligi(ctx, m.replace(/\*/g, ""), 20, true) + 16;
  if (sinirW != null) x = Math.min(Math.max(x, 4 + g / 2), sinirW - 4 - g / 2);
  yuvarlakDikdortgen(ctx, x - g / 2, y - 15, g, 30, 8); ctx.fillStyle = alfaRenk(RENK.kagit, 0.94); ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, m, x, y, { boyut: 20, kalin: true, renk, hiza: "center", taban: "middle" });
  ctx.restore();
}
const kat = (ctx, a, f) => { if (!(a > 0)) return; ctx.save(); ctx.globalAlpha *= Math.min(a, 1); f(); ctx.restore(); };

function yuk(ctx, x, y, isaret, r = 8, alfa = 1) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const c = isaret > 0 ? KIRMIZI : MAVI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
}

/** Demetin yolu: x ∈ [GUN_X1, EKR_X] için sapma px (yukarı +); levhalarda parabol, sonrasında doğru. */
export function demetSapmasi(x, Dpx) {
  const a = Dpx / (PL_L * (PL_L + 2 * UZ_L));
  if (x <= PL_X0) return 0;
  if (x <= PL_X1) return a * (x - PL_X0) ** 2;
  return a * PL_L * PL_L + 2 * a * PL_L * (x - PL_X1);
}

/** 3B tüp: cam boyun ve huni (yarı saydam), elektron tabancası (katot, anot), yandan ekran. */
function tup3(g, a) {
  const cam = 0xc4dbe4, D = .62; // derinlik/yarıçap oranı
  g.nesne("cam", (8 + 190) / 2, CY, 0, 40, 182, 40 * D, cam, .4 * a, 1).rotation.z = P2;
  const huni = g.tanimla("osHuni", T => new T.CylinderGeometry(1, .4, 1, 56, 1, true));
  const m = g.nesne(huni, (190 + EKR_X) / 2, CY, 0, 100, EKR_X - 190, 100 * D, cam, .4 * a, 1);
  m.rotation.z = -P2;
  g.nesne("silindir", 8, CY, 0, 40, 3, 40 * D, cam, .35 * a, 1).rotation.z = P2;
  // tabanca: gövde, ısıtılan katot, delikli anot
  yuvarlakKutu(g, 35, CY, 50, 44, 6, 30, 0xb9c3cc, { a, parlak: .7 });
  const k = g.sil(26, CY, 16, 7, 4, 0xf2b400, a, .6); k.rotation.x = P2; k.material.emissive.set(0xff9a1a).multiplyScalar(.45);
  for (const dy of [-12, 12]) g.kutu(64, CY + dy, 0, 8, 12, 26, R3.koyu, a, .5);
  // yandan ekran (fosfor kaplı cam)
  g.nesne("silindir", EKR_X, CY, 0, 100, 8, 100 * D, R3E.ekran, a, .5).rotation.z = P2;
}
function tup(ctx) {
  ctx.beginPath(); ctx.moveTo(8, CY - 40); ctx.lineTo(190, CY - 40); ctx.lineTo(EKR_X, CY - 100); ctx.lineTo(EKR_X, CY + 100); ctx.lineTo(190, CY + 40); ctx.lineTo(8, CY + 40); ctx.closePath();
  ctx.fillStyle = "#F4F6F8"; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  // tabanca
  yuvarlakDikdortgen(ctx, 10, CY - 22, 50, 44, 6); ctx.fillStyle = "#C9CED6"; ctx.fill(); ctx.strokeStyle = KOYU; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(26, CY, 7, 0, TAM); ctx.fillStyle = "#F2B400"; ctx.fill(); ctx.stroke(); // ısıtılan katot
  ctx.fillStyle = KOYU; ctx.fillRect(60, CY - 18, 8, 12); ctx.fillRect(60, CY + 6, 8, 12); // anot (delikli)
  // ekran çubuğu (yandan)
  ctx.fillStyle = "#2F5A45"; ctx.fillRect(EKR_X - 4, CY - 100, 8, 200);
}
function levhalar(ctx, V) {
  const a = Math.min(Math.abs(V) / V_TEPE, 1) * 0.9, ust = V >= 0 ? +1 : -1;
  for (const [y0, ustMu] of [[CY - GAP - 7, true], [CY + GAP, false]]) {
    const isaret = ustMu ? ust : -ust, c = isaret > 0 ? KIRMIZI : MAVI, ya = Math.abs(V) < 0.15 ? 0 : 1;
    cisim((g, al) => g.kutu((PL_X0 + PL_X1) / 2, y0 + 3.5, 0, PL_L, 7, 40, ya ? (isaret > 0 ? R3E.levhaArti : R3E.levhaEksi) : R3.celik, al, .8), () => {
      yuvarlakDikdortgen(ctx, PL_X0, y0, PL_L, 7, 2); ctx.fillStyle = ya ? alfaRenk(c, 0.25) : "#DDE2E8"; ctx.fill(); ctx.strokeStyle = ya ? c : GRI; ctx.lineWidth = 2.5; ctx.stroke();
    });
    if (ya) for (const x of [PL_X0 + 14, (PL_X0 + PL_X1) / 2, PL_X1 - 14]) yuk(ctx, x, ustMu ? y0 - 12 : y0 + 19, isaret, 8, 0.35 + 0.65 * a);
  }
}

function demet(ctx, Dpx, uzunluk, ortam) {
  const bitis = karistir(GUN_X1, EKR_X, uzunluk);
  if (bitis <= GUN_X1 + 1) return;
  const yol = []; for (let x = GUN_X1; x <= bitis + 0.001; x += 5) yol.push([x, CY - demetSapmasi(x, Dpx)]);
  const son = [bitis, CY - demetSapmasi(bitis, Dpx)]; yol.push(son);
  const cizYol = () => { ctx.beginPath(); yol.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  cizYol(); ctx.strokeStyle = alfaRenk(DEMET, 0.22); ctx.lineWidth = 9; ctx.stroke();
  cizYol(); ctx.strokeStyle = DEMET; ctx.lineWidth = 3; ctx.stroke();
  // beyaz çekirdek: elektron akışı
  const t = ortam ?? 0, aralik = 34, kay = (t * 60) % aralik;
  for (let x = GUN_X1 + kay; x < bitis - 3; x += aralik) { ctx.beginPath(); ctx.arc(x, CY - demetSapmasi(x, Dpx), 3.4, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = DEMET; ctx.lineWidth = 1.5; ctx.stroke(); }
}

function ekran(ctx) {
  // çerçeve: 3B koyu gövde (ön yüzü z = 0), 2B'de koyu kenar
  cisim((g, a) => yuvarlakKutu(g, GCX, GY0 + GH / 2, GW + 14, GH + 14, 10, 22, 0x3b4553, { a, z: -11, parlak: .5 }),
    () => { yuvarlakDikdortgen(ctx, GX0 - 6, GY0 - 6, GW + 12, GH + 12, 12); ctx.fillStyle = "#2A313B"; ctx.fill(); });
  ctx.fillStyle = EKR_ARKA; ctx.fillRect(GX0, GY0, GW, GH);
  ctx.strokeStyle = EKR_IZGARA; ctx.lineWidth = 1; ctx.beginPath();
  for (let k = 0; k <= 8; k++) { ctx.moveTo(GX0 + k * KARE_PX, GY0); ctx.lineTo(GX0 + k * KARE_PX, GY0 + GH); }
  for (let k = 0; k <= 6; k++) { ctx.moveTo(GX0, GY0 + k * KARE_PX); ctx.lineTo(GX0 + GW, GY0 + k * KARE_PX); }
  ctx.stroke();
  ctx.strokeStyle = EKR_TEMEL; ctx.lineWidth = 1.5; ctx.beginPath(); // orta eksenler
  ctx.moveTo(GCX, GY0); ctx.lineTo(GCX, GY0 + GH); ctx.moveTo(GX0, GY0 + GH / 2); ctx.lineTo(GX0 + GW, GY0 + GH / 2); ctx.stroke();
  ctx.lineWidth = 1.5; ctx.beginPath(); // kare işaretleri (eksenlerde)
  for (let k = 0; k <= 8 * 5; k++) { const x = GX0 + k * KARE_PX / 5, y = GY0 + GH / 2, u = k % 5 === 0 ? 5 : 3; ctx.moveTo(x, y - u); ctx.lineTo(x, y + u); }
  for (let k = 0; k <= 6 * 5; k++) { const y = GY0 + k * KARE_PX / 5, u = k % 5 === 0 ? 5 : 3; ctx.moveTo(GCX - u, y); ctx.lineTo(GCX + u, y); }
  ctx.stroke();
}
const ekranX = (xKare) => GX0 + xKare * KARE_PX, ekranY = (yKare) => GY0 + GH / 2 - yKare * KARE_PX;

function parla(ctx, x, y, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, 13); g.addColorStop(0, "rgba(124,255,178,0.85)"); g.addColorStop(1, "rgba(124,255,178,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAM); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, 4.5, 0, TAM); ctx.fillStyle = "#EFFFF6"; ctx.fill(); ctx.restore();
}

/** Çizilen iz noktaları (ekran px): zamanın tümü t ≤ tSon için. */
export function izYolu(tSon) {
  const pts = [];
  for (let t = 0; t <= tSon + 1e-9; t += 0.02) { const n = izNoktasi(t, V_TEPE, T_AC); pts.push([ekranX(8 * t / SUPURME_SURESI), ekranY(sapma(n.v))]); }
  return pts;
}
function iz(ctx, tSon) {
  if (!(tSon > 0)) return;
  const pts = izYolu(tSon);
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = "rgba(124,255,178,0.28)"; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = IZ; ctx.lineWidth = 2.6; ctx.stroke();
}

// gerilim–zaman küçük grafiği (sol üst)
function gerilimGrafigi(ctx, ad, p, V) {
  const x0 = 14, y0 = 52, w = 150, h = 56, ym = y0 + h / 2;
  yuvarlakDikdortgen(ctx, x0, y0, w, h, 6); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = etema.kalin; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, ym); ctx.lineTo(x0 + w, ym); ctx.stroke();
  const yV = (v) => ym - (v / V_TEPE) * (h / 2 - 6);
  ctx.strokeStyle = MOR; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  if (ad === "noVoltage" || ad === "dcVoltage") {
    const x1 = x0 + 6 + (w - 12) * (ad === "noVoltage" ? 1 : 1);
    ctx.beginPath(); ctx.moveTo(x0 + 6, yV(V)); ctx.lineTo(x1, yV(V)); ctx.stroke();
  } else {
    const tum = ad === "acVoltage" ? p * fazlar[ANAHTAR("acVoltage")].duration : fazlar[ANAHTAR("acVoltage")].duration;
    const tAc = fazlar[ANAHTAR("acVoltage")].duration;
    ctx.beginPath();
    for (let t = 0; t <= tum + 1e-9; t += 0.04) { const x = x0 + 6 + (w - 12) * t / tAc; const y = yV(izNoktasi(t, V_TEPE, T_AC).v); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    if (ad === "acVoltage") { const x = x0 + 6 + (w - 12) * tum / tAc; ctx.beginPath(); ctx.arc(x, yV(V), 5, 0, TAM); ctx.fillStyle = MOR; ctx.fill(); }
  }
}
// yatay süpürme: testere gerilimi (sol alt)
function supurmeSimgesi(ctx, a, t) {
  kat(ctx, a, () => {
    const x0 = 14, y0 = 288, w = 150, h = 48;
    yazi(ctx, "yatay süpürme", x0, 268, { renk: etema.ikincil, taban: "middle" });
    yuvarlakDikdortgen(ctx, x0, y0, w, h, 6); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = "#E08A00"; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0 + 8, y0 + h - 8); ctx.lineTo(x0 + w - 24, y0 + 8); ctx.lineTo(x0 + w - 24, y0 + h - 8); ctx.lineTo(x0 + w - 8, y0 + h - 8); ctx.stroke();
    const f = t / SUPURME_SURESI; // süpürme sırasında işaretçi
    const mx = x0 + 8 + (w - 32) * f, my = y0 + h - 8 - (h - 16) * f;
    ctx.beginPath(); ctx.arc(mx, my, 5, 0, TAM); ctx.fillStyle = "#E08A00"; ctx.fill();
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  katmanli(ctx, lab, (k, c) => { K = k; cizHepsi(c, w, h, kare, ortam); }, { taslak: true });
}

function cizHepsi(ctx, w, h, kare, ortam) {
  const ad = kare.faz, p = kare.oynayanIlerleme ?? 1, i = kare.indeks;
  const d = durum(kare);
  const giris = i === 0 ? p : 1;
  const tupA = ad === "reading" ? 1 - 0.7 * yumusat(pencere(p, 0, 0.2)) : yumusat(pencere(giris, 0, 0.3));
  const Dpx = sapma(d.V) * KARE_PX;
  ctx.save();

  // ----- tüp, levhalar, demet -----
  kat(ctx, tupA, () => {
    cisim((g, a) => tup3(g, a), () => tup(ctx)); levhalar(ctx, d.V);
    const uz = i === 0 ? yumusat(pencere(p, 0.2, 0.65)) : 1;
    demet(ctx, Dpx, uz, ortam);
    // yandan ekrandaki nokta ve önden ekrana çizgi
    if (uz >= 1) {
      const yY = CY - Dpx;
      kesikli(ctx, [4, 5], () => { ctx.strokeStyle = alfaRenk(GRI, 0.7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(EKR_X + 6, yY); ctx.lineTo(GX0 - 6, yY); ctx.stroke(); });
      parla(ctx, EKR_X, yY);
    }
  });

  // ----- ekran -----
  const ekrA = i === 0 ? yumusat(pencere(p, 0, 0.3)) : 1;
  kat(ctx, ekrA, () => {
    ekran(ctx);
    const nk = nokta(ad, p), nx = ekranX(nk.x), ny = ekranY(nk.y);
    const noktaA = i === 0 ? pencere(p, 0.6, 0.8) : 1;
    if (ad === "sweep") iz(ctx, d.t);
    else if (ad === "reading") iz(ctx, SUPURME_SURESI);
    if (ad === "acVoltage") { // nokta ekranda aşağı yukarı: görülen çizgi menzili
      const kenar = sapma(V_TEPE) * KARE_PX; ctx.strokeStyle = "rgba(124,255,178,0.35)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(GCX, GY0 + GH / 2 - kenar * pencere(p, 0, 0.25)); ctx.lineTo(GCX, GY0 + GH / 2 + kenar * pencere(p, 0, 0.25)); ctx.stroke();
    }
    if (ad !== "reading") parla(ctx, nx, ny, noktaA);

    if (ad === "dcVoltage") {
      const y1 = ekranY(sapma(d.V));
      if (Math.abs(d.V) > 0.3) ok(ctx, GCX + 18, GY0 + GH / 2, GCX + 18, y1 + 7, { renk: AMBER, kalinlik: 3, hale: false });
    }
    if (ad === "reading") readingOlcusu(ctx, p);
  });

  // ----- yan kutular -----
  const gG = ad === "reading" ? 0 : yumusat(pencere(i === 0 ? p : 1, 0.5, 0.8));
  kat(ctx, gG, () => gerilimGrafigi(ctx, ad, p, d.V));
  supurmeSimgesi(ctx, ad === "sweep" ? yumusat(pencere(p, 0, 0.1)) : ad === "reading" ? 1 - 0.7 * yumusat(pencere(p, 0, 0.2)) : 0, d.t);

  // ----- etiketler -----
  if (ad === "dcVoltage") {
    const a1 = pencere(p, 0.32, 0.45) * (1 - pencere(p, 0.5, 0.58)), a2 = pencere(p, 0.76, 0.88);
    zEtiket(ctx, "*V* → sapma *d*", GCX, 84, { renk: MOR, opaklik: a1, sinirW: w });
    zEtiket(ctx, "2*V* → sapma 2 katı", GCX + 4, 84, { renk: MOR, opaklik: a2, sinirW: w });
  }
  const mesaj = { noVoltage: "gerilim yok: demet düz gider, nokta ortada", dcVoltage: "üst levha (+): demet yukarı sapar",
    acVoltage: "gerilim değişir: nokta aşağı yukarı gider", sweep: "yatay süpürme: nokta soldan sağa, iz oluşur", reading: "ızgaradan oku: kare sayısı × ölçek" }[ad];
  etiket(ctx, mesaj, w / 2, 364, { opaklik: pencere(p, i === 0 ? 0.7 : 0.1, i === 0 ? 0.9 : 0.3), sinirW: w });
  ctx.restore();
}

function readingOlcusu(ctx, p) {
  // zaman 0'da gerilim +tepe; tepe x = 4 karede (cos). Dikey ölçü: merkezden tepeye 3 kare. Yatay ölçü: x = 3 → 7 (yukarı geçişler) 4 kare.
  const aV = yumusat(pencere(p, 0.15, 0.4)), aT = yumusat(pencere(p, 0.55, 0.8));
  const xT = ekranX(4), yM = ekranY(0), yTepe = ekranY(sapma(V_TEPE));
  kat(ctx, aV, () => {
    kesikli(ctx, [4, 4], () => { ctx.strokeStyle = alfaRenk(AMBER, 0.7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(GX0, yTepe); ctx.lineTo(xT, yTepe); ctx.stroke(); });
    ok(ctx, xT, yM, xT, yTepe + 2, { renk: AMBER, kalinlik: 3, hale: false });
    ok(ctx, xT, yTepe, xT, yM - 2, { renk: AMBER, kalinlik: 3, hale: false });
  });
  kat(ctx, aT, () => {
    const xa = ekranX(3), xb = ekranX(7), y = yM + 14;
    ctx.strokeStyle = MAVIS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xa, yM - 7); ctx.lineTo(xa, y + 7); ctx.moveTo(xb, yM - 7); ctx.lineTo(xb, y + 7); ctx.stroke();
    ok(ctx, xa + 3, y, xb - 3, y, { renk: MAVIS, kalinlik: 3, hale: false });
    ok(ctx, xb - 3, y, xa + 3, y, { renk: MAVIS, kalinlik: 3, hale: false });
  });
  etikV(ctx, aV, `tepe: 3 kare × 2 V/kare = ${tepeOkuma(3)} V`, AMBER, 58);
  etikV(ctx, aT, `periyot: 4 kare × 5 ms/kare = ${periyotOkuma(4)} ms`, MAVIS, 322);
}
function etikV(ctx, a, m, renk, y) { // kâğıt etiket, çerçevesi ölçü rengiyle (ızgaradaki okla eşleşir)
  if (!(a > 0)) return;
  ctx.save(); ctx.globalAlpha *= a;
  const g = yaziGenisligi(ctx, m, 20, true) + 16, x = Math.min(440, 581 - g / 2);
  yuvarlakDikdortgen(ctx, x - g / 2, y - 15, g, 30, 8); ctx.fillStyle = alfaRenk(RENK.kagit, 0.96); ctx.fill();
  ctx.strokeStyle = renk === AMBER ? "#C98F00" : "#2A8FC4"; ctx.lineWidth = 3; ctx.stroke();
  yazi(ctx, m, x, y, { kalin: true, hiza: "center", taban: "middle" });
  ctx.restore();
}

export const model = { sapma, izNoktasi, gerilim, nokta, demetSapmasi, izYolu, tepeOkuma, periyotOkuma, durumAd };
