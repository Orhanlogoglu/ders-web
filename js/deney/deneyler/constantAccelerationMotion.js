// Sabit ivmeli hareket: constantAccelerationMotion deneyi (FİZ.10.1.3).
// Birebir taşıma: FizikKit/Simulations/ConstantAccelerationMotion/ConstantAccelerationMotionExperiment.swift (model, tanım, sınıf soruları, state(at:), roadExtent)
// ve FizikDers/Simulations/ConstantAccelerationMotion/ConstantAccelerationMotionScene.swift + ortak MotionExperimentRoad (ConstantVelocityMotionScene.swift):
// yol, cetvel, izler, araç (yüzü gittiği yöne döner), hız (mavi) ve ivme (turuncu) okları, kronometre, hız göstergesi, konum okuması.
// Fizik (LinearMotion, başlangıç konumu 0): x = v₀·t + ½·a·t²; v = v₀ + a·t. Canlandırma gerçek zamanlı, süresi ölçüm anı (1–8 s).
import { RENK, yazi, zenginYazi, alfaRenk, sayiTR, ok, yaziGenisligi } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kutu, sigdir } from "../cizimYardim.js";
import { eksen } from "../../simulasyonlar/_dogrusalHareket.js";

const NS = "\u202f";            // dar bölünmez boşluk (değer ile birim arası)
const HIZ_ARALIGI = [-8, 8];
const IVME_ARALIGI = [-2, 2];
const ZAMAN_ARALIGI = [1, 8];
const EN_AZ_YOL = 10;      // yolun gösterilen en kısa boyu (m)
const EN_KISA_OK = 14;     // sıfırdan büyük değerdeki okun en kısa boyu (px)
const OKUMA_ONDALIK = 2;

export const tanim = {
  id: "constantAccelerationMotion",
  baslik: "Sabit ivmeli hareket",
  konular: ["g10-kuvvet-ve-hareket-bir-boyutta-sabit-ivmeli-hareket"],
  parametreler: [
    // İşaretli: + sağa, − sola. Sahnede oklar yönü gösterir.
    { id: "initialVelocity", ad: "İlk hız", simge: "*v*₀", birim: "m/s", aralik: HIZ_ARALIGI, adim: 1, varsayilan: 2 },
    { id: "acceleration", ad: "İvme", simge: "*a*", birim: "m/s²", aralik: IVME_ARALIGI, adim: 0.5, varsayilan: 1 },
    { id: "time", ad: "Ölçüm anı", simge: "*t*", birim: "s", aralik: ZAMAN_ARALIGI, adim: 1, varsayilan: 4 },
  ],
  // Ölçüm hatası doğrudan okunan iki büyüklükte: cetvelin konumu ve hız göstergesinin hızı (%1).
  // İki basamak: ½·a·t² 0,25 m'nin katıdır, yuvarlanınca kaybolmasın.
  olculen: [
    { id: "position", ad: "Konum", simge: "*x*", birim: "m", ondalik: 2, bagilHata: 0.01 },
    { id: "velocity", ad: "Hız", simge: "*v*", birim: "m/s", ondalik: 2, bagilHata: 0.01 },
  ],
  grafikler: [
    // Hız–zaman: eğik doğru, eğim a (m/s²), t = 0'daki değeri v₀.
    { x: "time", y: "velocity" },
    // Konum–zaman²: v₀ = 0 iken başlangıçtan geçen doğru, eğim a/2 (m/s²).
    { x: "time", y: "position", xDonusum: "kare" },
    // Konum–zaman: eğri (karşılaştırma için; en uygun doğru noktalara uymaz).
    { x: "time", y: "position" },
  ],
  sorular: [
    {
      tahmin: "Durgun hâlden harekete başlayan aracın ölçüm anını 2 katına çıkarırsak hızı ve aldığı yol kaç katına çıkar?",
      dene: `*v*₀ = 0 ve *a* = 2${NS}m/s² olsun. *t* = 2${NS}s ve *t* = 4${NS}s için ölçüm alın; sonra *t*'yi 1${NS}s'den 8${NS}s'ye kadar değiştirip *v*–*t* ve *x*–*t*² grafiklerini çizin.`,
      acikla: `Hız 2 katına (4${NS}m/s'den 8${NS}m/s'ye), alınan yol 4 katına (4${NS}m'den 16${NS}m'ye) çıkar. *v*–*t* grafiği başlangıç noktasından geçen bir doğrudur. *x*–*t*² grafiği de bir doğrudur; eğimi ivmenin yarısı, 1${NS}m/s²'dir. Araç her saniye bir öncekinden daha çok yol alır: yoldaki izlerin arası açılır.`,
    },
    {
      tahmin: "Hız–zaman grafiğinin eğimi ve grafiğin altındaki alan hangi büyüklükleri verir?",
      dene: `*v*₀ = 2${NS}m/s ve *a* = 1,5${NS}m/s² olsun. *t*'yi 1${NS}s'den 8${NS}s'ye kadar değiştirerek ölçüm alın ve *v*–*t* grafiğini çizin. *t* = 4${NS}s'deki konumu, grafiğin 0–4${NS}s arasındaki yamuğunun alanıyla karşılaştırın.`,
      acikla: `Eğim 1,5${NS}m/s², aracın ivmesidir: hız her saniye 1,5${NS}m/s artar. Doğru uzatılırsa *t* = 0'da 2${NS}m/s'yi, ilk hızı gösterir. 0–4${NS}s arasındaki yamuğun alanı (2${NS}m/s + 8${NS}m/s)·4${NS}s / 2 = 20${NS}m'dir; tablodaki konum da 20${NS}m'dir: hız–zaman grafiğinin altındaki alan yer değiştirmeyi verir.`,
    },
    {
      tahmin: "Araç + yönde giderken ivmesi − yönde olursa ne olur?",
      dene: `*v*₀ = 6${NS}m/s ve *a* = −2${NS}m/s² olsun. *t*'yi 1${NS}s'den 8${NS}s'ye kadar değiştirerek ölçüm alın; *v* ve *x* sütunlarını inceleyin, *v*–*t* grafiğini çizin.`,
      acikla: `Hız ile ivme zıt yönde olduğu için araç yavaşlar: 3. saniyede durur (*v* = 0) ve 9${NS}m'de yön değiştirir. Sonra hız da ivme de − yönde olur; araç geri yönde hızlanır ve 6. saniyede başladığı yere döner. *v*–*t* grafiği eğimi −2${NS}m/s² olan tek bir doğrudur: ivme baştan sona aynıdır, ivmenin işareti tek başına yavaşlamayı göstermez.`,
    },
    {
      tahmin: "Sabit ivmeyle hızlanan aracın konum–zaman grafiği bir doğru mu olur, eğri mi?",
      dene: `*v*₀ = 0 ve *a* = 1${NS}m/s² olsun. *t*'yi 1${NS}s'den 8${NS}s'ye kadar değiştirerek ölçüm alın; önce *x*–*t*, sonra *x*–*t*² grafiğini çizin.`,
      acikla: `*x*–*t* grafiği bir eğridir: noktalar tek bir doğru üzerinde değildir, uçtakiler en uygun doğrunun üstünde, ortadakiler altında kalır. Eğrinin eğimi, yani hız, giderek artar. *x*–*t*² grafiğinde ise noktalar başlangıç noktasından geçen bir doğru üzerindedir; eğimi 0,5${NS}m/s²'dir.`,
    },
  ],
};

// ---- Model (ConstantAccelerationMotionExperiment.Setup; fizik LinearMotion) ----

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Dönüş anı (0 < t < sure) ya da null (LinearMotion.turningTime). */
const donusZamani = (v0, a, sure) => {
  if (a === 0) return null;
  const t = -v0 / a;
  return t > 1e-9 && t < sure - 1e-9 ? t : null;
};

/** Ayarlardan düzenek: aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const s = ayarSik(tanim, ayar);
  const v0 = s.initialVelocity, a = s.acceleration, sure = s.time;
  const konum = (t) => { t = sinir(Number.isFinite(t) ? t : 0, 0, sure); return v0 * t + 0.5 * a * t * t; };
  const hiz = (t) => v0 + a * sinir(Number.isFinite(t) ? t : 0, 0, sure);
  return {
    v0, a, sure, konum, hiz,
    sonKonum: konum(sure), sonHiz: hiz(sure),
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
  return { position: k.sonKonum, velocity: k.sonHiz };
}

/** Canlandırma süresi (s): ölçüm anı, gerçek zamanlı (1–8 s). */
export function sure(ayar) { return kurulum(ayar).sure; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0 başlangıç, ölçüm anı ve sonrası son durum. */
export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, k.sure) : 0;
  return { zaman: t, konum: k.konum(t), hiz: k.hiz(t), ivme: k.a, bitti: t >= k.sure - 1e-9 };
}

/** Sahnedeki yolun kapsadığı konumlar (m): 0, dönüş noktası ve en uzun ölçüm anına (8 s) kadar bütün konumlar; en az 10 m. */
export function yolAraligi(ayar) {
  const k = kurulum(ayar);
  const son = ZAMAN_ARALIGI[1];
  const degerler = [0, k.v0 * son + 0.5 * k.a * son * son];
  const d = donusZamani(k.v0, k.a, son);
  if (d !== null) degerler.push(k.v0 * d + 0.5 * k.a * d * d);
  let alt = Math.min(...degerler), ust = Math.max(...degerler);
  if (ust - alt < EN_AZ_YOL) {
    const sola = k.v0 < 0 || (k.v0 === 0 && k.a < 0);
    if (sola) alt = ust - EN_AZ_YOL; else ust = alt + EN_AZ_YOL;
  }
  return [alt, ust];
}

// ---- Sahne (ConstantAccelerationMotionScene + MotionExperimentRoad) ----
// Üstte kronometre ve hız göstergesi, ortada yol + cetvel + araç + oklar + okuma, altta açıklama satırı.

/** Metin genişliği (yıldızlar yazılmaz). */
const genislik = (ctx, s, boyut, kalin) => yaziGenisligi(ctx, s.replace(/\*/g, ""), boyut, kalin);
const birimli = (v, birim, basamak) => `${sayiTR(v, basamak)}${NS}${birim}`;

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar), d = durum(ayar, zaman ?? 0);
  const basladi = zaman !== null, bitti = basladi && d.bitti;
  const okunanKonum = bitti ? (okuma?.position ?? null) : null;
  const okunanHiz = bitti ? (okuma?.velocity ?? null) : null;
  const gecen = basladi ? d.zaman : 0;

  // Göstergeler: kronometre ve hız göstergesi yan yana.
  const aralik = 12, kutuW = (w - aralik) / 2, kutuH = 74;
  const gosterge = (x, baslik, metin, vurgulu) => {
    kutu(ctx, x, 0, kutuW, kutuH, vurgulu ? RENK.vurgu : null);
    yazi(ctx, baslik, x + 14, 10, { boyut: 20, renk: RENK.ikincil, taban: "top" });
    const b = sigdir(ctx, metin, kutuW - 28, 28, true);
    zenginYazi(ctx, metin, x + 14, 38, { boyut: b, kalin: true, renk: vurgulu ? RENK.vurgu : RENK.yazi, taban: "top" });
  };
  gosterge(0, "Kronometre", `*t* = ${birimli(gecen, "s", 2)}`, bitti);
  const hizMetni = !basladi ? "—" : !bitti ? birimli(d.hiz, "m/s", OKUMA_ONDALIK)
    : okunanHiz === null ? "…" : birimli(okunanHiz, "m/s", OKUMA_ONDALIK);
  gosterge(kutuW + aralik, "Hız göstergesi", `*v* = ${hizMetni}`, okunanHiz !== null);

  // Alt satır.
  const altY = h - 26;
  ctx.fillStyle = RENK.yazi; ctx.beginPath(); ctx.arc(6, altY + 12, 6, 0, Math.PI * 2); ctx.fill();
  yazi(ctx, "Her saniyenin izi", 20, altY + 12, { boyut: 20, renk: RENK.ikincil, taban: "middle" });
  yazi(ctx, "Sağ +, sol −", w, altY + 12, { boyut: 20, renk: RENK.ikincil, hiza: "right", taban: "middle" });

  // Yol bölgesi.
  const ay = kutuH + 6;
  ctx.save();
  ctx.translate(0, ay);
  yol(ctx, w, altY - 4 - ay, k, d, basladi, bitti, okunanKonum, ayar);
  ctx.restore();
}

function yol(ctx, w, h, k, d, basladi, bitti, okunan, ayar) {
  const [alt, ust] = yolAraligi(ayar);
  const cetvel = cetvelKur(alt, ust);
  const bayrakMetin = !basladi ? `*x*₀ = ${birimli(0, "m", OKUMA_ONDALIK)}`
    : !bitti ? `*x* = ${birimli(d.konum, "m", OKUMA_ONDALIK)}`
    : `*x* = ${okunan === null ? "…" : birimli(okunan, "m", OKUMA_ONDALIK)}`;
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
  const yon = d.hiz < -1e-9 || (Math.abs(d.hiz) <= 1e-9 && d.ivme < 0) ? -1 : 1;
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

  // Oklar aracın ortasından yatay; altta hız, üstte ivme. En uzun hız oku bu ayarın 8 s'deki en büyük hızıdır, en uzun ivme oku 2 m/s².
  const hizOlcegi = Math.max(Math.abs(k.v0), Math.abs(k.v0 + k.a * ZAMAN_ARALIGI[1]), 1);
  const ivmeOlcegi = Math.max(Math.abs(IVME_ARALIGI[0]), Math.abs(IVME_ARALIGI[1]));
  const enUzun = Math.min(Math.max(w * 0.28, 70), 180);
  const hizY = Math.max(kabinUst - 18, 14);
  const oklar = [
    { pay: sinir(d.hiz / hizOlcegi, -1, 1), renk: RENK.hiz, ad: basladi ? "v" : "v₀", y: hizY },
    { pay: sinir(d.ivme / ivmeOlcegi, -1, 1), renk: RENK.uyari, ad: "a", y: Math.max(hizY - 34, 14) },
  ];
  for (const o of oklar) {
    if (!(Math.abs(o.pay) > 1e-9)) continue;
    const yonOk = o.pay > 0 ? 1 : -1;
    const adGen = genislik(ctx, o.ad, 24, true);
    const bos = yonOk > 0 ? w - aracX - adGen - 12 : aracX - adGen - 12;
    const uz = Math.min(Math.max(enUzun * Math.abs(o.pay), EN_KISA_OK), bos);
    if (uz < 8) continue;
    const uc = aracX + yonOk * uz;
    ok(ctx, aracX, o.y, uc, o.y, { renk: o.renk, kalinlik: 4 });
    zenginYazi(ctx, o.ad, uc + yonOk * 6, o.y, { boyut: 24, kalin: true, renk: o.renk, hiza: yonOk > 0 ? "left" : "right", taban: "middle" });
  }

  // Konum okuması: kesik çizginin ucunda, çizimin içinde kalır.
  const bayrakGen = genislik(ctx, bayrakMetin, bayrakBoyut, true) + 24;
  const bayrakX = Math.min(Math.max(aracX - bayrakGen / 2, 2), Math.max(w - bayrakGen - 2, 2));
  yuvarlak(ctx, bayrakX, bayrakUst, bayrakGen, bayrakH, 10, RENK.yuzey);
  ctx.strokeStyle = vurgulu ? RENK.vurgu : RENK.cizgi; ctx.lineWidth = vurgulu ? 3 : 2; ctx.stroke();
  zenginYazi(ctx, bayrakMetin, bayrakX + bayrakGen / 2, bayrakUst + bayrakH / 2, { boyut: bayrakBoyut, kalin: true, renk: vurgulu ? RENK.vurgu : RENK.yazi, hiza: "center", taban: "middle" });
}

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
