// `oscilloscope` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet; PROGRAM DIŞI ek içerik): katot ışın tüplü osiloskop.
// Solda elektron tabancası, dikey saptırma levha çifti (üst/alt), tüpün sonunda ekran. Sağda ekran önden görünüşü: 8 × 6 kare ızgara.
// Elektron (−) olduğundan (+) levhaya doğru sapar; sapma gerilimle orantılıdır (2 katı gerilim → 2 katı sapma). Yatay süpürme noktayı
// soldan sağa götürür; gerilim zamanla değişince ekranda dalga biçimi (iz) çizilir. Okuma: kare sayısı × ölçek.
// Yalnızca web: Swift karşılığı yok. Sayılar konu soruları (q90) ile uyumlu: 2 V/kare, tepe 3 kare = 6 V; 5 ms/kare, periyot 4 kare = 20 ms.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, yaz, saydam, alfaRenk, tebesirCiz, yukIsareti, kart, kutu, pano, disk } from "../anim/teknikCizim.js";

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
const DEMET = TC.hiz, IZ = "#9CFFC8"; // demet elektron (−) rengi; iz fosfor yeşili

const yuk = (ctx, x, y, isaret, r = 8, alfa = 1) => yukIsareti(ctx, x, y, isaret, r, alfa);

/** Demetin yolu: x ∈ [GUN_X1, EKR_X] için sapma px (yukarı +); levhalarda parabol, sonrasında doğru. */
export function demetSapmasi(x, Dpx) {
  const a = Dpx / (PL_L * (PL_L + 2 * UZ_L));
  if (x <= PL_X0) return 0;
  if (x <= PL_X1) return a * (x - PL_X0) ** 2;
  return a * PL_L * PL_L + 2 * a * PL_L * (x - PL_X1);
}

function tup(ctx) {
  const yol = [[8, CY - 40], [190, CY - 40], [EKR_X, CY - 100], [EKR_X, CY + 100], [190, CY + 40], [8, CY + 40], [8, CY - 40]];
  ctx.beginPath(); yol.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.fillStyle = alfaRenk(TC.cizgi, 0.06); ctx.fill(); ctx.lineJoin = "round"; tebesirCiz(ctx, TC.soluk, 2.2);
  // tabanca
  kutu(ctx, 10, CY - 22, 50, 44, { r: 6 });
  disk(ctx, 26, CY, 7, TC.ivme); // ısıtılan katot
  for (const y of [CY - 18, CY + 6]) kutu(ctx, 60, y, 8, 12, { r: 1, dolgu: alfaRenk(TC.cizgi, 0.5) }); // anot (delikli)
  // ekran (yandan)
  kutu(ctx, EKR_X - 4, CY - 100, 8, 200, { r: 2, renk: IZ, dolgu: alfaRenk(IZ, 0.25) });
}
function levhalar(ctx, V) {
  const a = Math.min(Math.abs(V) / V_TEPE, 1) * 0.9, ust = V >= 0 ? +1 : -1;
  for (const [y0, ustMu] of [[CY - GAP - 7, true], [CY + GAP, false]]) {
    const isaret = ustMu ? ust : -ust, ya = Math.abs(V) < 0.15 ? 0 : 1, c = ya ? (isaret > 0 ? TC.kuvvet : TC.hiz) : TC.cizgi;
    kutu(ctx, PL_X0, y0, PL_L, 7, { r: 2, renk: c, dolgu: alfaRenk(c, 0.3) });
    if (ya) for (const x of [PL_X0 + 14, (PL_X0 + PL_X1) / 2, PL_X1 - 14]) yuk(ctx, x, ustMu ? y0 - 11 : y0 + 18, isaret, 8, 0.35 + 0.65 * a);
  }
}

function demet(ctx, Dpx, uzunluk, ortam) {
  const bitis = karistir(GUN_X1, EKR_X, uzunluk);
  if (bitis <= GUN_X1 + 1) return;
  const yol = []; for (let x = GUN_X1; x <= bitis + 0.001; x += 5) yol.push([x, CY - demetSapmasi(x, Dpx)]);
  yol.push([bitis, CY - demetSapmasi(bitis, Dpx)]);
  kalem(ctx, yol, alfaRenk(DEMET, 0.3), 7);
  kalem(ctx, yol, DEMET, 2.4);
  // elektronlar (−): demet boyunca akan noktalar
  const t = ortam ?? 0, aralik = 38, kay = (t * 60) % aralik;
  for (let x = GUN_X1 + kay; x < bitis - 5; x += aralik) yuk(ctx, x, CY - demetSapmasi(x, Dpx), -1, 5.5);
}

function ekran(ctx) {
  kutu(ctx, GX0 - 7, GY0 - 7, GW + 14, GH + 14, { r: 10 });
  ctx.fillStyle = "#082A48"; ctx.fillRect(GX0, GY0, GW, GH);
  ctx.beginPath();
  for (let k = 0; k <= 8; k++) { ctx.moveTo(GX0 + k * KARE_PX, GY0); ctx.lineTo(GX0 + k * KARE_PX, GY0 + GH); }
  for (let k = 0; k <= 6; k++) { ctx.moveTo(GX0, GY0 + k * KARE_PX); ctx.lineTo(GX0 + GW, GY0 + k * KARE_PX); }
  ctx.strokeStyle = alfaRenk(TC.cizgi, 0.22); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); // orta eksenler
  ctx.moveTo(GCX, GY0); ctx.lineTo(GCX, GY0 + GH); ctx.moveTo(GX0, GY0 + GH / 2); ctx.lineTo(GX0 + GW, GY0 + GH / 2);
  ctx.strokeStyle = alfaRenk(TC.cizgi, 0.55); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); // kare işaretleri (eksenlerde)
  for (let k = 0; k <= 8 * 5; k++) { const x = GX0 + k * KARE_PX / 5, y = GY0 + GH / 2, u = k % 5 === 0 ? 5 : 3; ctx.moveTo(x, y - u); ctx.lineTo(x, y + u); }
  for (let k = 0; k <= 6 * 5; k++) { const y = GY0 + k * KARE_PX / 5, u = k % 5 === 0 ? 5 : 3; ctx.moveTo(GCX - u, y); ctx.lineTo(GCX + u, y); }
  ctx.stroke();
}
const ekranX = (xKare) => GX0 + xKare * KARE_PX, ekranY = (yKare) => GY0 + GH / 2 - yKare * KARE_PX;

function parla(ctx, x, y, a = 1) {
  saydam(ctx, a, () => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, 13); g.addColorStop(0, "rgba(156,255,200,0.85)"); g.addColorStop(1, "rgba(156,255,200,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAM); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, TAM); ctx.fillStyle = "#EFFFF6"; ctx.fill();
  });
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
  if (pts.length < 2) return;
  kalem(ctx, pts, alfaRenk(IZ, 0.3), 6);
  kalem(ctx, pts, IZ, 2.4);
}

// gerilim–zaman küçük grafiği (sol üst)
function gerilimGrafigi(ctx, ad, p, V) {
  const x0 = 34, y0 = 34, w = 150, h = 62, ym = y0 + h / 2;
  pano(ctx, x0, y0, w, h, 6);
  yaz(ctx, "*V*", 20, y0 + 12, { capa: "center", ag: 700 });
  yaz(ctx, "gerilim", x0, 19, { renk: TC.soluk });
  kalem(ctx, [[x0 + 4, ym], [x0 + w - 16, ym]], alfaRenk(TC.cizgi, 0.45), 1.2);
  yaz(ctx, "*t*", x0 + w - 10, ym, { capa: "center", renk: TC.soluk });
  const yV = (v) => ym - (v / V_TEPE) * (h / 2 - 7), gen = w - 28;
  if (ad === "noVoltage" || ad === "dcVoltage") kalem(ctx, [[x0 + 6, yV(V)], [x0 + 6 + gen, yV(V)]], TC.ivme, 2.6);
  else {
    const tAc = fazlar[ANAHTAR("acVoltage")].duration, tum = ad === "acVoltage" ? p * tAc : tAc;
    const nk = [];
    for (let t = 0; t <= tum + 1e-9; t += 0.04) nk.push([x0 + 6 + gen * t / tAc, yV(izNoktasi(t, V_TEPE, T_AC).v)]);
    kalem(ctx, nk, TC.ivme, 2.6);
    if (ad === "acVoltage") disk(ctx, x0 + 6 + gen * tum / tAc, yV(V), 5, TC.ivme);
  }
}
// yatay süpürme: testere gerilimi (sol alt)
function supurmeSimgesi(ctx, a, t) {
  saydam(ctx, a, () => {
    const x0 = 14, y0 = 288, w = 150, h = 48;
    yaz(ctx, "yatay süpürme", x0, 270, { renk: TC.soluk });
    pano(ctx, x0, y0, w, h, 6);
    kalem(ctx, [[x0 + 8, y0 + h - 8], [x0 + w - 24, y0 + 8], [x0 + w - 24, y0 + h - 8], [x0 + w - 8, y0 + h - 8]], TC.cizgi, 2.2);
    const f = t / SUPURME_SURESI; // süpürme sırasında işaretçi
    disk(ctx, x0 + 8 + (w - 32) * f, y0 + h - 8 - (h - 16) * f, 5, TC.konum);
  });
}

const MESAJ = { noVoltage: "gerilim yok: demet düz gider, nokta ortada", dcVoltage: "üst levha (+): demet yukarı sapar",
  acVoltage: "gerilim değişir: nokta aşağı yukarı gider", sweep: "yatay süpürme: nokta soldan sağa, iz oluşur", reading: "ızgaradan oku: kare sayısı × ölçek" };

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  zemin(ctx, w, h, acilisOrani(kare));
  const ad = kare.faz, p = kare.oynayanIlerleme ?? 1, i = kare.indeks;
  const d = durum(kare);
  const giris = i === 0 ? p : 1;
  const tupA = ad === "reading" ? 1 - 0.7 * yumusat(pencere(p, 0, 0.2)) : yumusat(pencere(giris, 0, 0.3));
  const Dpx = sapma(d.V) * KARE_PX;

  // ----- tüp, levhalar, demet -----
  saydam(ctx, tupA, () => {
    tup(ctx); levhalar(ctx, d.V);
    const uz = i === 0 ? yumusat(pencere(p, 0.2, 0.65)) : 1;
    demet(ctx, Dpx, uz, ortam);
    // yandan ekrandaki nokta ve önden ekrana çizgi
    if (uz >= 1) {
      const yY = CY - Dpx;
      kalem(ctx, [[EKR_X + 6, yY], [GX0 - 7, yY]], alfaRenk(TC.cizgi, 0.45), 1.2, { kesik: [4, 5] });
      parla(ctx, EKR_X, yY);
    }
  });

  // ----- ekran -----
  const ekrA = i === 0 ? yumusat(pencere(p, 0, 0.3)) : 1;
  saydam(ctx, ekrA, () => {
    ekran(ctx);
    yaz(ctx, "ekran (önden)", GCX, 308, { capa: "center", renk: ad === "reading" ? "rgba(0,0,0,0)" : TC.soluk });
    const nk = nokta(ad, p), nx = ekranX(nk.x), ny = ekranY(nk.y);
    const noktaA = i === 0 ? pencere(p, 0.6, 0.8) : 1;
    if (ad === "sweep") iz(ctx, d.t);
    else if (ad === "reading") iz(ctx, SUPURME_SURESI);
    if (ad === "acVoltage") { // nokta ekranda aşağı yukarı: görülen çizgi menzili
      const kenar = sapma(V_TEPE) * KARE_PX * pencere(p, 0, 0.25);
      kalem(ctx, [[GCX, GY0 + GH / 2 - kenar], [GCX, GY0 + GH / 2 + kenar]], alfaRenk(IZ, 0.4), 2);
    }
    if (ad !== "reading") parla(ctx, nx, ny, noktaA);

    if (ad === "dcVoltage") {
      const y1 = ekranY(sapma(d.V));
      if (Math.abs(d.V) > 0.3) ok(ctx, GCX + 18, GY0 + GH / 2, GCX + 18, y1, TC.konum, 3);
    }
    if (ad === "reading") readingOlcusu(ctx, p);
  });

  // ----- yan kutular ve parça adları -----
  const gG = ad === "reading" ? 1 - pencere(p, 0, 0.15) : yumusat(pencere(i === 0 ? p : 1, 0.5, 0.8));
  saydam(ctx, gG, () => gerilimGrafigi(ctx, ad === "reading" ? "sweep" : ad, p, d.V));
  const adA = ad === "noVoltage" ? pencere(p, 0.3, 0.6) : ad === "dcVoltage" || ad === "acVoltage" ? 1 : ad === "sweep" ? 1 - pencere(p, 0, 0.08) : 0;
  saydam(ctx, adA, () => { yaz(ctx, "elektron tabancası", 14, 270, { renk: TC.soluk }); yaz(ctx, "havası boşaltılmış tüp", 14, 320, { renk: TC.soluk }); });
  supurmeSimgesi(ctx, ad === "sweep" ? yumusat(pencere(p, 0.08, 0.16)) : ad === "reading" ? 1 - 0.7 * yumusat(pencere(p, 0, 0.2)) : 0, d.t);

  // ----- etiketler -----
  if (ad === "dcVoltage") {
    const a1 = pencere(p, 0.32, 0.45) * (1 - pencere(p, 0.5, 0.58)), a2 = pencere(p, 0.76, 0.88);
    kart(ctx, "*V* → sapma *d*", GCX, 84, { renk: TC.konum, a: a1, w });
    kart(ctx, "2*V* → sapma 2 katı", GCX + 4, 84, { renk: TC.konum, a: a2, w });
  }
  if (i > 0) kart(ctx, MESAJ[fazlar[i - 1].name], w / 2, 364, { a: 1 - pencere(p, 0, 0.1), w });
  kart(ctx, MESAJ[ad], w / 2, 364, { a: pencere(p, i === 0 ? 0.7 : 0.1, i === 0 ? 0.9 : 0.3), w });
}

function readingOlcusu(ctx, p) {
  // zaman 0'da gerilim +tepe; tepe x = 4 karede (cos). Dikey ölçü: merkezden tepeye 3 kare. Yatay ölçü: x = 3 → 7 (yukarı geçişler) 4 kare.
  const aV = yumusat(pencere(p, 0.15, 0.4)), aT = yumusat(pencere(p, 0.55, 0.8));
  const xT = ekranX(4), yM = ekranY(0), yTepe = ekranY(sapma(V_TEPE));
  saydam(ctx, aV, () => {
    kalem(ctx, [[GX0, yTepe], [xT, yTepe]], alfaRenk(TC.konum, 0.8), 1.4, { kesik: [4, 4] });
    ok(ctx, xT, yM, xT, yTepe, TC.konum, 3);
    ok(ctx, xT, yTepe, xT, yM, TC.konum, 3);
  });
  saydam(ctx, aT, () => {
    const xa = ekranX(3), xb = ekranX(7), y = yM + 14;
    for (const x of [xa, xb]) kalem(ctx, [[x, yM - 7], [x, y + 7]], TC.ivme, 2.4);
    ok(ctx, xa, y, xb, y, TC.ivme, 3);
    ok(ctx, xb, y, xa, y, TC.ivme, 3);
  });
  const N = "\u202F";
  kart(ctx, `tepe: 3 kare × 2${N}V/kare = ${tepeOkuma(3)}${N}V`, 440, 70, { a: aV, renk: TC.konum, w: 585 });
  kart(ctx, `periyot: 4 kare × 5${N}ms/kare = ${periyotOkuma(4)}${N}ms`, 440, 322, { a: aT, renk: TC.ivme, w: 585 });
}

export const model = { sapma, izNoktasi, gerilim, nokta, demetSapmasi, izYolu, tepeOkuma, periyotOkuma, durumAd };
