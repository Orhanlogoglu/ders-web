// Sabit hızlı hareket: constantVelocityMotion deneyi (FİZ.10.1.1).
// Birebir taşıma: FizikKit/Simulations/ConstantVelocityMotion/ConstantVelocityMotionExperiment.swift (model, tanım, sınıf soruları, state(at:), roadExtent)
// ve FizikDers/Simulations/ConstantVelocityMotion/ConstantVelocityMotionScene.swift (yol, cetvel, izler, araç, hız oku, konum okuması, kronometre).
// Fizik: x(t) = x₀ + v·t; Δx = v·t. Canlandırma gerçek zamanlı, süresi ölçüm anı (1–8 s).
import { RENK, yazi, zenginYazi, alfaRenk, sayiTR, ok, yaziGenisligi } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kutu, sigdir } from "../cizimYardim.js";
import { eksen } from "../../simulasyonlar/_dogrusalHareket.js";

const NS = " ";            // dar bölünmez boşluk (değer ile birim arası)
const HIZ_ARALIGI = [-8, 8];
const ZAMAN_ARALIGI = [1, 8];
const EN_AZ_YOL = 10;      // yolun gösterilen en kısa boyu (m)

export const tanim = {
  id: "constantVelocityMotion",
  baslik: "Sabit hızlı hareket",
  konular: ["g10-kuvvet-ve-hareket-sabit-hizli-hareket"],
  parametreler: [
    // İşaretli: + sağa, − sola. Sahnede hız oku yönü gösterir.
    { id: "initialVelocity", ad: "Hız", simge: "*v*", birim: "m/s", aralik: HIZ_ARALIGI, adim: 1, varsayilan: 4 },
    { id: "time", ad: "Ölçüm anı", simge: "*t*", birim: "s", aralik: ZAMAN_ARALIGI, adim: 1, varsayilan: 4 },
    { id: "initialPosition", ad: "Başlangıç konumu", simge: "*x*₀", birim: "m", aralik: [-20, 20], adim: 5, varsayilan: 0 },
  ],
  // Ölçüm hatası yalnızca cetvelden okunan konumda (%1). Yer değiştirme konumdan türetilir (hata 0).
  olculen: [
    { id: "position", ad: "Konum", simge: "*x*", birim: "m", ondalik: 1, bagilHata: 0.01 },
    { id: "displacement", ad: "Yer değiştirme", simge: "Δ*x*", birim: "m", ondalik: 1, bagilHata: 0 },
  ],
  grafikler: [
    // Konum–zaman: eğik doğru, eğim v (m/s), t = 0'daki değeri x₀.
    { x: "time", y: "position" },
    // Yer değiştirme–zaman: başlangıçtan geçen doğru, eğim v.
    { x: "time", y: "displacement", orijin: true },
    // Konum–hız (aynı t): doğru, eğim t (s), kesişim x₀.
    { x: "initialVelocity", y: "position" },
  ],
  sorular: [
    {
      tahmin: "Aracın hızını 2 katına çıkarırsak aynı sürede aldığı yol nasıl değişir?",
      dene: `*x*₀ = 0 ve *t* = 4${NS}s olsun. Önce *v* = 3${NS}m/s, sonra *v* = 6${NS}m/s ile ölçüm alın; ardından hızı 1${NS}m/s'den 8${NS}m/s'ye kadar değiştirip *x*–*v* grafiğini çizin.`,
      acikla: `Alınan yol da 2 katına çıkar: 4${NS}s'de 3${NS}m/s hızla giden araç 12${NS}m, 6${NS}m/s hızla giden araç 24${NS}m yol alır. *x*–*v* grafiği başlangıç noktasından geçen bir doğrudur: aynı sürede yer değiştirme hızla doğru orantılıdır (Δ*x* = *v*·Δ*t*).`,
    },
    {
      tahmin: "Aracın konum–zaman grafiğinin eğimi hangi büyüklüğü verir?",
      dene: `*v* = 5${NS}m/s ve *x*₀ = −10${NS}m olsun. *t*'yi 1${NS}s'den 8${NS}s'ye kadar değiştirerek ölçüm alın, *x*–*t* grafiğini çizin ve doğrunun eğimini okuyun.`,
      acikla: `Noktalar eğik bir doğru üzerindedir ve eğim 5${NS}m/s'dir: konum–zaman grafiğinin eğimi hızı verir. Araç eşit zamanlarda eşit yer değiştirme yapar; yoldaki izler eşit aralıklıdır. Doğru uzatılırsa *t* = 0'da −10${NS}m'yi, başlangıç konumunu gösterir: *x* = *x*₀ + *v*·*t*.`,
    },
    {
      tahmin: "Araç ters yönde (sola doğru) giderse konum–zaman grafiği nasıl görünür?",
      dene: `*v* = −4${NS}m/s ve *x*₀ = 20${NS}m olsun. *t*'yi 1${NS}s'den 8${NS}s'ye kadar değiştirerek ölçüm alın ve *x*–*t* grafiğini çizin.`,
      acikla: `Konum zamanla azalır: grafik aşağı doğru inen bir doğrudur ve eğimi −4${NS}m/s'dir. Eksi işaret hızın yönünü gösterir; aracın sürati 4${NS}m/s'dir. Araç 5. saniyede *x* = 0 noktasından geçer, sonra konumu eksi olur.`,
    },
    {
      tahmin: "Başlangıç konumunu değiştirirsek aracın aynı sürede yaptığı yer değiştirme değişir mi?",
      dene: `*v* = 3${NS}m/s olsun. Önce *x*₀ = 0, sonra *x*₀ = 15${NS}m ile *t* = 2, 4, 6 ve 8${NS}s'de ölçüm alın. *x* ve Δ*x* sütunlarını karşılaştırın; Δ*x*–*t* grafiğini çizin.`,
      acikla: `Konumlar 15${NS}m büyür ama aynı sürelerdeki yer değiştirmeler aynı kalır. Δ*x*–*t* grafiğinde bütün noktalar başlangıç noktasından geçen, eğimi 3${NS}m/s olan tek bir doğru üzerindedir: yer değiştirme başlangıç konumuna bağlı değildir, Δ*x* = *v*·Δ*t*.`,
    },
  ],
};

// ---- Model (ConstantVelocityMotionExperiment.Setup) ----

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Ayarlardan düzenek: aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const v = a.initialVelocity, sure = a.time, x0 = a.initialPosition;
  const konum = (t) => x0 + v * sinir(Number.isFinite(t) ? t : 0, 0, sure);
  return {
    hiz: v, sure, x0, konum,
    sonKonum: konum(sure),
    yerDegistirme: v * sure,
    /** t saniyeye kadar her tam saniyedeki konumlar (yoldaki izler; 0. saniye dahil). */
    izler(t) {
      if (!Number.isFinite(t) || t < 0) return [];
      const son = Math.floor(sinir(t, 0, sure) + 1e-9);
      return Array.from({ length: Math.max(son, 0) + 1 }, (_, i) => konum(i));
    },
  };
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { position: k.sonKonum, displacement: k.yerDegistirme };
}

/** Türetilmiş büyüklük, öğrencinin hesabıyla: Δx = x − x₀, tablodaki (hatalı, yuvarlanmış) konumdan. */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  const x = degerler.position;
  if (!Number.isFinite(x)) return r;
  r.displacement = x - kurulum(ayar).x0;
  return r;
}

/** Canlandırma süresi (s): ölçüm anı, gerçek zamanlı (1–8 s). */
export function sure(ayar) { return kurulum(ayar).sure; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0 başlangıç, ölçüm anı ve sonrası son durum. */
export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, k.sure) : 0;
  return { zaman: t, konum: k.konum(t), hiz: k.hiz, bitti: t >= k.sure - 1e-9 };
}

/** Sahnedeki yolun kapsadığı konumlar (m): başlangıç, 0 noktası ve en uzun ölçüm anında varılan yer; en az 10 m. */
export function yolAraligi(ayar) {
  const k = kurulum(ayar);
  const uzak = k.x0 + k.hiz * ZAMAN_ARALIGI[1];
  let alt = Math.min(0, k.x0, uzak), ust = Math.max(0, k.x0, uzak);
  if (ust - alt < EN_AZ_YOL) { if (k.hiz < 0) alt = ust - EN_AZ_YOL; else ust = alt + EN_AZ_YOL; }
  return [alt, ust];
}

// ---- Sahne (ConstantVelocityMotionScene) ----
// Üstte kronometre, ortada yol + cetvel + araç + okumalar, altta açıklama satırı.

const OKUMA_ONDALIK = 1;

/** Metin genişliği (yıldızlar yazılmaz). */
const genislik = (ctx, s, boyut, kalin) => yaziGenisligi(ctx, s.replace(/\*/g, ""), boyut, kalin);

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar), d = durum(ayar, zaman ?? 0);
  const basladi = zaman !== null, bitti = basladi && d.bitti;
  const okunan = bitti ? (okuma?.position ?? null) : null;
  const gecen = basladi ? d.zaman : 0;

  // Kronometre kutusu.
  const kutuW = Math.min(280, w), kutuH = 74;
  kutu(ctx, 0, 0, kutuW, kutuH, bitti ? RENK.vurgu : null);
  yazi(ctx, "Kronometre", 14, 10, { boyut: 20, renk: RENK.ikincil, taban: "top" });
  const t1 = `*t* = ${sayiTR(gecen, 2)}${NS}s`;
  const b1 = sigdir(ctx, t1, kutuW - 28, 28, true);
  zenginYazi(ctx, t1, 14, 38, { boyut: b1, kalin: true, renk: bitti ? RENK.vurgu : RENK.yazi, taban: "top" });

  // Alt satır.
  const altY = h - 26;
  ctx.fillStyle = RENK.yazi; ctx.beginPath(); ctx.arc(6, altY + 12, 6, 0, Math.PI * 2); ctx.fill();
  yazi(ctx, "Her saniyenin izi", 20, altY + 12, { boyut: 20, renk: RENK.ikincil, taban: "middle" });
  yazi(ctx, "Sağ +, sol −", w, altY + 12, { boyut: 20, renk: RENK.ikincil, hiza: "right", taban: "middle" });

  // Yol bölgesi.
  const ay = kutuH + 6;
  ctx.save();
  ctx.translate(0, ay);
  yol(ctx, w, altY - 4 - ay, k, d, basladi, bitti, okunan);
  ctx.restore();
}

function yol(ctx, w, h, k, d, basladi, bitti, okunan) {
  const [alt, ust] = yolAraligi(ayarDeger(k));
  const cetvel = cetvelKur(alt, ust);
  const bayrakMetin = !basladi ? `*x*₀ = ${sayiTR(k.x0, OKUMA_ONDALIK)}${NS}m`
    : !bitti ? `*x* = ${sayiTR(d.konum, OKUMA_ONDALIK)}${NS}m`
    : `*x* = ${okunan === null ? "…" : `${sayiTR(okunan, OKUMA_ONDALIK)}${NS}m`}`;
  const vurgulu = okunan !== null;
  const etiketH = 24, bayrakBoyut = 24;
  const bayrakH = bayrakBoyut + 12 + 6;
  const bayrakUst = h - bayrakH - 2;
  const yolH = 10, buyukCentik = 12;
  const yolY = Math.max(bayrakUst - 10 - etiketH - buyukCentik - 4 - yolH, 70);
  const cetvelY = yolY + yolH;

  const aracUz = Math.min(Math.max(w * 0.13, 56), 110);
  const ic = aracUz / 2 + 8;
  const [d0, d1] = cetvel.alan, haritaGen = Math.max(w - 2 * ic, 10);
  const sx = (x) => ic + haritaGen * (d1 - d0 > 0 ? (x - d0) / (d1 - d0) : 0);
  const birimPx = haritaGen / (d1 - d0);

  // Yol şeridi.
  yuvarlak(ctx, 0, yolY, w, yolH, 5, RENK.cizgi);

  // Cetvel: küçük ve büyük çentikler; büyük çentiklerde etiket (üst üste binen atlanır).
  const kucukGoster = birimPx * cetvel.kucukAdim >= 5;
  let sonBitis = -Infinity;
  for (let i = cetvel.ilk; i <= cetvel.son; i++) {
    const buyuk = i % cetvel.bolum === 0;
    if (!buyuk && !kucukGoster) continue;
    const deger = i * cetvel.kucukAdim, x = sx(deger);
    ctx.strokeStyle = RENK.ikincil; ctx.lineWidth = buyuk ? 2 : 1; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.moveTo(x, cetvelY); ctx.lineTo(x, cetvelY + (buyuk ? buyukCentik : 6)); ctx.stroke();
    if (!buyuk) continue;
    const metin = `${sayiTR(Math.round(deger * 1e9) / 1e9, 1)}${NS}m`;
    const gen = genislik(ctx, metin, 20, false);
    const bas = Math.min(Math.max(x - gen / 2, 0), w - gen);
    if (bas < sonBitis + 8) continue;
    yazi(ctx, metin, bas, cetvelY + buyukCentik + 2, { boyut: 20, renk: RENK.ikincil, taban: "top" });
    sonBitis = bas + gen;
  }

  // Her saniyenin izi.
  if (basladi) for (const iz of k.izler(d.zaman)) {
    ctx.fillStyle = RENK.yazi; ctx.beginPath(); ctx.arc(sx(iz), yolY + 5, 5, 0, Math.PI * 2); ctx.fill();
  }

  // Araç ölçüleri (serbest moddaki çizimin oranları).
  const aracX = sx(d.konum);
  const yon = d.hiz < -1e-9 ? -1 : 1;
  const tekerR = aracUz * 0.115, govdeH = aracUz * 0.27;
  const govdeX = aracX - aracUz / 2, govdeY = yolY - tekerR * 0.7 - govdeH;
  const kabinUst = govdeY - aracUz * 0.23;

  // Aracın ortasından konum okumasına inen kesik çizgi.
  ctx.strokeStyle = alfaRenk(RENK.yazi, 0.6); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(aracX, govdeY + govdeH); ctx.lineTo(aracX, bayrakUst); ctx.stroke();
  ctx.setLineDash([]);

  // Araç: kabin, gövde, far, tekerlekler.
  ctx.beginPath();
  ctx.moveTo(aracX - yon * aracUz * 0.34, govdeY); ctx.lineTo(aracX - yon * aracUz * 0.24, kabinUst);
  ctx.lineTo(aracX + yon * aracUz * 0.04, kabinUst); ctx.lineTo(aracX + yon * aracUz * 0.18, govdeY); ctx.closePath();
  ctx.fillStyle = RENK.yuzey; ctx.fill();
  ctx.strokeStyle = RENK.yazi; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  yuvarlak(ctx, govdeX, govdeY, aracUz, govdeH, govdeH * 0.38, RENK.hareketKuvvet);
  ctx.strokeStyle = RENK.yazi; ctx.lineWidth = 2.5; ctx.stroke();
  const farR = aracUz * 0.05, farX = aracX + yon * (aracUz / 2 - aracUz * 0.09), farY = govdeY + govdeH * 0.35;
  ctx.fillStyle = RENK.yuzey; ctx.beginPath(); ctx.arc(farX, farY, farR, 0, Math.PI * 2); ctx.fill();
  for (const kayma of [-0.3, 0.3]) {
    const cx = aracX + kayma * aracUz, cy = yolY - tekerR;
    ctx.fillStyle = RENK.yazi; ctx.beginPath(); ctx.arc(cx, cy, tekerR, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = RENK.yuzey; ctx.beginPath(); ctx.arc(cx, cy, tekerR * 0.36, 0, Math.PI * 2); ctx.fill();
  }

  // Hız oku: aracın ortasından yatay; uç ve ad çizimden taşmaz. En uzun ok 8 m/s.
  const pay = sinir(d.hiz / Math.max(Math.abs(HIZ_ARALIGI[0]), Math.abs(HIZ_ARALIGI[1])), -1, 1);
  if (Math.abs(pay) > 1e-9) {
    const enUzun = Math.min(Math.max(w * 0.28, 70), 180);
    const okY = Math.max(kabinUst - 18, 16);
    const yonOk = pay > 0 ? 1 : -1;
    const adGen = genislik(ctx, "v", 24, true);
    const bos = yonOk > 0 ? w - aracX - adGen - 12 : aracX - adGen - 12;
    const uz = Math.min(Math.max(enUzun * Math.abs(pay), 14), bos);
    if (uz >= 8) {
      const uc = aracX + yonOk * uz;
      ok(ctx, aracX, okY, uc, okY, { renk: RENK.hiz, kalinlik: 4 });
      zenginYazi(ctx, "v", uc + yonOk * 6, okY, { boyut: 24, kalin: true, renk: RENK.hiz, hiza: yonOk > 0 ? "left" : "right", taban: "middle" });
    }
  }

  // Konum okuması: kesik çizginin ucunda, çizimin içinde kalır.
  const bayrakGen = genislik(ctx, bayrakMetin, bayrakBoyut, true) + 24;
  const bayrakX = Math.min(Math.max(aracX - bayrakGen / 2, 2), Math.max(w - bayrakGen - 2, 2));
  yuvarlak(ctx, bayrakX, bayrakUst, bayrakGen, bayrakH, 10, RENK.yuzey);
  ctx.strokeStyle = vurgulu ? RENK.vurgu : RENK.cizgi; ctx.lineWidth = vurgulu ? 3 : 2; ctx.stroke();
  zenginYazi(ctx, bayrakMetin, bayrakX + bayrakGen / 2, bayrakUst + bayrakH / 2, { boyut: bayrakBoyut, kalin: true, renk: vurgulu ? RENK.vurgu : RENK.yazi, hiza: "center", taban: "middle" });
}

/** yolAraligi ayar sözlüğü bekler; kurulum nesnesinden aynı değerleri yeniden kurar. */
function ayarDeger(k) { return { initialVelocity: k.hiz, time: k.sure, initialPosition: k.x0 }; }

/** MotionExperimentDrawing.Ruler: çizilen aralık ve bölmeler (büyük bölme 1, 2, 2,5 ya da 5 × 10ⁿ; küçük bölme 1/5, 2'li bölmede 1/4). */
function cetvelKur(alt, ust) {
  const lo = Number.isFinite(alt) ? alt : 0;
  const hi = Number.isFinite(ust) ? Math.max(ust, lo + 1) : lo + 1;
  const bosluk = Math.max((hi - lo) * 0.04, 0.5);
  const alan = [lo - bosluk, hi + bosluk];
  const { bolmeler } = eksen(lo, hi, 5);
  const buyuk = bolmeler.length > 1 ? bolmeler[1] - bolmeler[0] : 1;
  const mantis = buyuk / Math.pow(10, Math.floor(Math.log10(buyuk)));
  const bolum = Math.abs(mantis - 2) < 1e-6 ? 4 : 5;
  const kucukAdim = buyuk / bolum;
  const ilk = Math.ceil(alan[0] / kucukAdim), son = Math.floor(alan[1] / kucukAdim);
  const gecerli = son >= ilk && son - ilk <= 400;
  return { alan, kucukAdim, bolum, ilk: gecerli ? ilk : 1, son: gecerli ? son : 0 };
}

function yuvarlak(ctx, x, y, w, h, r, dolgu) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  ctx.fillStyle = dolgu; ctx.fill();
}
