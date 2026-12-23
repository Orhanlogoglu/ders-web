// `coulombForce` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): Coulomb kuvveti uzaklığa ve yüke nasıl bağlı.
// İki noktasal yük (ikisi de +, birbirini iter); her birine etkiyen kuvvet oku etki–tepki gereği eşit uzunlukta ve zıt yönlüdür.
// Ok uzunluğu kuvvetle orantılıdır (başlangıç kuvveti = birim *F*): uzaklık yarıya inince ×4, bir yük 2 katına çıkınca ×2,
// iki yük de 2 katına çıkınca ×4; son evrede *F*–*d* grafiği yükler uzaklaşırken eş zamanlı çizilir.
// Yalnızca web: Swift karşılığı yok. Hesap yok, oran var (F, F/4, F/9, F/16).
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, ok, yaz, olc, saydam, alfaRenk, tebesirCiz, yukIsareti, kart, pano, disk, olcuYatay } from "../anim/teknikCizim.js";

export const fazlar = [
  { name: "setup", duration: 2.5 },
  { name: "halfDistance", duration: 4 },
  { name: "doubleCharge", duration: 5 },
  { name: "bothDouble", duration: 3.5 },
  { name: "graph", duration: 8 },
];

// ---------- Model (çizimden bağımsız) ----------
/** Coulomb kuvvetinin başlangıç değerine oranı: yükler (q₁, q₂ oranları) ile doğru, uzaklık oranının karesiyle ters orantılı. */
export const kuvvetOrani = (qOrani1, qOrani2, dOrani) => (qOrani1 * qOrani2) / (dOrani * dOrani);

const S0 = 105; // d = 1 iken yükler arası çizim uzaklığı (px)
const L0 = 44; // birim kuvvetin ok uzunluğu (px)
const R_YUK = 14; // q yükünün çizim yarıçapı
export const okUzunlugu = (oran) => L0 * oran;
export const yukYaricapi = (qOrani) => R_YUK + 6 * (qOrani - 1);

/** Grafik evresinde uzaklık: d, 2d, 3d, 4d noktalarında kısa duraklayarak 1 → 4. */
export function grafikUzaklik(p) {
  const u = pencere(p, 0.16, 0.97) * 3, k = Math.min(Math.floor(u), 2), f = u - k;
  return 1 + k + yumusat(pencere(f, 0, 0.7));
}

/** Evre adı ve ilerlemesi → {q1, q2, d, kayma}; her evre öncekinin bitmiş hâlinden sürer. kayma: sol yükün ortalanmış konumdan eksene kayması (0…1). */
export function durumAd(ad, p) {
  const e = (a, b, t) => karistir(a, b, yumusat(t));
  switch (ad) {
    case "halfDistance": return { q1: 1, q2: 1, d: e(1, 0.5, pencere(p, 0.25, 0.8)), kayma: 0 };
    case "doubleCharge": return { q1: 1, q2: e(1, 2, pencere(p, 0.5, 0.8)), d: e(0.5, 1, pencere(p, 0, 0.35)), kayma: 0 };
    case "bothDouble": return { q1: e(1, 2, pencere(p, 0.2, 0.6)), q2: 2, d: 1, kayma: 0 };
    case "graph": return { q1: e(2, 1, pencere(p, 0, 0.1)), q2: e(2, 1, pencere(p, 0, 0.1)), d: grafikUzaklik(p), kayma: yumusat(pencere(p, 0.02, 0.14)) };
    default: return { q1: 1, q2: 1, d: 1, kayma: 0 };
  }
}
export const durum = (kare) => durumAd(kare.faz, kare.oynayanIlerleme ?? 1);

// ---------- Çizim ----------
const TAM = Math.PI * 2;
const YY = 105; // yüklerin düşey konumu
const GX0 = 70, GY0 = 350, GYUK = 150; // grafik: eksen başı x, taban y, F = 1 yüksekliği
const gx = (d) => GX0 + S0 * d, gy = (f) => GY0 - GYUK * f;

const katsayi = (n) => (n === 1 ? "*F*" : `${n}*F*`);
const qYazi = (q) => (q > 1.5 ? "2*q*" : "*q*");
const yakinTam = (v, tol = 0.02) => (Math.abs(v - Math.round(v)) < tol ? Math.round(v) : null);

function yukKonumlari(s) {
  const S = S0 * s.d;
  const merkezX0 = 292.5 - S / 2;
  const ax = karistir(merkezX0, GX0, s.kayma);
  return { ax, bx: ax + S, ra: yukYaricapi(s.q1), rb: yukYaricapi(s.q2) };
}
function cizYukler(ctx, s) {
  const { ax, bx, ra, rb } = yukKonumlari(s);
  const oran = kuvvetOrani(s.q1, s.q2, s.d);
  const L = okUzunlugu(oran);
  ok(ctx, ax - ra, YY, ax - ra - L, YY, TC.kuvvet, 3.8);
  ok(ctx, bx + rb, YY, bx + rb + L, YY, TC.kuvvet, 3.8);
  yukIsareti(ctx, ax, YY, +1, ra); yukIsareti(ctx, bx, YY, +1, rb);
  kart(ctx, qYazi(s.q1), ax, 52); kart(ctx, qYazi(s.q2), bx, 52);
  // uzaklık göstergesi
  const yb = 172;
  for (const x of [ax, bx]) kalem(ctx, [[x, YY + 24], [x, yb - 8]], alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [4, 5] });
  olcuYatay(ctx, yb, ax, bx, TC.cizgi);
  return { ax, bx, oran, L, yb };
}

const OZET = [["halfDistance", "uzaklık yarıya iner → kuvvet ×4"], ["doubleCharge", "bir yük 2 katı → kuvvet ×2"], ["bothDouble", "iki yük de 2 katı → kuvvet ×4"]];
const SON = { setup: [1, 0.4, 0.8], halfDistance: [4, 0.75, 0.95], doubleCharge: [2, 0.85, 1], bothDouble: [4, 0.7, 0.9] };
/** Evrenin kuvvet etiketleri (oklarda) ve sonuç yazısı; a: saydamlık. */
function sonucYaz(ctx, w, faz, g, s, a) {
  const [n] = SON[faz];
  const ra = yukYaricapi(s.q1), rb = yukYaricapi(s.q2);
  kart(ctx, katsayi(n), g.ax - ra - g.L / 2, 137, { a, w, renk: TC.kuvvet }); kart(ctx, katsayi(n), g.bx + rb + g.L / 2, 137, { a, w, renk: TC.kuvvet });
  if (faz === "setup") kart(ctx, "eşit ve zıt yönlü kuvvetler", w / 2, 228, { a, w });
  else saydam(ctx, a, () => yaz(ctx, `kuvvet ×${n}`, w / 2, 228, { boyut: 28, ag: 800, renk: TC.kuvvet, capa: "center" }));
}

export function ciz(ctx, w, h, kare) {
  const faz = kare.faz, p = kare.oynayanIlerleme ?? 1;
  const s = durumAd(faz, p);
  zemin(ctx, w, h, acilisOrani(kare));
  const g = cizYukler(ctx, s);
  const dEt = faz === "graph" ? yakinTam(s.d) : null;
  const dMetin = faz === "setup" ? "*d*" : faz === "halfDistance" ? (p > 0.8 ? "*d*/2" : p < 0.25 ? "*d*" : "") : faz === "graph" ? (dEt ? (dEt === 1 ? "*d*" : `${dEt}*d*`) : "") : (faz === "doubleCharge" && p < 0.35 ? "" : "*d*");
  if (dMetin) kart(ctx, dMetin, (g.ax + g.bx) / 2, g.yb, { w });

  const onceki = kare.indeks > 0 ? kare.fazlar[kare.indeks - 1].name : null;
  const sonen = 1 - pencere(p, 0, faz === "graph" ? 0.08 : 0.1);
  if (onceki && SON[onceki] && sonen > 0) sonucYaz(ctx, w, onceki, g, s, sonen);
  OZET.forEach(([ad, m], i) => {
    const a = faz === "graph" ? sonen : faz === ad ? pencere(p, 0.9, 1) : kare.basladi(ad) ? 1 : 0;
    saydam(ctx, a, () => yaz(ctx, m, w / 2, 278 + 36 * i, { capa: "center", renk: TC.soluk }));
  });
  if (faz !== "graph") {
    const [, b, e] = SON[faz];
    sonucYaz(ctx, w, faz, g, s, pencere(p, b, e));
  } else cizGrafik(ctx, w, s, p, g);
}

function cizGrafik(ctx, w, s, p, g) {
  const a = pencere(p, 0.08, 0.18); // özet yazıları söndükten sonra
  if (!(a > 0)) return;
  ctx.save(); ctx.globalAlpha *= a;
  // eksenler
  ok(ctx, GX0, GY0, GX0, gy(1) - 22, TC.cizgi, 2); ok(ctx, GX0, GY0, w - 34, GY0, TC.cizgi, 2);
  yaz(ctx, "*d*", w - 18, GY0 + 24, { capa: "trailing", renk: TC.soluk });
  for (let n = 1; n <= 4; n++) {
    kalem(ctx, [[gx(n), GY0 - 4], [gx(n), GY0 + 6]], TC.cizgi, 1.6);
    yaz(ctx, n === 1 ? "*d*" : `${n}*d*`, gx(n), GY0 + 24, { capa: "center", renk: TC.soluk });
  }
  yaz(ctx, "*F*", GX0 - 24, gy(1) - 4, { capa: "center", renk: TC.kuvvet, ag: 700 });
  // eğri: 1 → şimdiki d (silik devamı: gidilecek yol)
  const egri = (son) => { const nk = []; for (let d = 1; d < son; d += 0.03) nk.push([gx(d), gy(1 / (d * d))]); nk.push([gx(son), gy(1 / (son * son))]); return nk; };
  kalem(ctx, egri(4), alfaRenk(TC.kuvvet, 0.35), 1.3, { kesik: [4, 5] });
  kalem(ctx, egri(s.d), TC.kuvvet, 3);
  // geçilen d, 2d, 3d, 4d noktaları ve değerleri
  const degerler = ["*F*", "*F*/4", "*F*/9", "*F*/16"];
  for (let n = 1; n <= 4; n++) {
    if (s.d < n - 0.001) continue;
    const x = gx(n), y = gy(1 / (n * n));
    kalem(ctx, [[x, y], [x, GY0]], alfaRenk(TC.cizgi, 0.5), 1.2, { kesik: [4, 5] });
    disk(ctx, x, y, 5, TC.kuvvet);
    kart(ctx, degerler[n - 1], x + (n === 1 ? 34 : n === 4 ? 16 : 30), y - (n === 1 ? 0 : 22), { w, renk: TC.kuvvet });
  }
  // imleç: yükün altından grafikteki noktaya
  const x = gx(s.d), y = gy(1 / (s.d * s.d));
  kalem(ctx, [[x, g.yb + 20], [x, y]], alfaRenk(TC.konum, 0.55), 1.4, { kesik: [5, 5] });
  ctx.beginPath(); ctx.arc(x, y, 7.5, 0, TAM); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, TC.konum, 2.8);
  ctx.restore();
}

export const model = { kuvvetOrani, durumAd, grafikUzaklik, okUzunlugu };
