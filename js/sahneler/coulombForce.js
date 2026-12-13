// `coulombForce` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): Coulomb kuvveti uzaklığa ve yüke nasıl bağlı.
// İki noktasal yük (ikisi de +, birbirini iter); her birine etkiyen kuvvet oku etki–tepki gereği eşit uzunlukta ve zıt yönlüdür.
// Ok uzunluğu kuvvetle orantılıdır (başlangıç kuvveti = birim *F*): uzaklık yarıya inince ×4, bir yük 2 katına çıkınca ×2,
// iki yük de 2 katına çıkınca ×4; son evrede *F*–*d* grafiği yükler uzaklaşırken eş zamanlı çizilir.
// Yalnızca web: Swift karşılığı yok. Hesap yok, oran var (F, F/4, F/9, F/16).
// Görünüş (Enerji ünitesi stili): yükler 3B laboratuvarda gölgeli küre (elektrik3d.js; işaret 2B üstte); oklar, uzaklık
//   göstergesi, etiketler ve F–d grafiği 2B. 3B burada yalnızca yüklerin cismidir; WebGL yoksa aynı çizim 2B.
import { yumusat, pencere, karistir, alfaRenk, yazi as yaziHam, yaziGenisligi, zenginYazi as zenginHam, ok, yuvarlakDikdortgen, kesikli, RENK } from "../anim/cizim.js";
import { etema, yukKure } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const KIRMIZI = etema.kuvvet, YUK = etema.kuzey, GRI = "#6B7482", TAM = Math.PI * 2;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: etema.yazi, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: etema.yazi, ...s });
let boyutlu = false; // bu karede yükler 3B küre olarak çizildi mi
const YY = 105; // yüklerin düşey konumu
const GX0 = 70, GY0 = 350, GYUK = 150; // grafik: eksen başı x, taban y, F = 1 yüksekliği
const gx = (d) => GX0 + S0 * d, gy = (f) => GY0 - GYUK * f;

function yuk(ctx, x, y, r) {
  if (boyutlu) { // 3B kürenin üstüne beyaz artı
    ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5);
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
    return;
  }
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(YUK, 0.14); ctx.fill();
  ctx.strokeStyle = YUK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5);
  ctx.lineCap = "round"; ctx.stroke();
}
const duz = (m) => m.replace(/\*/g, "");
/** *eğik* destekli sahne etiketi (merkez x, y). */
function zEtiket(ctx, m, x, y, { boyut = 20, renk = etema.yazi, opaklik = 1, sinirW = null } = {}) {
  if (!(opaklik > 0)) return;
  ctx.save(); ctx.globalAlpha *= yumusat(opaklik);
  const g = yaziGenisligi(ctx, duz(m), boyut, true) + 16, yy = Math.round(boyut * 1.2) + 6;
  if (sinirW != null) x = Math.min(Math.max(x, 4 + g / 2), sinirW - 4 - g / 2);
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(RENK.kagit, 0.94); ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, m, x, y, { boyut, kalin: true, renk, hiza: "center", taban: "middle" });
  ctx.restore();
}
const katsayi = (n) => (n === 1 ? "*F*" : `${n}*F*`);
const qYazi = (q) => (q > 1.5 ? "2*q*" : "*q*");
const yakinTam = (v, tol = 0.02) => (Math.abs(v - Math.round(v)) < tol ? Math.round(v) : null);

function yukKonumlari(s) {
  const S = S0 * s.d;
  const merkezX0 = 292.5 - S / 2;
  const ax = karistir(merkezX0, GX0, s.kayma);
  return { ax, bx: ax + S, ra: yukYaricapi(s.q1), rb: yukYaricapi(s.q2) };
}
function cizYukler(ctx, w, s, etiketOrani) {
  const { ax, bx, ra, rb } = yukKonumlari(s);
  const oran = kuvvetOrani(s.q1, s.q2, s.d);
  const L = okUzunlugu(oran);
  ok(ctx, ax - ra, YY, ax - ra - L, YY, { renk: KIRMIZI });
  ok(ctx, bx + rb, YY, bx + rb + L, YY, { renk: KIRMIZI });
  yuk(ctx, ax, YY, ra); yuk(ctx, bx, YY, rb);
  zEtiket(ctx, qYazi(s.q1), ax, 52, { boyut: 20 }); zEtiket(ctx, qYazi(s.q2), bx, 52, { boyut: 20 });
  // uzaklık göstergesi
  const yb = 172;
  ctx.strokeStyle = GRI; ctx.lineWidth = 2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(ax, yb); ctx.lineTo(bx, yb); ctx.moveTo(ax, yb - 7); ctx.lineTo(ax, yb + 7); ctx.moveTo(bx, yb - 7); ctx.lineTo(bx, yb + 7); ctx.stroke();
  return { ax, bx, oran, L, yb };
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const il = (ad) => kare.ilerleme(ad);
  const faz = kare.faz, p = kare.oynayanIlerleme ?? 1;
  const s = durumAd(faz, p);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const yk = yukKonumlari(s);
  boyutlu = !!lab?.ciz(ctx, g => { yukKure(g, yk.ax, YY, yk.ra, +1); yukKure(g, yk.bx, YY, yk.rb, +1); });
  const g = cizYukler(ctx, w, s);
  const dEt = faz === "graph" ? yakinTam(s.d) : null;
  const dMetin = faz === "setup" ? "*d*" : faz === "halfDistance" ? (p > 0.8 ? "*d*/2" : p < 0.25 ? "*d*" : "") : faz === "graph" ? (dEt ? (dEt === 1 ? "*d*" : `${dEt}*d*`) : "") : (faz === "doubleCharge" && p < 0.35 ? "" : "*d*");
  if (dMetin) zEtiket(ctx, dMetin, (g.ax + g.bx) / 2, g.yb, { sinirW: w });

  if (faz !== "graph") {
    // oklardaki kuvvet etiketi: evrenin son oranı oturunca
    const son = { setup: [1, 0.2, 0.7], halfDistance: [4, 0.75, 0.95], doubleCharge: [2, 0.85, 1], bothDouble: [4, 0.7, 0.9] }[faz];
    const [n, b, e] = son;
    const a = faz === "setup" ? pencere(p, 0.4, 0.8) : pencere(p, b, e);
    const ax = g.ax - R_YUK - g.L / 2, bx = g.bx + R_YUK + g.L / 2;
    zEtiket(ctx, katsayi(n), ax, 137, { opaklik: a, sinirW: w }); zEtiket(ctx, katsayi(n), bx, 137, { opaklik: a, sinirW: w });
    if (faz !== "setup") zEtiket(ctx, `kuvvet ×${n}`, w / 2, 228, { boyut: 26, renk: KIRMIZI, opaklik: a, sinirW: w });
    else zEtiket(ctx, "eşit ve zıt yönlü kuvvetler", w / 2, 228, { opaklik: a, sinirW: w });
    // özet satırları
    const satirlar = [["halfDistance", "uzaklık yarıya iner → kuvvet ×4"], ["doubleCharge", "bir yük 2 katı → kuvvet ×2"], ["bothDouble", "iki yük de 2 katı → kuvvet ×4"]];
    satirlar.forEach(([ad, m], i) => {
      const a2 = faz === ad ? pencere(p, 0.9, 1) : il(ad) >= 1 && kare.basladi(ad) && faz !== ad ? 1 : 0;
      if (a2 > 0) { ctx.save(); ctx.globalAlpha *= a2; yazi(ctx, m, w / 2, 278 + 36 * i, { hiza: "center", taban: "middle", renk: etema.ikincil }); ctx.restore(); }
    });
  } else cizGrafik(ctx, w, s, p, g);
  ctx.restore();
}

function cizGrafik(ctx, w, s, p, g) {
  const a = pencere(p, 0.04, 0.16);
  if (!(a > 0)) return;
  ctx.save(); ctx.globalAlpha *= a;
  // eksenler
  ctx.strokeStyle = etema.ikincil; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(GX0, gy(1) - 14); ctx.lineTo(GX0, GY0); ctx.lineTo(w - 24, GY0); ctx.stroke();
  zenginYazi(ctx, "*d*", w - 20, GY0 + 24, { hiza: "right", renk: etema.ikincil, taban: "middle" });
  for (let n = 1; n <= 4; n++) {
    ctx.beginPath(); ctx.moveTo(gx(n), GY0); ctx.lineTo(gx(n), GY0 + 6); ctx.stroke();
    if (n < 4) zenginYazi(ctx, n === 1 ? "*d*" : `${n}*d*`, gx(n), GY0 + 24, { hiza: "center", renk: etema.ikincil, taban: "middle" });
  }
  zenginYazi(ctx, "4*d*", gx(4), GY0 + 24, { hiza: "center", renk: etema.ikincil, taban: "middle" });
  zenginYazi(ctx, "*F*", GX0 - 22, gy(1) - 4, { hiza: "center", renk: etema.ikincil, taban: "middle" });
  // eğri: 1 → şimdiki d
  ctx.beginPath();
  for (let d = 1; d < s.d; d += 0.03) { const x = gx(d), y = gy(1 / (d * d)); if (d === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.lineTo(gx(s.d), gy(1 / (s.d * s.d)));
  ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.stroke();
  // geçilen d, 2d, 3d, 4d noktaları ve değerleri
  const degerler = ["*F*", "*F*/4", "*F*/9", "*F*/16"];
  for (let n = 1; n <= 4; n++) {
    if (s.d < n - 0.001) continue;
    const x = gx(n), y = gy(1 / (n * n));
    kesikli(ctx, [4, 5], () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, GY0); ctx.strokeStyle = alfaRenk(GRI, 0.7); ctx.lineWidth = 1.5; ctx.stroke(); });
    ctx.beginPath(); ctx.arc(x, y, 5, 0, TAM); ctx.fillStyle = KIRMIZI; ctx.fill();
    zEtiket(ctx, degerler[n - 1], x + (n === 1 ? 34 : 30), y - (n === 1 ? 0 : 22), { sinirW: w });
  }
  // imleç: yükün altından grafikteki noktaya
  const x = gx(s.d), y = gy(1 / (s.d * s.d));
  kesikli(ctx, [5, 5], () => { ctx.beginPath(); ctx.moveTo(x, g.yb + 46); ctx.lineTo(x, y); ctx.strokeStyle = alfaRenk(KIRMIZI, 0.55); ctx.lineWidth = 2; ctx.stroke(); });
  ctx.beginPath(); ctx.arc(x, y, 7.5, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

export const model = { kuvvetOrani, durumAd, grafikUzaklik, okUzunlugu };
