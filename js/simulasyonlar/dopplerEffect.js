// Doppler olayı (12. sınıf, nitel): hareketli kaynağın dalga cepheleri; önde sıkışma, arkada seyrekleşme.
// YENİ sahne (Swift karşılığı yok): önce yalnızca web. Hesaplar çizimden ayrı saf fonksiyonlardır ve `model` olarak dışa verilir
// (sonra Swift'e çevrilecek). Üstten görünüş; kaynak yatay yolda soldan sağa gider, her periyotta bulunduğu yerde dairesel cephe yayar.
// A gözlemcisi kaynağın önünde (sağda), B arkasında (solda). Ölçekler: 10 piksel = 1 sahne birimi (br).
//
// Döngü: kaynak yolun sağ ucuna varınca resmin tamamı sola kaydırılır (öteleme); cepheler geçmişiyle birlikte aynen yeniden kurulur,
// geçişte resim 0,3 s sönüp belirir. Okumalar kaynak çerçevesinde, "çok uzak" gözlemcinin cephe geçiş zamanlarından ölçüldüğü için
// döngüden etkilenmez ve kararlıdır.
import { RENK, yazi, yaziGenisligi, etiket, ok, alfaRenk, sayiTR, sinirla, kesikli, yuvarlakDikdortgen } from "../anim/cizim.js";

const GEN = 640, YUK = 420;
const YOL = 230;               // yolun (ve dalga merkezlerinin) y'si
const V = 120;                 // dalga hızı, piksel/s (sahne)
const XMIN = 130, XMAX = 500, UZUN = XMAX - XMIN;   // kaynağın yolu
const XA = 592, XB = 48;       // gözlemcilerin yeri
const MAKS_YAS = 6;            // bu süreden eski cepheler çizilmez (s)
const UZAK = 1e4;              // ölçüm gözlemcisinin uzaklığı (piksel): kaynağın yanından geçmez
const BR = 10;                 // 10 piksel = 1 br
const SONUM = 0.3;             // döngü geçişinde sönme/belirme süresi (s)

const TURLER = [
  { ad: "Ses (hava)", kisa: "Ses", renk: "#2F55C4", zemin: "#EEF3FB", hiz: 340, hizEtiket: "340 m/s" },
  { ad: "Su dalgası", kisa: "Su dalgası", renk: "#0B7E87", zemin: "#E2F2F5", hiz: 0.25, hizEtiket: "0,25 m/s" },
  { ad: "Işık (elektromanyetik)", kisa: "Işık", renk: "#2F8F3A", zemin: "#F3F0FA", hiz: 3e8, hizEtiket: "3·10⁸ m/s" },
];
const HIZ_ID = ["hizSes", "hizSu", "hizIsik"];

export const ayarlar = [
  { id: "dalga", ad: "Dalga türü", tur: "secim", secenekler: TURLER.map((t) => t.ad), varsayilan: 0 },
  { id: "hizSes", ad: "Kaynak hızı", min: 0, max: 0.8, adim: 0.05, varsayilan: 0.5, birim: "m/s", carpan: 340, ondalik: 0, gorunurmu: (d) => d.dalga === 0 },
  { id: "hizSu", ad: "Kaynak hızı", min: 0, max: 0.8, adim: 0.05, varsayilan: 0.5, birim: "m/s", carpan: 0.25, ondalik: 4, gorunurmu: (d) => d.dalga === 1 },
  { id: "hizIsik", ad: "Kaynak hızı", min: 0, max: 0.8, adim: 0.05, varsayilan: 0.5, birim: "·10⁸ m/s", carpan: 3, ondalik: 2, gorunurmu: (d) => d.dalga === 2 },
  { id: "frekans", ad: "Kaynağın frekansı *f*", min: 1, max: 4, adim: 0.5, varsayilan: 2, birim: "tepe/s", ondalik: 1 },
];
export const zamanli = true;
export const formuller = ["Kaynak yaklaşırken (A) frekans artar, uzaklaşırken (B) azalır; kaynağın yaydığı frekans değişmez."];

// ---------------------------------------------------------------- Model (saf fonksiyonlar)
// p = { f: kaynak frekansı (tepe/s), oran: kaynak hızı / dalga hızı, x0: t0 anındaki kaynak x'i (piksel), t0 }
const mod = (a, b) => ((a % b) + b) % b;
const kaynakHizi = (p) => p.oran * V;                                  // piksel/s
/** Açılmış (sarmasız) kaynak konumu; te herhangi bir an (geçmiş dahil). */
const kaynakAcik = (p, te) => p.x0 + kaynakHizi(p) * (te - p.t0);
/** Kaç kez sağ uca varıp başa alındı. */
const tur = (p, t) => (p.oran > 0 ? Math.floor((kaynakAcik(p, t) - XMIN) / UZUN) : 0);
/** t anındaki resim çerçevesinde te anındaki yayım yeri (öteleme: şimdiki tur kadar). */
const yayimX = (p, te, t) => kaynakAcik(p, te) - tur(p, t) * UZUN;
const kaynakX = (p, t) => yayimX(p, t, t);

/** t anındaki cepheler (yeniden eskiye): { te, cx, yaricap, yas }. Her periyotta (1/f) bir cephe, ilk yayım te = k/f. */
function cepheler(p, t) {
  const T = 1 / p.f, sonuc = [];
  for (let k = Math.floor(t * p.f + 1e-9), n = 0; n++ < 400; k--) {   // üst sınır: t geçersizse (NaN) sonsuz döngü olmasın
    const te = k * T, yas = t - te;
    if (yas > MAKS_YAS) break;
    sonuc.push({ te, cx: yayimX(p, te, t), yaricap: V * yas, yas });
  }
  return sonuc;
}

/** Gözlemcinin algıladığı frekans (tepe/s). yon +1: A (önde), −1: B (arkada).
 *  Çok uzaktaki gözlemciden cephelerin geçiş zamanları bulunur; son 3 geçişten (2 periyot) f = 2/(t_son − t_ilk). */
function olcumFrekans(p, yon, t) {
  const T = 1 / p.f, xo = yon * UZAK, gecis = (k) => { const te = k * T; return te + Math.abs(xo - yayimX(p, te, t)) / V; };
  let k = Math.floor(t * p.f + 1e-9), n = 0;
  while (gecis(k) > t && n++ < 20000) k--;
  return 2 / (gecis(k) - gecis(k - 2));
}

/** Gözlemci yanındaki iki komşu cephe arasındaki uzaklık (yol üzerinde). yon +1: A'nın solundaki, −1: B'nin sağındaki çift.
 *  Döner { dalgaBoyu (piksel), x1, x2 (x1 < x2) }. */
function olcumDalgaBoyu(p, yon, t) {
  const liste = cepheler(p, t);                       // yeniden eskiye
  const uc = (c) => (yon > 0 ? c.cx + c.yaricap : c.cx - c.yaricap);   // yol üzerindeki cephe noktası
  const gx = yon > 0 ? XA : XB, pay = 10;
  let secilen = -1;                                   // gözlemciye pay kadar yakın, gözlemciden önceki en uzak çift
  for (let i = 0; i + 1 < liste.length; i++) {
    const e = uc(liste[i + 1]);   // çiftin gözlemciden uzak (eski) ucu da gözlemci ile kaynak arasında kalsın
    if (yon > 0 ? e <= gx - pay : e >= gx + pay) { if (secilen < 0 || (yon > 0 ? e > uc(liste[secilen + 1]) : e < uc(liste[secilen + 1]))) secilen = i; }
  }
  if (secilen < 0) secilen = 0;
  const a = uc(liste[secilen]), b = uc(liste[Math.min(secilen + 1, liste.length - 1)]);
  return { dalgaBoyu: Math.abs(a - b), x1: Math.min(a, b), x2: Math.max(a, b) };
}

/** Kaynak frekansı f ve hız oranı r için kuramsal beklenen değerler (sınama için; sahne bunları kullanmaz). */
const beklenen = (f, r) => ({ fA: f / (1 - r), fB: f / (1 + r), lamA: V / f * (1 - r), lamB: V / f * (1 + r), lam0: V / f });

export const model = {
  V, XMIN, XMAX, XA, XB, YOL, MAKS_YAS, BR,
  kaynakHizi, kaynakAcik, tur, yayimX, kaynakX, cepheler, olcumFrekans, olcumDalgaBoyu, beklenen,
  /** Yeni yapılandırma (ayar değişince): konum korunur. */
  yeniParametre: (f, oran, t, x0) => ({ f, oran: Math.min(Math.max(oran, 0), 0.8), x0: x0 ?? (oran > 0 ? XMIN : (XMIN + XMAX) / 2), t0: t }),
  /** Dalga boyuna göre renk tonu (ışıkta): yönün kosinüsü c (+1 önde → mavi, −1 arkada → kırmızı); oran 0 → yeşil. */
  ton: (c, oran) => 120 + 110 * sinirla(c * oran / 0.8, -1, 1),
};

// ---------------------------------------------------------------- Durum
function ayarlari(deger) {
  const d = sinirla(Math.round(Number.isFinite(deger.dalga) ? deger.dalga : 0), 0, 2);
  const oran = sinirla(Number.isFinite(deger[HIZ_ID[d]]) ? deger[HIZ_ID[d]] : 0.5, 0, 0.8);
  const f = sinirla(Number.isFinite(deger.frekans) ? deger.frekans : 2, 1, 4);
  return { d, oran, f };
}
function yapilandirma(durum) {
  const y = durum.yerel, { d, oran, f } = ayarlari(durum.deger), t = durum.t;
  const imza = `${d}|${oran}|${f}`;
  if (!y.p || durum.t < y.p.t0) { y.p = model.yeniParametre(f, oran, t); y.imza = imza; }
  else if (y.imza !== imza) { y.p = model.yeniParametre(f, oran, t, model.kaynakX(y.p, t)); y.imza = imza; }   // konum korunur
  return { p: y.p, d, oran, f };
}

const gercekHiz = (d, oran) => {
  if (oran === 0) return "0 m/s";
  if (d === 0) return `${sayiTR(oran * 340, 0)} m/s`;
  if (d === 1) return `${sayiTR(oran * 0.25, 4)} m/s`;
  return `${sayiTR(oran * 3, 2)}·10⁸ m/s`;
};

export function okumalar(deger, t, durum) {
  if (!durum?.yerel) return [];
  const { p, f } = yapilandirma(durum);
  return [
    { ad: "A (önde) algılanan frekans", deger: sayiTR(olcumFrekans(p, +1, durum.t), 2), birim: "tepe/s" },
    { ad: "B (arkada) algılanan frekans", deger: sayiTR(olcumFrekans(p, -1, durum.t), 2), birim: "tepe/s" },
    { ad: "A'da dalga boyu", deger: sayiTR(olcumDalgaBoyu(p, +1, durum.t).dalgaBoyu / BR, 1), birim: "br" },
    { ad: "B'de dalga boyu", deger: sayiTR(olcumDalgaBoyu(p, -1, durum.t).dalgaBoyu / BR, 1), birim: "br" },
    { ad: "Kaynağın frekansı", deger: sayiTR(f, 1), birim: "tepe/s" },
  ];
}

export function aciklama(deger) {
  const { d, oran } = ayarlari(deger);
  return `Doppler olayı, ${TURLER[d].ad}: kaynak dalga hızının yüzde ${sayiTR(oran * 100, 0)} hızıyla sağa gidiyor; önündeki A gözlemcisi daha sık, arkasındaki B gözlemcisi daha seyrek cephe algılıyor`;
}

// ---------------------------------------------------------------- Çizim
function kaynakCiz(ctx, d, x, y, t) {
  ctx.save(); ctx.lineJoin = "round";
  if (d === 0) {   // ambulans (üstten)
    yuvarlakDikdortgen(ctx, x - 25, y - 12, 50, 24, 6); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = RENK.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#C8283C"; ctx.fillRect(x - 21, y - 2.5, 30, 5);
    ctx.fillRect(x - 12.5, y - 7.5, 5, 15);      // artı
    ctx.fillStyle = "#3B5E8C"; ctx.fillRect(x + 12, y - 9, 8, 18);   // ön cam
    const yan = Math.floor(t * 4) % 2 === 0;
    ctx.fillStyle = yan ? "#D81E3A" : "#1F5FD0"; ctx.beginPath(); ctx.arc(x + 4, y, 4, 0, Math.PI * 2); ctx.fill();
  } else if (d === 1) {   // küçük tekne (üstten)
    ctx.beginPath(); ctx.moveTo(x - 26, y - 11); ctx.lineTo(x + 8, y - 12); ctx.quadraticCurveTo(x + 28, y - 6, x + 30, y); ctx.quadraticCurveTo(x + 28, y + 6, x + 8, y + 12); ctx.lineTo(x - 26, y + 11); ctx.closePath();
    ctx.fillStyle = "#B8793B"; ctx.fill(); ctx.strokeStyle = "#5C3A17"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#EAC891"; ctx.fillRect(x - 18, y - 6, 24, 12); ctx.strokeRect(x - 18, y - 6, 24, 12);
  } else {   // yıldız / gökada
    const g = ctx.createRadialGradient(x, y, 2, x, y, 30); g.addColorStop(0, "rgba(255,200,40,0.55)"); g.addColorStop(1, "rgba(255,200,40,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 === 0 ? 16 : 7; ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); }
    ctx.closePath(); ctx.fillStyle = "#F6B800"; ctx.fill(); ctx.strokeStyle = "#9A6A00"; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}

function cepheCiz(ctx, c, d, oran, alfa) {
  if (c.yaricap < 1) return;
  const yas = 1 - 0.75 * sinirla(c.yas / MAKS_YAS);
  if (d !== 2) {
    ctx.strokeStyle = alfaRenk(TURLER[d].renk, alfa * yas); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(c.cx, YOL, c.yaricap, 0, Math.PI * 2); ctx.stroke();
    return;
  }
  const N = 48;   // ışık: yöne göre renk kayması (önde mavi, arkada kırmızı); gerçekte kayma çok küçüktür
  ctx.lineWidth = 3;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * Math.PI * 2, a1 = (i + 1.15) / N * Math.PI * 2, c0 = Math.cos((a0 + a1) / 2);
    ctx.strokeStyle = `hsla(${model.ton(c0, oran).toFixed(0)},85%,42%,${(alfa * yas).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(c.cx, YOL, c.yaricap, a0, a1); ctx.stroke();
  }
}

function gozlemci(ctx, x, harf, renk) {
  ctx.beginPath(); ctx.arc(x, YOL, 17, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
  ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3; ctx.stroke();
  yazi(ctx, harf, x, YOL + 1, { boyut: 20, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
}

function cetvel(ctx, o, renk, y) {
  const { x1, x2 } = o;
  kesikli(ctx, [4, 4], () => {
    ctx.strokeStyle = alfaRenk("#2A313B", 0.5); ctx.lineWidth = 1.5;
    for (const x of [x1, x2]) { ctx.beginPath(); ctx.moveTo(x, YOL); ctx.lineTo(x, y + 8); ctx.stroke(); }
  });
  ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
  for (const x of [x1, x2]) { ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8); ctx.stroke(); }
}

export function ciz(ctx, w, h, durum) {
  const { deger } = durum, y = durum.yerel;
  const { d, oran } = ayarlari(deger);
  // Dalga türü değişince kaynak hızı kaydırıcıları aynı değeri korur.
  if (y.sonDalga !== undefined && y.sonDalga !== d) durum.ata(HIZ_ID[d], deger[HIZ_ID[y.sonDalga]]);
  y.sonDalga = d;
  const { p } = yapilandirma(durum), t = durum.t, tr = TURLER[d];
  const sx = model.kaynakX(p, t), vs = model.kaynakHizi(p);
  let alfa = 1;
  if (vs > 0) {
    alfa = sinirla((XMAX - sx) / vs / SONUM);
    if (model.tur(p, t) > 0) alfa = Math.min(alfa, sinirla((sx - XMIN) / vs / SONUM));
  }

  ctx.fillStyle = tr.zemin; ctx.fillRect(0, 0, w, h);
  // Yol ve ölçek işaretleri
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, YOL); ctx.lineTo(w, YOL); ctx.stroke();
  ctx.lineWidth = 1.5; for (let x = 0; x <= w; x += 40) { ctx.beginPath(); ctx.moveTo(x, YOL - 5); ctx.lineTo(x, YOL + 5); ctx.stroke(); }

  // Cepheler (eskiden yeniye)
  const liste = model.cepheler(p, t);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); ctx.lineCap = "butt";
  for (let i = liste.length - 1; i >= 0; i--) cepheCiz(ctx, liste[i], d, oran, alfa);
  ctx.restore();

  // Gözlemciler, cetveller, okumalar
  const fA = model.olcumFrekans(p, +1, t), fB = model.olcumFrekans(p, -1, t);
  const oA = model.olcumDalgaBoyu(p, +1, t), oB = model.olcumDalgaBoyu(p, -1, t);
  const rA = RENK.dogru, rB = RENK.uyari, CY = 296;
  ctx.globalAlpha = alfa;
  cetvel(ctx, oA, rA, CY); cetvel(ctx, oB, rB, CY);
  etiket(ctx, `λ = ${sayiTR(oA.dalgaBoyu / BR, 1)} br`, Math.min((oA.x1 + oA.x2) / 2, w - 70), CY + 34, { renk: rA, sinirW: w });
  etiket(ctx, `λ = ${sayiTR(oB.dalgaBoyu / BR, 1)} br`, Math.max((oB.x1 + oB.x2) / 2, 70), CY + 34, { renk: rB, sinirW: w });
  ctx.globalAlpha = 1;
  gozlemci(ctx, XA, "A", rA); gozlemci(ctx, XB, "B", rB);
  etiket(ctx, `${sayiTR(fA, 2)} tepe/s`, XA - 30, YOL - 62, { renk: rA, sinirW: w });
  etiket(ctx, `${sayiTR(fB, 2)} tepe/s`, XB + 30, YOL - 62, { renk: rB, sinirW: w });

  // Kaynak (soldan sağa) ve hız oku
  ctx.globalAlpha = alfa;
  kaynakCiz(ctx, d, sx, YOL, durum.azHareket ? 0 : t);
  if (oran > 0) ok(ctx, sx - 10, YOL - 36, sx + 18 + 52 * oran, YOL - 36, { renk: RENK.hiz, kalinlik: 4 });
  ctx.globalAlpha = 1;

  // Başlık satırları
  const sol = (m, yy, o) => etiket(ctx, m, 8 + (yaziGenisligi(ctx, m, 20, o.kalin ?? true) + 16) / 2, yy, o);
  sol(`${tr.ad}: dalga hızı ${tr.hizEtiket}`, 20, { renk: RENK.ink });
  sol(`Kaynak hızı: ${gercekHiz(d, oran)}`, 52, { renk: RENK.ikincil, kalin: false });
  if (d === 2) etiket(ctx, "Gerçekte renk kayması çok küçüktür; burada abartılmıştır.", w / 2, h - 18, { renk: RENK.ikincil, kalin: false, sinirW: w });
}
