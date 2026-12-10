// Serbest düşme: freeFall deneyi (FİZ.11.1.1, FİZ.11.1.2).
// Birebir taşıma: FizikKit/Simulations/FreeFall/FreeFallExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/FreeFall/FreeFallScene.swift (gökyüzü, cetvel, bina ve balkon, ışık kapısı, stroboskop görüntüleri, oklar, göstergeler).
// Balkonun kenarından top seçilen ilk hızla (sıfır, aşağı ya da yukarı yönlü) harekete başlar ve yere düşer; kronometre top
// harekete başlayınca çalışır, yerdeki ışık kapısından geçince durur. Düşme süresi 1–8 s ise canlandırma gerçek zamanlıdır;
// daha kısa düşüşler 1 s'ye yavaşlatılır, uzunlar (Ay, Mars) 8 s'ye sıkıştırılır; kronometre her durumda fiziksel süreyi gösterir.
// Sahne çizimi serbest moddaki simulasyonlar/freeFall.js ile aynı geometridir; burada ölçüm bekleme (top elde), "okuma" ve
// deneye özgü göstergeler eklenmiştir. Yalnızca açık tema.
import { RENK, alfaRenk, yazi, zenginYazi, nicelikTR, sayiTR, yuvarlakDikdortgen, dikeyGrad, ok } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = " ";   // dar bölünmez boşluk (değer ile birim arası)
const GOK_CISIMLERI = [{ ad: "Dünya", g: 10 }, { ad: "Ay", g: 1.6 }, { ad: "Mars", g: 3.7 }];
const EN_KISA = 1, EN_UZUN = 8;
const ISARET_ARALIKLARI = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5], EN_COK_ISARET = 15;

export const tanim = {
  id: "freeFall",
  baslik: "Serbest düşme",
  konular: ["g11-kuvvet-ve-hareket-serbest-dusme"],
  parametreler: [
    { id: "height", ad: "Yükseklik", simge: "*h*", birim: "m", aralik: [5, 80], adim: 5, varsayilan: 20 },
    // Yukarı yön artı: −10 m/s aşağı yönlü 10 m/s'dir. Sahnede ilk hızın oku yönü gösterir.
    { id: "initialVelocity", ad: "İlk hız", simge: "*v*₀", birim: "m/s", aralik: [-20, 20], adim: 5, varsayilan: 0 },
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "kg", aralik: [0.5, 5], adim: 0.5, varsayilan: 1 },
    // Simgesi yok: tablo başlığında adı görünür.
    { id: "body", ad: "Gök cismi", simge: "", birim: "", aralik: [0, GOK_CISIMLERI.length - 1], adim: 1, varsayilan: 0, secenekler: GOK_CISIMLERI.map((c) => c.ad) },
  ],
  // Ölçüm hatası yalnızca aletlerin doğrudan ölçtüğünde: kronometre (süre) ve ışık kapısı (hız), %1. En büyük yükseklik cetvelden okunur (hata 0).
  olculen: [
    { id: "fallTime", ad: "Düşme süresi", simge: "*t*", birim: "s", ondalik: 2, bagilHata: 0.01 },
    { id: "impactSpeed", ad: "Yere çarpma hızı", simge: "*v*", birim: "m/s", ondalik: 2, bagilHata: 0.01 },
    { id: "maxHeight", ad: "En büyük yükseklik", simge: "*h*ₘₐₖₛ", birim: "m", ondalik: 2, bagilHata: 0 },
  ],
  grafikler: [
    // İlk hız sıfırken başlangıçtan geçen doğru: t² = (2/g)·h, eğim Dünya'da 0,2 s²/m.
    { x: "height", y: "fallTime", yDonusum: "kare", orijin: true },
    // v² = v₀² + 2·g·h: eğim 2·g (Dünya'da 20 m/s²), ilk hızın yönünden bağımsız; ilk hız sıfır değilse doğru v₀² kadar yukarıdan başlar.
    { x: "height", y: "impactSpeed", yDonusum: "kare" },
    // v = g·t − v₀: eğim g; ilk hız sıfırken başlangıçtan geçer.
    { x: "fallTime", y: "impactSpeed" },
    // Yatay doğru: düşme süresi kütleden bağımsız.
    { x: "mass", y: "fallTime" },
  ],
  sorular: [
    {
      tahmin: "Topun kütlesini 2 katına çıkarırsak aynı yükseklikten düşme süresi nasıl değişir?",
      dene: `Gök cismi Dünya, *h* = 20${NS}m ve *v*₀ = 0 olsun. Önce *m* = 1${NS}kg, sonra *m* = 2${NS}kg ile ölçüm alın; ardından kütleyi 0,5${NS}kg'dan 5${NS}kg'a kadar değiştirip *t*–*m* grafiğini çizin.`,
      acikla: "Düşme süresi değişmez: *t*–*m* grafiği yatay bir doğrudur. Hava direnci önemsenmediğinde bütün cisimler kütleleri ne olursa olsun aynı ivmeyle düşer; ağır topun ağırlığı büyük olsa da ivmesi hafif topunkiyle aynıdır. Yere çarpma hızı da kütleye bağlı değildir.",
    },
    {
      tahmin: "Yüksekliği 4 katına çıkarırsak durgun hâlden bırakılan topun düşme süresi kaç katına çıkar?",
      dene: `*v*₀ = 0 iken *h* = 5${NS}m, 20${NS}m, 45${NS}m ve 80${NS}m için ölçüm alın; *t*²–*h* ve *v*²–*h* grafiklerini çizin.`,
      acikla: `Süre 4 katına değil, 2 katına çıkar: top 20${NS}m'den 2${NS}s'de, 80${NS}m'den 4${NS}s'de düşer. Top düştükçe hızlanır ve eşit sürelerde gittikçe daha çok yol alır; düzenekteki noktaların arası aşağı doğru açılır. *t*²–*h* ve *v*²–*h* grafikleri başlangıçtan geçen doğrulardır: düşme süresinin karesi de yere çarpma hızının karesi de yükseklikle doğru orantılıdır.`,
    },
    {
      tahmin: "Serbest düşen topun hızı her saniyede aynı miktarda mı artar, yoksa düştükçe daha çok mu artar?",
      dene: "*v*₀ = 0 iken farklı yüksekliklerden ölçüm alın ve *v*–*t* grafiğini çizin. Doğrunun eğimini okuyun.",
      acikla: `Noktalar başlangıçtan geçen bir doğru üzerindedir ve eğim yaklaşık 10${NS}m/s²'dir: hız her saniyede aynı miktarda, 10${NS}m/s artar. Serbest düşen cismin ivmesi sabittir ve yer çekimi ivmesine (*g*) eşittir.`,
    },
    {
      tahmin: `Aynı yükseklikten biri 10${NS}m/s ilk hızla yukarı, öteki 10${NS}m/s ilk hızla aşağı yönde harekete başlayan iki toptan hangisi yere daha büyük hızla çarpar?`,
      dene: `*h* = 20${NS}m'de önce *v*₀ = −10${NS}m/s (aşağı yönlü), sonra *v*₀ = 10${NS}m/s (yukarı yönlü) ile ölçüm alın. *v* ve *t* sütunlarını ve düzenekteki noktaları karşılaştırın.`,
      acikla: `İki top yere aynı hızla çarpar. İlk hızı yukarı yönlü top yükselir, tepe noktasında bir an durur ve geri düşer; harekete başladığı yerden 10${NS}m/s hızla aşağı doğru geçer ve bundan sonra öteki topun hareketini yapar. Bu yüzden yere 2${NS}s geç ulaşır ama aynı hızla çarpar. Tepe noktasında hız sıfırdır, ivme ise yine aşağı yönlü ve *g*'ye eşittir.`,
    },
    {
      tahmin: "Aynı yükseklikten durgun hâlden bırakılan top Ay'da mı, Dünya'da mı daha uzun sürede düşer?",
      dene: "*h* = 20 m ve *v*₀ = 0 iken gök cismini Dünya, Ay ve Mars yaparak ölçüm alın. Her ölçümde *v*'yi *t*'ye bölün.".replace(/(\d) (m|kg)/g, `$1${NS}$2`),
      acikla: `Top Ay'da 5${NS}s'de, Dünya'da 2${NS}s'de düşer. *v*/*t* oranı o gök cismindeki çekim ivmesidir: Dünya'da 10${NS}m/s², Mars'ta yaklaşık 3,7${NS}m/s², Ay'da 1,6${NS}m/s². Çekim ivmesi küçük olan gök cisminde top daha yavaş hızlanır; yere daha geç ve daha küçük hızla çarpar.`,
    },
  ],
};

// ---- Model (FreeFallExperiment.Setup / State) ----

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Ayarlardan düzenek (Setup): aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır; gök cismi en yakın sıraya yuvarlanır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const h = a.height, v0 = a.initialVelocity, m = a.mass;
  const sira = sinir(Math.round(a.body), 0, GOK_CISIMLERI.length - 1);
  const cisim = GOK_CISIMLERI[sira], g = cisim.g;
  const carpma = Math.sqrt(v0 * v0 + 2 * g * Math.max(h, 0));
  let dusme;
  if (v0 > 0) dusme = (v0 + carpma) / g;
  else { const payda = carpma - v0; dusme = payda > 0 ? 2 * Math.max(h, 0) / payda : 0; }
  const enBuyuk = h + (v0 > 0 ? v0 * v0 / (2 * g) : 0);
  const s = { h, v0, m, sira, cisim, g, carpma, dusme, enBuyuk };
  s.konum = (t) => {
    if (!Number.isFinite(t) || t <= 0) return h;
    if (t >= dusme) return 0;
    return Math.max(h + v0 * t - 0.5 * g * t * t, 0);
  };
  s.hiz = (t) => {
    if (!Number.isFinite(t) || t <= 0) return v0;
    if (t >= dusme) return -carpma;
    return v0 - g * t;
  };
  const sure = Number.isFinite(dusme) && dusme > 0 ? sinir(dusme, EN_KISA, EN_UZUN) : EN_KISA;   // runDuration
  s.sure = sure;
  s.oran = sure > 0 ? dusme / sure : 1;                                                         // playbackRate
  s.fizikZamani = (a2) => (!Number.isFinite(a2) || a2 <= 0 ? 0 : sure > 0 ? Math.min(a2 / sure, 1) * dusme : dusme);
  s.isaretAraligi = ISARET_ARALIKLARI.find((x) => dusme / x <= EN_COK_ISARET + 1e-9) ?? ISARET_ARALIKLARI[ISARET_ARALIKLARI.length - 1];
  s.isaretZamanlari = () => {
    const aralik = s.isaretAraligi;
    if (!(aralik > 0) || !Number.isFinite(dusme) || !(dusme > 0)) return [0];
    const adet = Math.floor(Math.min(dusme / aralik + 1e-9, 1000));
    return Array.from({ length: Math.max(adet, 0) + 1 }, (_, i) => i * aralik);
  };
  return s;
}

export function olc(ayar) {
  const s = kurulum(ayar);
  return { fallTime: s.dusme, impactSpeed: s.carpma, maxHeight: s.enBuyuk };
}

/** Canlandırma süresi (s): düşme süresi 1–8 s'ye sıkıştırılmış. */
export function sure(ayar) { return kurulum(ayar).sure; }

/** `zaman` saniyedeki (canlandırma zamanı) durum (Swift state(_:at:)): 0 (ya da null) başlangıç, sure ve sonrası yere çarpma anı. */
export function durum(ayar, zaman) {
  const s = kurulum(ayar);
  const a = Number.isFinite(zaman) ? sinir(zaman, 0, s.sure) : 0;
  const fizik = s.fizikZamani(a), indi = fizik >= s.dusme - 1e-9, t = indi ? s.dusme : fizik;
  const hiz = indi ? -s.carpma : s.hiz(t);
  return { animasyonZamani: a, zaman: t, yukseklik: indi ? 0 : s.konum(t), hiz, buyukluk: Math.abs(hiz), yukseliyor: hiz > 0, indi };
}

// ---- Gökyüzü / renkler (FreeFallSky, FreeFallColors) ----
const R = {
  gokUst: "#CCDDEC", gokAlt: "#F1F4F6", zeminUst: "#DAD4C8", zeminAlt: "#C9C2B4", zeminKenar: "#AFA698",
  betonAcik: "#D6D4CF", betonKoyu: "#BDBAB4", betonKenar: "#8E9196", korkuluk: "#C9C7C2", doseme: "#A9ACAF", pencere: "#7F92A6", tırabzan: "#5B6470",
  kapiAcik: "#4A515A", kapiKoyu: "#24282D", isin: "#D9473B", lambaSonuk: "#6B737D",
  top: "#F28A2A", halkaAcik: "#F6A65A", halkaKoyu: "#C7651A", goboek: "#8D959E",
};

function gokTemasi(ad) {
  const koyuInk = "#2A313B", koyuIkincil = "#4A5464", koyuVurgu = "#0052BA";
  if (ad === "Ay") {
    return { gokUst: "#0A0D15", gokAlt: "#1A202C", zeminUst: "#B9B8B3", zeminAlt: "#9E9D98", zeminKenar: "#8F8E89", zeminYazi: "#1F242B",
      ink: "#E6EAF0", ikincil: "#A9B3BF", vurgu: "#3EA6FF", hizYazi: "#8CC4FF", ivmeYazi: "#FFA94D", kilavuz: "#A9B3BF",
      plaka: "rgba(10,13,21,0.85)", plakaEtiket: true, korkuluk: "#A9B2BC", kapiKenar: "#A9B2BC" };
  }
  const ortak = { ink: koyuInk, ikincil: koyuIkincil, vurgu: koyuVurgu, hizYazi: RENK.hiz, ivmeYazi: RENK.uyari, kilavuz: RENK.ikincilYazi,
    plaka: "rgba(255,255,255,0.92)", korkuluk: R.tırabzan, kapiKenar: "#15181C" };
  if (ad === "Mars") {
    return { ...ortak, gokUst: "#E5CEB4", gokAlt: "#F1E5D7", zeminUst: "#A6654A", zeminAlt: "#8A4F39", zeminKenar: "#6E3D2B", zeminYazi: "#FFFFFF", plakaEtiket: true };
  }
  return { ...ortak, gokUst: R.gokUst, gokAlt: R.gokAlt, zeminUst: R.zeminUst, zeminAlt: R.zeminAlt, zeminKenar: R.zeminKenar, zeminYazi: koyuInk, plakaEtiket: false };
}

// ---- Ölçüler (FreeFallDrawing) ----
const D = {
  zeminDerinligi: 26, sutunAraligi: 8, sutunPay: 0.3, enAzSutun: 200, enCokSutun: 240,
  enAzTop: 8, enCokTop: 14, enUzunOkHizi: 45, flasSonme: 0.35, hayaletOpak: 0.55, halkaOpak: 0.8, halkaDis: 2.5, halkaKalin: 2.2,
  cetvelIc: 14, cetvelGen: 20, cetvelAralik: 6, cetvelTasma: 6, cetvelGomulu: 3, yaziBosluk: 12, cizgiBosluk: 4,
  balkonDerinlik: 18, balkonBosluk: 3, kapiIcPay: 7, kapiKol: 7, kapiTaban: 5,
  labelGap: 4, apexGap: 6, sagKenar: 8,
  binaBoyPayi: 0.45, binaTaban: 40, binaPay: 0.6, enAzBina: 56, enCokBina: 140, binaSolPay: 0.35,
  ustBosluk: 8, kilavuzOpak: 0.22, plakaPay: 3,
  katYuksekligi: 3.3, doseme: 0.3, korkulukDuvar: 0.6, tirabzan: 1.1, enAzSira: 8, siraGruplari: [1, 2, 3, 4, 5, 6, 8, 10, 12, 24],
  pencereIc: 8, pencereOpak: 0.24, yanYuz: 5,
};
const OK_KALINLIK = 4;
const BASLIK_PAD = 2.6 * OK_KALINLIK + 2.5;                   // headPad
const OK_BOSLUK = D.kapiIcPay + D.kapiKol + BASLIK_PAD + 4;   // arrowGap
const CETVELLER = [
  [20, 5, 1], [30, 10, 2], [40, 10, 2], [50, 10, 2], [60, 20, 5], [80, 20, 5], [100, 20, 5], [120, 20, 5], [150, 50, 10], [200, 50, 10], [250, 50, 10],
].map(([ust, buyuk, kucuk]) => ({ ust, buyuk, kucuk }));
const cetvelSec = (enYuksek) => CETVELLER.find((c) => c.ust >= enYuksek - 1e-9) ?? CETVELLER[CETVELLER.length - 1];
const degerler = (ust, adim) => {
  if (!(adim > 0) || !Number.isFinite(ust) || ust < 0) return [0];
  const n = Math.floor(Math.min(ust / adim + 1e-9, 500));
  return Array.from({ length: n + 1 }, (_, i) => i * adim);
};
const katlisi = (v, adim) => adim > 0 && Math.abs(v / adim - Math.round(v / adim)) < 1e-9;
const topYaricapi = (kutle) => {
  const [alt, ust] = tanim.parametreler[2].aralik;
  const lo = Math.cbrt(alt), hi = Math.cbrt(ust);
  const pay = (Math.cbrt(Math.max(kutle, 0)) - lo) / (hi - lo);
  return D.enAzTop + (D.enCokTop - D.enAzTop) * (Number.isFinite(pay) ? sinir(pay, 0, 1) : 0);
};
const ivmePayi = (g) => (Number.isFinite(g) && g > 0 ? 0.25 + 0.35 * Math.min(g / 10, 1) : 0);
const katSayisi = (h) => (Number.isFinite(h) && h > 0 ? Math.max(1, Math.round(Math.min(h / D.katYuksekligi, 1000))) : 1);

// ---- Yazı yardımcıları ----
const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const parcala = (metin) => String(metin).split(/(\*[^*]+\*)/).filter(Boolean).map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { t: p.slice(1, -1), i: true } : { t: p, i: false }));
function olcYazi(ctx, metin, boyut = 20, kalin = false) {
  let top = 0;
  for (const p of parcala(metin)) { ctx.font = `${p.i ? "italic " : ""}${kalin ? "bold " : ""}${boyut}px ${AILE}`; top += ctx.measureText(p.t).width; }
  return top;
}
const SATIR = 24;   // 20 pt yazının satır yüksekliği

/** drawSkyText: (ax, ay) 0, 0,5 ya da 1; plaka verilirse arkasında yuvarlak köşeli hale. */
function gokYazisi(ctx, metin, x, y, ax, ay, renk, plaka, { kalin = true, boyut = 20 } = {}) {
  const gen = olcYazi(ctx, metin, boyut, kalin);
  if (plaka) {
    yuvarlakDikdortgen(ctx, x - ax * gen - D.plakaPay, y - ay * SATIR, gen + 2 * D.plakaPay, SATIR, 5);
    ctx.fillStyle = plaka; ctx.fill();
  }
  zenginYazi(ctx, metin, x - ax * gen, y - ay * SATIR + SATIR / 2, { boyut, kalin, renk, taban: "middle" });
}

// ---- Çizim araçları (serbest moddaki simulasyonlar/freeFall.js ile aynı) ----
function yumusakGolge(ctx, cx, cy, genislik, yukseklik, opaklik) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(genislik / 2, Math.max(yukseklik, 1) / 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(0,0,0,${opaklik})`); g.addColorStop(0.6, `rgba(0,0,0,${opaklik * 0.5})`); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function isik(ctx, cx, cy, yaricap, renk, opaklik) {
  const n = parseInt(renk.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, yaricap);
  gr.addColorStop(0, `rgba(${r},${g},${b},${opaklik})`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, yaricap, 0, Math.PI * 2); ctx.fill();
}

/** drawShadedBall: taban renk, sol üstte ışık, kenarda koyulaşma. */
function golgeliTop(ctx, cx, cy, r, renk, opaklik = 1) {
  ctx.save(); ctx.globalAlpha *= opaklik;
  const disk = () => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); };
  disk(); ctx.fillStyle = renk; ctx.fill();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  disk(); ctx.fillStyle = g; ctx.fill();
  const ix = cx - r * 0.35, iy = cy - r * 0.4;
  g = ctx.createRadialGradient(ix, iy, 0, ix, iy, r * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  disk(); ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}

/** drawSnapshot: yükselirken halka, inerken soluk gölgeli top. */
function goruntu(ctx, cx, cy, r, yukseliyor, flas) {
  const parlak = sinir(flas, 0, 1);
  if (yukseliyor) {
    const rr = r + D.halkaDis;
    ctx.save(); ctx.globalAlpha *= D.halkaOpak + (1 - D.halkaOpak) * parlak;
    const g = ctx.createLinearGradient(cx - rr, cy - rr, cx + rr, cy + rr);
    g.addColorStop(0, R.halkaAcik); g.addColorStop(1, R.halkaKoyu);
    ctx.strokeStyle = g; ctx.lineWidth = D.halkaKalin; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  } else golgeliTop(ctx, cx, cy, r, R.top, D.hayaletOpak + (1 - D.hayaletOpak) * parlak);
}

/** drawRuler: pirinç dikey cetvel. */
function cetvelCiz(ctx, x, y, w, h, centikler) {
  yuvarlakDikdortgen(ctx, x, y, w, h, 3);
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, "rgb(185,137,44)"); g.addColorStop(0.45, "rgb(243,210,126)"); g.addColorStop(1, "rgb(168,122,34)");
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = "rgb(74,50,8)"; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.beginPath();
  for (const c of centikler) { ctx.moveTo(x, c.y); ctx.lineTo(x + (c.buyuk ? w * 0.55 : w * 0.32), c.y); }
  ctx.stroke();
}

/** drawConcreteBuilding: mat beton bina (yandan) ve sağ üstte korkuluklu balkon. { sol, ust } döndürür. */
function betonBina(ctx, sag, catiY, zeminY, genislik, katlar, olcek, korkulukRenk) {
  const sol = sag - genislik, yukseklik = Math.max(zeminY - catiY, 0);
  const doseme = sinir(D.doseme * olcek, 2.5, 4), parapet = sinir(D.korkulukDuvar * olcek, 3, 7), tirabzan = sinir(D.tirabzan * olcek, 6, 14);
  const balkonSag = sag + D.balkonDerinlik;
  yumusakGolge(ctx, sol + genislik / 2 + 4, zeminY + 1, genislik + 14, 6, 0.18);
  const g = ctx.createLinearGradient(sol, 0, sag, 0); g.addColorStop(0, R.betonAcik); g.addColorStop(1, R.betonKoyu);
  ctx.fillStyle = g; ctx.fillRect(sol, catiY, genislik, yukseklik);
  ctx.fillStyle = "rgba(0,0,0,0.06)"; ctx.fillRect(sag - D.yanYuz, catiY, D.yanYuz, yukseklik);

  // Pencere sıraları: kat yüksekliği ekranda enAzSira'dan kısaysa birkaç kat bir sıra.
  const katSay = Math.max(katlar, 1), katPiksel = (yukseklik - doseme) / katSay;
  const grup = D.siraGruplari.find((k) => katPiksel * k >= D.enAzSira) ?? katSay;
  const sira = Math.max(Math.floor(katSay / Math.max(grup, 1)), 1), bant = (yukseklik - doseme) / sira;
  if (bant >= D.enAzSira) {
    const pH = sinir(bant * 0.42, 3, 20), pW = sinir(bant * 0.5, 4, 14), adim = Math.max(pW * 2.4, 18), yuz = genislik - D.yanYuz;
    const sutun = Math.max(Math.floor((yuz - 2 * D.pencereIc + adim - pW) / adim), 1);
    const kapsam = sutun * adim - (adim - pW), ilkX = sol + yuz / 2 - kapsam / 2;
    const katCizgi = new Path2D(); const pencereler = new Path2D();
    for (let r = 0; r < sira; r++) {
      const ustY = catiY + doseme + r * bant;
      if (bant >= 24 && r > 0) { katCizgi.moveTo(sol, ustY); katCizgi.lineTo(sag, ustY); }
      const py = ustY + (bant - pH) * 0.45;
      if (py + pH > zeminY - 1) continue;
      for (let c = 0; c < sutun; c++) pencereler.rect(ilkX + c * adim, py, pW, pH);
    }
    ctx.strokeStyle = "rgba(0,0,0,0.06)"; ctx.lineWidth = 1; ctx.stroke(katCizgi);
    ctx.fillStyle = alfaRenk(R.pencere, D.pencereOpak); ctx.fill(pencereler);
  }
  ctx.strokeStyle = R.betonKenar; ctx.lineWidth = 1; ctx.strokeRect(sol, catiY, genislik, yukseklik);

  // Çatıda korkuluk duvarı, balkon döşemesi ve korkuluğu
  ctx.fillStyle = R.korkuluk; ctx.fillRect(sol, catiY - parapet, genislik, parapet + doseme);
  ctx.strokeStyle = R.betonKenar; ctx.lineWidth = 0.8; ctx.strokeRect(sol, catiY - parapet, genislik, parapet + doseme);
  ctx.fillStyle = R.doseme; ctx.fillRect(sag - 1, catiY, D.balkonDerinlik + 1, doseme);
  ctx.strokeRect(sag - 1, catiY, D.balkonDerinlik + 1, doseme);
  const rayUst = catiY - tirabzan, direk = Math.max(Math.round(D.balkonDerinlik / 6), 2);
  ctx.strokeStyle = korkulukRenk; ctx.lineWidth = 1.2; ctx.beginPath();
  for (let k = 0; k <= direk; k++) { const x = sag + (balkonSag - 1 - sag) * k / direk; ctx.moveTo(x, rayUst); ctx.lineTo(x, catiY); }
  ctx.stroke();
  ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(sag - 0.5, rayUst); ctx.lineTo(balkonSag - 0.5, rayUst); ctx.stroke();
  ctx.lineCap = "butt";
  return { sol, ust: Math.min(catiY - parapet, rayUst) };
}

/** drawPhotogate: U biçimli ışık kapısı; top geçince sağ kolun ucundaki ışık vurgu renginde yanar. */
function isikKapisi(ctx, cx, zeminY, icGenislik, yukseklik, isinY, etkin, tema) {
  const kol = D.kapiKol, taban = D.kapiTaban;
  const dSol = cx - icGenislik / 2 - kol, dSag = cx + icGenislik / 2 + kol, iSol = dSol + kol, iSag = dSag - kol;
  const ust = zeminY - yukseklik, k = 2;
  yumusakGolge(ctx, cx, zeminY + 2, dSag - dSol + 10, 5, 0.2);
  ctx.beginPath();
  ctx.moveTo(dSol, ust + k); ctx.quadraticCurveTo(dSol, ust, dSol + k, ust);
  ctx.lineTo(iSol - k, ust); ctx.quadraticCurveTo(iSol, ust, iSol, ust + k);
  ctx.lineTo(iSol, zeminY); ctx.lineTo(iSag, zeminY); ctx.lineTo(iSag, ust + k);
  ctx.quadraticCurveTo(iSag, ust, iSag + k, ust); ctx.lineTo(dSag - k, ust); ctx.quadraticCurveTo(dSag, ust, dSag, ust + k);
  ctx.lineTo(dSag, zeminY + taban); ctx.lineTo(dSol, zeminY + taban); ctx.closePath();
  const g = ctx.createLinearGradient(dSol, 0, dSag, 0); g.addColorStop(0, R.kapiAcik); g.addColorStop(1, R.kapiKoyu);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = tema.kapiKenar; ctx.lineWidth = 0.8; ctx.lineJoin = "miter"; ctx.stroke();
  ctx.strokeStyle = alfaRenk(R.isin, 0.8); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(iSol, isinY); ctx.lineTo(iSag, isinY); ctx.stroke();
  ctx.fillStyle = R.goboek;
  for (const wx of [iSol - 2, iSag]) ctx.fillRect(wx, isinY - 3, 2, 6);
  const lamba = [dSag - kol / 2, ust + 4.5];
  if (etkin) isik(ctx, lamba[0], lamba[1], 8, tema.vurgu, 0.5);
  ctx.fillStyle = etkin ? tema.vurgu : R.lambaSonuk; ctx.beginPath(); ctx.arc(lamba[0], lamba[1], 2, 0, Math.PI * 2); ctx.fill();
}

/** drawArrowLabel: okun ucunun sağında, halenin üstünde. */
function okYazisi(ctx, metin, uc, uzunluk, asagi, renk, plaka) {
  const bas = Math.min(4.5 * OK_KALINLIK, uzunluk * 0.6);
  const y = asagi ? uc[1] - bas / 2 : uc[1] + bas / 2;
  gokYazisi(ctx, metin, uc[0] + BASLIK_PAD + D.labelGap, y, 0, 0.5, renk, plaka);
}

// ---- Sahne (FreeFallScene) ----

/** Düzenek: cetvel, bina ve balkon, h ölçüsü, tepe çizgisi, ışık kapısı, görüntüler, top ve oklar. `basladi` false iken top elde tutulur. */
function duzenekCiz(ctx, W, H, s, d, tema, basladi) {
  const zeminY = H - D.zeminDerinligi, enBuyukR = D.enCokTop;
  const cetvel = cetvelSec(s.enBuyuk);
  const buyukler = degerler(cetvel.ust, cetvel.buyuk), sonBuyuk = buyukler[buyukler.length - 1] ?? 0;
  const cetvelCentikleri = degerler(cetvel.ust, cetvel.kucuk).map((m) => ({ m, buyuk: katlisi(m, cetvel.buyuk) }));
  const cetvelYazilari = buyukler.map((m) => ({ m, metin: m === sonBuyuk ? nicelikTR(m, "m", 0) : sayiTR(m, 0) }));
  const topR = topYaricapi(s.m);

  // Hareket durumu: görüntüler yalnızca ölçüm başlamışsa.
  const oran = s.oran > 0 ? s.oran : 1;
  const goruntuler = !basladi ? [] : s.isaretZamanlari().filter((t) => t <= d.zaman + 1e-9).filter((t) => Math.abs(t - d.zaman) > 1e-6).map((t) => ({
    yukseklik: s.konum(t), yukseliyor: s.hiz(t) > 0, flas: Math.max(0, 1 - ((d.zaman - t) / oran) / D.flasSonme),
  }));
  const yukari = d.hiz > 0, hizPayi = sinir(d.buyukluk / D.enUzunOkHizi, 0, 1), ivmePay = ivmePayi(s.g);
  const hareketli = basladi && !d.indi, tepeIsareti = basladi && s.v0 > 0 && !d.yukseliyor;
  const ilkOk = !basladi && s.v0 !== 0;

  // Dikey ölçek
  const ustY = Math.max(2 * enBuyukR + D.ustBosluk, SATIR / 2 + D.ustBosluk);
  const cizimYuksekligi = Math.max(zeminY - ustY, 20), olcek = cizimYuksekligi / Math.max(cetvel.ust, 1);
  const ekranY = (m) => zeminY - m * olcek;

  // Yatay yerleşim (ayarlara bağlı değil: en geniş yazılarla)
  const cetvelEnGenis = olcYazi(ctx, nicelikTR(250, "m", 0), 20, false);
  const hizG = olcYazi(ctx, "*v*", 20, true), ilkG = olcYazi(ctx, "*v*₀", 20, true), ivmeG = olcYazi(ctx, "*g*", 20, true), tepeG = olcYazi(ctx, "*h*ₘₐₖₛ", 20, true);
  const cetvelX = D.cetvelIc, yaziX = cetvelX + D.cetvelGen + D.cetvelAralik;
  const cizgiBas = yaziX + cetvelEnGenis + D.cizgiBosluk, solKenar = yaziX + cetvelEnGenis + D.yaziBosluk;
  const dusmeye = D.balkonDerinlik + D.balkonBosluk + enBuyukR;
  const hizaKadar = dusmeye + enBuyukR + OK_BOSLUK;
  const ivmeyeKadar = hizaKadar + 2 * BASLIK_PAD + 2 * D.labelGap + hizG;
  const sagGerek = Math.max(ivmeyeKadar + BASLIK_PAD + D.labelGap + ivmeG, hizaKadar + BASLIK_PAD + D.labelGap + ilkG, dusmeye + enBuyukR + D.apexGap + tepeG) + D.sagKenar;
  const oda = W - solKenar - sagGerek;
  const binaSiniri = sinir(oda * D.binaPay, D.enAzBina, D.enCokBina);
  const binaSag = solKenar + binaSiniri + Math.max(oda - binaSiniri, 0) * D.binaSolPay;
  const dusmeX = binaSag + dusmeye, hizX = binaSag + hizaKadar, ivmeX = binaSag + ivmeyeKadar;

  // Kılavuz çizgileri
  ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = alfaRenk(tema.kilavuz, D.kilavuzOpak); ctx.lineWidth = 1; ctx.beginPath();
  for (const i of cetvelYazilari) if (i.m > 0) { ctx.moveTo(cizgiBas, ekranY(i.m)); ctx.lineTo(W - D.sagKenar, ekranY(i.m)); }
  ctx.stroke(); ctx.restore();

  // Cetvel ve sayıları
  const cetvelUst = ekranY(cetvel.ust) - D.cetvelTasma;
  cetvelCiz(ctx, cetvelX, cetvelUst, D.cetvelGen, zeminY + D.cetvelGomulu - cetvelUst, cetvelCentikleri.map((c) => ({ y: ekranY(c.m), buyuk: c.buyuk })));
  const etiketPlaka = tema.plakaEtiket ? tema.plaka : null;
  for (const i of cetvelYazilari) gokYazisi(ctx, i.metin, yaziX, ekranY(i.m), 0, 0.5, tema.ikincil, etiketPlaka, { kalin: false });

  // Bina ve balkon
  const catiY = ekranY(s.h), binaYuk = Math.max(zeminY - catiY, 0);
  const binaGen = Math.min(Math.max(D.binaBoyPayi * binaYuk + D.binaTaban, D.enAzBina), binaSiniri);
  const bina = betonBina(ctx, binaSag, catiY, zeminY, binaGen, katSayisi(s.h), olcek, tema.korkuluk);

  // h ölçüsü
  const olcuX = bina.sol + (binaGen - D.yanYuz) / 2;
  ctx.strokeStyle = "rgba(42,49,59,0.75)"; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.beginPath();
  ctx.moveTo(olcuX, zeminY); ctx.lineTo(olcuX, catiY);
  for (const y of [zeminY, catiY]) { ctx.moveTo(olcuX - 7, y); ctx.lineTo(olcuX + 7, y); }
  ctx.stroke();
  if (zeminY - catiY >= SATIR + 12) {
    const hg = olcYazi(ctx, "*h*", 20, true), cy = (zeminY + catiY) / 2;
    yuvarlakDikdortgen(ctx, olcuX - hg / 2 - 5, cy - SATIR / 2, hg + 10, SATIR, 5); ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill();
    zenginYazi(ctx, "*h*", olcuX - hg / 2, cy, { boyut: 20, kalin: true, renk: "#2A313B", taban: "middle" });
  } else gokYazisi(ctx, "*h*", olcuX, bina.ust - 3, 0.5, 1, tema.ink, etiketPlaka);

  // En büyük yükseklik (ilk hız yukarı yönlüyse, tepe noktası geçilince)
  if (tepeIsareti) {
    const y = ekranY(s.enBuyuk);
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = alfaRenk(tema.ink, 0.7); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cizgiBas, y); ctx.lineTo(dusmeX + enBuyukR + 2, y); ctx.stroke(); ctx.restore();
    gokYazisi(ctx, "*h*ₘₐₖₛ", dusmeX + enBuyukR + D.apexGap, y - 3, 0, 1, tema.ink, etiketPlaka);
  }

  // Işık kapısı
  isikKapisi(ctx, dusmeX, zeminY, 2 * (enBuyukR + D.kapiIcPay), 2 * enBuyukR + 12, zeminY - enBuyukR, d.indi, tema);

  // Görüntüler (önce dolu, sonra halkalar) ve top
  for (const yuk of [false, true]) for (const g of goruntuler) if (g.yukseliyor === yuk) goruntu(ctx, dusmeX, ekranY(g.yukseklik) - topR, topR, yuk, g.flas);
  const topY = ekranY(d.yukseklik) - topR;
  golgeliTop(ctx, dusmeX, topY, topR, R.top);

  // Oklar: topun sağında, topun merkezinden başlar; yerin altına taşmaz. Top yere varınca çizilmez.
  const enUzun = sinir(cizimYuksekligi * 0.3, 30, 120);
  if (hareketli || ilkOk) {
    const oda1 = yukari ? topY - 4 : zeminY - 2 - topY, gosterilen = Math.min(enUzun * hizPayi, Math.max(oda1, 0));
    if (gosterilen >= 10) {
      const uc = [hizX, yukari ? topY - gosterilen : topY + gosterilen];
      ok(ctx, hizX, topY, uc[0], uc[1], { renk: RENK.hiz, kalinlik: OK_KALINLIK });
      okYazisi(ctx, hareketli ? "*v*" : "*v*₀", uc, gosterilen, !yukari, tema.hizYazi, tema.plaka);
    }
  }
  if (hareketli) {
    const ivmeGos = Math.min(enUzun * ivmePay, Math.max(zeminY - 2 - topY, 0));
    if (ivmeGos >= 10) {
      const uc = [ivmeX, topY + ivmeGos];
      ok(ctx, ivmeX, topY, uc[0], uc[1], { renk: RENK.uyari, kalinlik: OK_KALINLIK });
      okYazisi(ctx, "*g*", uc, ivmeGos, true, tema.ivmeYazi, tema.plaka);
    }
  }
}

/** FreeFallInstruments: kronometre ve ışık kapısı (okumadan), görüntülerin açıklaması, hızlandırılmış / ağır çekim. */
function gostergeler(ctx, x, genislik, s, d, tema, okuma) {
  const ondalikSure = tanim.olculen[0].ondalik, ondalikHiz = tanim.olculen[1].ondalik;
  const sureOkuma = okuma?.fallTime ?? null, hizOkuma = okuma?.impactSpeed ?? null;
  const satir = (baslik, deger, renk, y) => {
    yazi(ctx, baslik, x, y + 12, { boyut: 20, renk: tema.ikincil, taban: "middle", kalin: false });
    let boyut = 28;
    while (boyut > 20 && olcYazi(ctx, deger, boyut, true) > genislik) boyut -= 1;
    zenginYazi(ctx, deger, x, y + 24 + 18, { boyut, kalin: true, renk, taban: "middle" });
  };
  // Hareket sürerken o anki (fiziksel) süre; top yere varınca tablodaki süre (henüz yazılmadıysa "…").
  const sureMetni = d.indi ? (sureOkuma === null ? "…" : nicelikTR(sureOkuma, "s", ondalikSure)) : nicelikTR(d.zaman, "s", ondalikSure);
  // Işık kapısı: top geçmeden "—"; geçince tablodaki hız (henüz yazılmadıysa "…").
  const hizMetni = d.indi ? (hizOkuma === null ? "…" : nicelikTR(hizOkuma, "m/s", ondalikHiz)) : "—";
  satir("Kronometre", "*t* = " + sureMetni, sureOkuma !== null ? tema.vurgu : tema.ink, 12);
  satir("Işık kapısı", "*v* = " + hizMetni, hizOkuma !== null ? tema.vurgu : (d.indi ? tema.ink : tema.ikincil), 80);
  // Açıklama
  let y = 80 + 68 + 12;
  goruntu(ctx, x + 14, y + 12, 8, false, 0);
  yazi(ctx, nicelikTR(s.isaretAraligi, "s", 2) + " arayla", x + 36, y + 12, { boyut: 20, kalin: true, renk: tema.ink, taban: "middle" });
  y += 30;
  if (s.v0 > 0) {
    goruntu(ctx, x + 14, y + 12, 8, true, 0);
    yazi(ctx, "yükselirken", x + 36, y + 12, { boyut: 20, kalin: true, renk: tema.ink, taban: "middle" });
    y += 30;
  }
  if (s.oran > 1.0001 || s.oran < 0.9999) {
    yazi(ctx, s.oran > 1 ? "Hızlandırılmış" : "Ağır çekim", x + 36, y + 12, { boyut: 20, kalin: true, renk: tema.ikincil, taban: "middle" });
  }
}

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (top balkonun kenarında tutulur, ilk hız sıfır değilse v₀ oku). */
export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const s = kurulum(ayar), d = durum(ayar, zaman ?? 0), tema = gokTemasi(s.cisim.ad);
  const basladi = zaman !== null;
  // Ölçülen değerler yalnızca top yere (ışık kapısına) varmışken geçerli.
  const gosterilenOkuma = d.indi ? okuma : null;
  const kutu = (inset = 0) => yuvarlakDikdortgen(ctx, inset, inset, w - 2 * inset, h - 2 * inset, 14);

  ctx.save();
  kutu(); ctx.clip();
  // Arka plan: gök ve zemin şeridi
  const zeminY = h - D.zeminDerinligi;
  ctx.fillStyle = dikeyGrad(ctx, 0, Math.max(zeminY, 1), tema.gokUst, tema.gokAlt); ctx.fillRect(0, 0, w, Math.max(zeminY, 0));
  ctx.fillStyle = dikeyGrad(ctx, zeminY, h, tema.zeminUst, tema.zeminAlt); ctx.fillRect(0, zeminY, w, D.zeminDerinligi);
  ctx.strokeStyle = tema.zeminKenar; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, zeminY); ctx.lineTo(w, zeminY); ctx.stroke();

  const sutunGen = sinir(w * D.sutunPay, D.enAzSutun, D.enCokSutun), sutunX = w - 12 - sutunGen;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, sutunX - D.sutunAraligi, zeminY); ctx.clip();
  duzenekCiz(ctx, sutunX - D.sutunAraligi, h, s, d, tema, basladi);
  ctx.restore();
  gostergeler(ctx, sutunX, sutunGen, s, d, tema, gosterilenOkuma);
  // Varsayım notu zemin şeridinde, sağda
  zenginYazi(ctx, "Hava direnci önemsenmiyor.", w - 12, zeminY + D.zeminDerinligi / 2, { boyut: 20, kalin: true, renk: tema.zeminYazi, hiza: "right", taban: "middle" });
  ctx.restore();
  kutu(0.75); ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5; ctx.stroke();
}
