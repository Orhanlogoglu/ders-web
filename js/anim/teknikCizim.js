// "Teknik çizim" (blueprint) görsel stili: mavi zemin, ince ızgara, beyaz çizgi, ölçü okları, kendini çizen çizgiler.
// Pilot: sahneler/fallGraphs.js (2026-12-23). Yalnızca çizim yardımcıları; fizik içermez.
import { yaz as duzYaz, olc, satirYuksekligi } from "../sahneler/_dusme.js";
import { simge } from "../richtext.js";
import { sinirla, alfaRenk, yuvarlakDikdortgen } from "./cizim.js";
export { olc, satirYuksekligi, sinirla, alfaRenk };

export const TC = {
  ust: "#15508F", alt: "#0B3566", kart: "#0D3E75", cizgi: "#EAF4FF", soluk: "#A9C8E8",
  hiz: "#6FE3FF", konum: "#FFE27A", ivme: "#FFB067", cisim: "#FFFFFF",
};
// ---------- Tebeşir dokusu ----------
// Renk yerine pütürlü desen: strokeStyle/fillStyle'a verilir. Desen tuvale sabittir, kareden kareye titremez.
const DOKU = 256, desenler = new Map();
let gurultu = null;
function gurultuYap() {
  let t = 7; const rnd = () => (t = (t * 16807) % 2147483647) / 2147483647;
  const n = 32, kaba = Float32Array.from({ length: n * n }, rnd), g = new Float32Array(DOKU * DOKU);
  for (let y = 0; y < DOKU; y++) for (let x = 0; x < DOKU; x++) {
    const u = x * n / DOKU, v = y * n / DOKU, a = u | 0, b = v | 0, p = u - a, q = v - b, k = (i, j) => kaba[(j % n) * n + (i % n)];
    const leke = (k(a, b) * (1 - p) + k(a + 1, b) * p) * (1 - q) + (k(a, b + 1) * (1 - p) + k(a + 1, b + 1) * p) * q;
    g[y * DOKU + x] = 0.62 * rnd() + 0.38 * leke;
  }
  return g;
}
/** Tebeşir deseni. tur: "cizgi" (belirgin pütür), "yazi" (okunur, hafif pütür), "toz" (çizginin çevresindeki seyrek toz). */
export function tebesir(ctx, renk, tur = "cizgi") {
  if (typeof renk !== "string") return renk;
  const m = renk.match(/^rgba\((.+),\s*([\d.]+)\)$/); // canlandırılan saydamlık önbelleği şişirmesin
  const ad = m ? `rgba(${m[1]},${(Math.round(m[2] * 20) / 20).toFixed(2)})` : renk, anahtar = tur + ad;
  let desen = desenler.get(anahtar);
  if (!desen) {
    gurultu ??= gurultuYap();
    const c = document.createElement("canvas"); c.width = c.height = DOKU;
    const x = c.getContext("2d", { willReadFrequently: true }); x.fillStyle = ad; x.fillRect(0, 0, DOKU, DOKU);
    const d = x.getImageData(0, 0, DOKU, DOKU);
    for (let i = 0; i < gurultu.length; i++) {
      const n = gurultu[i];
      d.data[i * 4 + 3] *= tur === "toz" ? (n > 0.6 ? (n - 0.6) * 1.5 : 0) : tur === "yazi" ? sinirla(1.32 - 0.75 * n) : sinirla(1.55 - 1.6 * n);
    }
    x.putImageData(d, 0, 0);
    if (desenler.size > 160) desenler.clear();
    desen = ctx.createPattern(c, "repeat"); desen.setTransform(new DOMMatrix([0.6, 0, 0, 0.6, 0, 0]));
    desenler.set(anahtar, desen);
  }
  return desen;
}
/** Etkin yolu tebeşirle çizer: çevresinde ince toz, üstünde pütürlü çizgi. */
export function tebesirCiz(ctx, renk, kal) {
  if (kal >= 1.5) { ctx.strokeStyle = tebesir(ctx, renk, "toz"); ctx.lineWidth = kal + 3.5; ctx.stroke(); }
  ctx.strokeStyle = tebesir(ctx, renk); ctx.lineWidth = kal * 1.12; ctx.stroke();
}
/** El titremesi: yalnızca konuma bağlı, zamanla değişmeyen en çok ~0,6 px sapma. */
const titre = (x, y) => 0.38 * Math.sin(x * 0.21 + y * 0.13) + 0.24 * Math.sin(x * 0.083 - y * 0.31 + 1.7);
/** Tebeşir yazısı (_dusme.js `yaz` ile aynı seçenekler). */
export const yaz = (ctx, metin, x, y, sec = {}) => duzYaz(ctx, simge(metin), x, y, { ...sec, renk: tebesir(ctx, sec.renk ?? TC.cizgi, "yazi") });

/** Oyunun üst satırdaki sonuç yazısı. Tam ekran oyunda oraya bölüm şeridi geldiği için yazı sağ kenarda gösterilir (duzen.js okur). */
/** sec.kart = { iyi, cozum, dugme, bas }: tam ekranda yazı yerine sonuç kartı açılır (bas: karttaki düğmenin işi). */
export const ustYaz = (ctx, metin, x, y, sec = {}) => { if (ctx.canvas?.dataset?.zeminsiz && sec.kart) ctx.canvas.sonucKarti = { baslik: metin, ...sec.kart }; else if (ctx.canvas?.dataset?.zeminsiz) ctx.canvas.ustYazi = { metin, renk: sec.renk ?? TC.cizgi }; else yaz(ctx, metin, x, y, sec); };

/** Oyunun alt satırdaki görev yazısı. Tam ekranda sol alttaki geri okunun sağında kalır, sığmazsa küçülür. */
export function gorevYaz(ctx, metin, w, renk) { const tam = !!ctx.canvas?.dataset?.zeminsiz, sol = tam ? 62 : 10, gen = w - 8 - sol; yaz(ctx, metin, tam ? sol + gen / 2 : w / 2, 400, { ag: 700, renk, capa: "center", boyut: 20 * Math.min(1, gen / olc(ctx, metin, 700)) }); }

/** Tam ekran oyunda kısa "Burayı sürükle" balonunun göstereceği yer (duzen.js okur; bir karede ilk çağrı geçerli). */
export function ipucuYeri(ctx, x, y, metin = "Burayı sürükle") { const c = ctx.canvas; if (!c?.dataset?.zeminsiz || c.ipucuYeri) return; const m = ctx.getTransform(); c.ipucuYeri = { x: (m.a * x + m.c * y + m.e) / c.width, y: (m.b * x + m.d * y + m.f) / c.height, metin }; }

/** Hızlanıp yavaşlayan yumuşak geçiş (beşinci derece; uçlarda hız ve ivme sıfır). */
export const akici = (t) => { t = sinirla(t); return t * t * t * (t * (6 * t - 15) + 10); };
/** a–b aralığının akıcı ilerlemesi. */
export const evre = (t, a, b) => akici((t - a) / (b - a));
export const karistir = (a, b, t) => a + (b - a) * t;

export function saydam(ctx, a, cizici) {
  if (!(a > 0.003)) return;
  ctx.save(); ctx.globalAlpha *= Math.min(a, 1); cizici(); ctx.restore();
}

/** Mavi zemin, ince/kalın ızgara, çift çerçeve. acilis: 0…1, ızgara soldan sağa çizilir. */
let hazirZemin = null; // açılış bitince zemin her karede yeniden çizilmez
export function zemin(ctx, w, h, acilis = 1, hucre = 13) {
  if (ctx.canvas?.dataset?.zeminsiz) return; // tam ekran oyun: zemin arkadaki panelde (duzen.js)
  if (acilis < 1) return zeminCiz(ctx, w, h, acilis, hucre);
  const ad = `${w}x${h}/${hucre}`;
  if (hazirZemin?.ad !== ad) {
    const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2;
    const x = c.getContext("2d"); x.scale(2, 2); zeminCiz(x, w, h, 1, hucre); hazirZemin = { ad, c };
  }
  ctx.drawImage(hazirZemin.c, 0, 0, w, h);
}
export function zeminCiz(ctx, w, h, acilis, hucre) {
  const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
  g.addColorStop(0, TC.ust); g.addColorStop(1, TC.alt);
  ctx.save();
  yuvarlakDikdortgen(ctx, 0, 0, w, h, 12); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  for (const [kat, op, kal] of [[1, 0.1, 0.6], [5, 0.2, 0.9]]) {
    ctx.beginPath();
    for (let x = hucre * kat; x < w; x += hucre * kat) { const u = h * sinirla(acilis * 2 - x / w); if (u > 0) { ctx.moveTo(x, 0); ctx.lineTo(x, u); } }
    for (let y = hucre * kat; y < h; y += hucre * kat) { const u = w * sinirla(acilis * 2 - y / h); if (u > 0) { ctx.moveTo(0, y); ctx.lineTo(u, y); } }
    ctx.strokeStyle = alfaRenk(TC.cizgi, op); ctx.lineWidth = kal; ctx.stroke();
  }
  ctx.beginPath(); ctx.rect(5, 5, w - 10, h - 10); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.55), 1.4);
  ctx.restore();
}

/** Çok parçalı çizginin ilk `oran` kadarını çizer (kalem etkisi). */
export function kalem(ctx, nk, renk, kal = 2, { oran = 1, kesik = null } = {}) {
  if (!(oran > 0) || nk.length < 2) return;
  let kalan = 0;
  for (let i = 1; i < nk.length; i++) kalan += Math.hypot(nk[i][0] - nk[i - 1][0], nk[i][1] - nk[i - 1][1]);
  kalan *= Math.min(oran, 1);
  ctx.save(); ctx.beginPath(); ctx.moveTo(...nk[0]);
  for (let i = 1; i < nk.length && kalan > 0; i++) {
    const [x0, y0] = nk[i - 1], [x1, y1] = nk[i], u = Math.hypot(x1 - x0, y1 - y0), k = u > 0 ? Math.min(kalan / u, 1) : 1;
    const adim = u > 24 && kal >= 1.4 ? Math.ceil(u * k / 12) : 1, nx = u > 0 ? -(y1 - y0) / u : 0, ny = u > 0 ? (x1 - x0) / u : 0;
    for (let j = 1; j <= adim; j++) { // uzun düz çizgi elle çizilmiş gibi hafifçe dalgalanır; uçları yerinde kalır
      const o = k * j / adim, x = x0 + (x1 - x0) * o, y = y0 + (y1 - y0) * o, w = j < adim ? titre(x, y) : 0;
      ctx.lineTo(x + nx * w, y + ny * w);
    }
    kalan -= u;
  }
  ctx.lineCap = kesik ? "butt" : "round"; ctx.lineJoin = "round";
  if (kesik) ctx.setLineDash(kesik);
  tebesirCiz(ctx, renk, kal); ctx.restore();
}

/** Dolu, ince başlı ok. Kısa oklarda baş küçülür. */
export function ok(ctx, x0, y0, x1, y1, renk, kal = 2.6) {
  const u = Math.hypot(x1 - x0, y1 - y0);
  if (u < 1.5) return;
  const b = Math.min(kal * 4.2, u * 0.6), ux = (x1 - x0) / u, uy = (y1 - y0) / u, g = b * 0.42;
  ctx.save(); ctx.fillStyle = tebesir(ctx, renk);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - ux * b * 0.8, y1 - uy * b * 0.8); tebesirCiz(ctx, renk, kal);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - ux * b - uy * g, y1 - uy * b + ux * g); ctx.lineTo(x1 - ux * b + uy * g, y1 - uy * b - ux * g); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/** Düşey ölçü çizgisi: iki uçta uzatma çizgisi ve ok. */
export function olcuDusey(ctx, x, y0, y1, renk, oran = 1, uzat = 7) {
  const orta = (y0 + y1) / 2, k = akici(oran);
  kalem(ctx, [[x - uzat, y0], [x + uzat, y0]], renk, 1.4, { oran: k }); kalem(ctx, [[x - uzat, y1], [x + uzat, y1]], renk, 1.4, { oran: k });
  ok(ctx, x, orta, x, karistir(orta, y0, k), renk, 1.8); ok(ctx, x, orta, x, karistir(orta, y1, k), renk, 1.8);
}

/** Teknik resimdeki top: beyaz kontur, merkez çizgileri. dolu: 0 hayalet … 1 gerçek cisim. */
export function top(ctx, x, y, r, dolu = 1) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = dolu >= 1 ? tebesir(ctx, TC.cisim, "yazi") : alfaRenk(TC.cisim, 0.12); ctx.fill();
  tebesirCiz(ctx, TC.cizgi, dolu >= 1 ? 2 : 1.3);
  const m = r + 3.5;
  ctx.beginPath(); ctx.moveTo(x - m, y); ctx.lineTo(x + m, y); ctx.moveTo(x, y - m); ctx.lineTo(x, y + m);
  ctx.strokeStyle = dolu >= 1 ? alfaRenk(TC.alt, 0.7) : alfaRenk(TC.cizgi, 0.5); ctx.lineWidth = 0.9; ctx.stroke();
  ctx.restore();
}

/** Yazının arkasına zemin rengi koyan etiket (çizgilerin üstünde okunur). */
export function etiket(ctx, metin, x, y, renk, capa = "center", ag = 700) {
  const g = olc(ctx, metin, ag) + 10, sy = satirYuksekligi(), sol = capa === "leading" ? x - 5 : capa === "trailing" ? x - g + 5 : x - g / 2;
  yuvarlakDikdortgen(ctx, sol, y - sy / 2, g, sy, 5); ctx.fillStyle = alfaRenk(TC.kart, 0.88); ctx.fill();
  yaz(ctx, metin, x, y, { ag, renk, capa });
}

/** Yatay ölçü çizgisi: iki uçta uzatma çizgisi ve ok. */
export function olcuYatay(ctx, y, x0, x1, renk, oran = 1, uzat = 7) {
  const orta = (x0 + x1) / 2, k = akici(oran);
  kalem(ctx, [[x0, y - uzat], [x0, y + uzat]], renk, 1.4, { oran: k }); kalem(ctx, [[x1, y - uzat], [x1, y + uzat]], renk, 1.4, { oran: k });
  ok(ctx, orta, y, karistir(orta, x0, k), y, renk, 1.8); ok(ctx, orta, y, karistir(orta, x1, k), y, renk, 1.8);
}

// ---------- Newton'ın Hareket Yasaları parçaları için ekler (2026-12-23) ----------
TC.kuvvet = "#FF9C9C"; // kuvvet oku ve yazısı

/** Taranmış blok (duvar, zemin, sabit parça). */
export function taraliBlok(ctx, x, y, w, h, kenar = true) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.fillStyle = alfaRenk(TC.kart, 0.85); ctx.fill(); ctx.clip(); ctx.beginPath();
  for (let i = -h; i < w; i += 11) { ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); }
  tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.3), 1); ctx.restore();
  if (kenar) { ctx.beginPath(); ctx.rect(x, y, w, h); tebesirCiz(ctx, TC.cizgi, 1.6); }
}

/** Beyaz konturlu kutu (cisim), içi hafif dolu. */
export function kutu(ctx, x, y, w, h, { r = 4, dolgu = alfaRenk(TC.cizgi, 0.16), renk = TC.cizgi, kal = 2 } = {}) {
  yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = dolgu; ctx.fill();
  tebesirCiz(ctx, renk, kal);
}

/** Tuval üstü düğme. r: {x, y, w, h}. */
export function dugme(ctx, r, metin, { dolu = false, renk = TC.ivme, soluk = false } = {}) {
  saydam(ctx, soluk ? 0.4 : 1, () => {
    yuvarlakDikdortgen(ctx, r.x, r.y, r.w, r.h, 8);
    ctx.fillStyle = dolu ? renk : alfaRenk(TC.kart, 0.92); ctx.fill();
    tebesirCiz(ctx, renk, 2);
    yaz(ctx, metin, r.x + r.w / 2, r.y + r.h / 2 + 1, { ag: 700, renk: dolu ? TC.alt : TC.cizgi, capa: "center" });
  });
}
export const icinde = (r, x, y, pay = 6) => x >= r.x - pay && x <= r.x + r.w + pay && y >= r.y - pay && y <= r.y + r.h + pay;

// ---------- Kuvvet ve Hareket stroboskop/düzenek sahneleri için ekler (2026-12-23) ----------
TC.surtunme = "#DDC0FF"; // sürtünme kuvveti (uygulanan kuvvetten ayrılsın diye mor)

/** _dusme.js `R` paletinin teknik çizim karşılığı. */
export const TCR = {
  mürekkep: TC.cizgi, ikincil: TC.soluk, hale: TC.alt, kagit: TC.kart,
  hiz: TC.hiz, hizKoyu: TC.hiz, ivme: TC.ivme, ivmeKoyu: TC.ivme, kuvvet: TC.kuvvet,
};

/** İlk evrede ızgaranın çizilme oranı (hareketi azaltılmış görünümde 1). */
export const acilisOrani = (kare) => (kare.indeks === 0 ? sinirla(kare.gecen / 1.2) : 1);

/** Yarı saydam, ince konturlu pano (grafik ya da fotoğraf alanı). */
export function pano(ctx, x, y, w, h, r = 8) {
  ctx.save(); yuvarlakDikdortgen(ctx, x, y, w, h, r);
  ctx.fillStyle = alfaRenk(TC.kart, 0.72); ctx.fill();
  tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.42), 1.2); ctx.restore();
}

export function disk(ctx, x, y, r, renk) {
  ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

/** Renkli teknik top. dolu: false → yalnızca kontur (stroboskop görüntüsü); vurgu 0…1: görüntü yeni alındığında parlar. */
export function bilye(ctx, x, y, r, renk = TC.cisim, { dolu = true, vurgu = 0, a = 1 } = {}) {
  saydam(ctx, a, () => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = dolu ? tebesir(ctx, renk, "yazi") : alfaRenk(renk, 0.16 + 0.5 * vurgu); ctx.fill();
    tebesirCiz(ctx, dolu ? TC.cizgi : renk, dolu ? 1.8 : 1.6);
    ctx.beginPath(); ctx.moveTo(x - r * 0.6, y); ctx.lineTo(x + r * 0.6, y); ctx.moveTo(x, y - r * 0.6); ctx.lineTo(x, y + r * 0.6);
    ctx.strokeStyle = dolu ? alfaRenk(TC.alt, 0.65) : alfaRenk(TC.cizgi, 0.45); ctx.lineWidth = 0.9; ctx.stroke();
  });
}

/** Silik yörünge: gidilecek yol ince kesikli, geçilen yol biraz daha belirgin. */
export function yorunge(ctx, tum, gecilen, renk = TC.cizgi) {
  kalem(ctx, tum, alfaRenk(renk, 0.34), 1.3, { kesik: [4, 5] });
  if (gecilen) kalem(ctx, gecilen, alfaRenk(renk, 0.6), 2);
}

/** Teknik cetvel: konturlu şerit, bölme çizgileri. ticks: [{y, major}] (`buyuk` da olur). */
export function teknikCetvel(ctx, x, y, w, h, ticks) {
  ctx.save(); yuvarlakDikdortgen(ctx, x, y, w, h, 3);
  ctx.fillStyle = alfaRenk(TC.konum, 0.14); ctx.fill(); tebesirCiz(ctx, TC.konum, 1.5);
  ctx.beginPath();
  for (const t of ticks) { ctx.moveTo(x, t.y); ctx.lineTo(x + ((t.major ?? t.buyuk) ? w * 0.6 : w * 0.34), t.y); }
  tebesirCiz(ctx, TC.konum, 1.4); ctx.restore();
}

/** Yer çizgisi ve altında tarama. */
export function yerCizgisi(ctx, x0, x1, y, derin = 9) {
  kalem(ctx, [[x0, y], [x1, y]], TC.cizgi, 1.8);
  ctx.save(); ctx.beginPath();
  for (let x = x0 + 8; x < x1; x += 11) { ctx.moveTo(x, y + 1); ctx.lineTo(x - derin * 0.8, y + 1 + derin); }
  tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.5), 1); ctx.restore();
}

// ---------- Elektrik sahneleri için ekler (2026-12-23) ----------
// Yük renkleri: artı sıcak (TC.kuvvet), eksi soğuk (TC.hiz); işaret her zaman yazılır.
export const yukRengi = (isaret) => (isaret > 0 ? TC.kuvvet : TC.hiz);
/** Yük simgesi: renkli halka içinde + ya da − işareti. */
export function yukIsareti(ctx, x, y, isaret, r = 9, a = 1) {
  saydam(ctx, a, () => {
    const c = yukRengi(isaret);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(c, r >= 12 ? 0.32 : 0.2); ctx.fill();
    tebesirCiz(ctx, c, r > 8 ? 2.2 : 1.6);
    ctx.beginPath(); ctx.moveTo(x - r * 0.52, y); ctx.lineTo(x + r * 0.52, y);
    if (isaret > 0) { ctx.moveTo(x, y - r * 0.52); ctx.lineTo(x, y + r * 0.52); }
    ctx.strokeStyle = c; ctx.lineWidth = Math.max(1.8, r * 0.18); ctx.lineCap = "round"; ctx.stroke();
  });
}
/** Saydamlıklı ve tuvalden taşmayan etiket (merkez x, y). */
export function kart(ctx, metin, x, y, { renk = TC.cizgi, a = 1, w = 585, ag = 700 } = {}) {
  if (!(a > 0.003)) return;
  const g = olc(ctx, metin, ag) + 10;
  saydam(ctx, akici(a), () => etiket(ctx, metin, Math.min(Math.max(x, 7 + g / 2), w - 7 - g / 2), y, renk, "center", ag));
}
