// Isıl denge: thermalEquilibrium deneyi (FİZ.9.4.4).
// Birebir taşıma: FizikKit/Simulations/ThermalEquilibrium/ThermalEquilibriumExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/ThermalEquilibrium/ThermalEquilibriumScene.swift (solda yalıtılmış kap, soğuk sıvı, sıcak madde, iki termometre, ısı okları; sağda iki sıcaklık göstergesi ve sıcaklık–zaman grafiği).
// Çizim serbest moddaki (simulasyonlar/thermalEquilibrium.js) çizimden alındı; fark: durum kabuğun `zaman`ından gelir, dengede iki gösterge de yalnızca `okuma`daki (tablodaki, ölçüm hatalı) denge sıcaklığını yazar; yoksa "…".
// Birimler Swift'tekiyle aynı: kütle g, öz ısı cal/(g·°C), ısı cal (1 cal = 4,2 J), sıcaklık °C. Formül sahnede yok; zaman ekseninde sayı yok.
// Ölçüm hatası yalnızca termometrede (denge sıcaklığı, %1); ısılar tablodaki T'den `turet` ile hesaplanır. Canlandırma her ayarda 6 s. Yalnızca açık tema.
import * as model from "../../anim/isiSim.js";
export { ekSahneKur } from "../../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, yaziGenisligi, zenginYazi, yuvarlakDikdortgen, kesikli, ok } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = "\u202F";   // dar bölünmez boşluk

const SICAK_MADDELER = [
  { ad: "Su", ozIsi: 1.0, yogunluk: 1.0, sivi: true },
  { ad: "Alüminyum", ozIsi: 0.21, yogunluk: 2.7, sivi: false },
  { ad: "Demir", ozIsi: 0.11, yogunluk: 7.9, sivi: false },
  { ad: "Bakır", ozIsi: 0.09, yogunluk: 8.9, sivi: false },
];
const SOGUK_SIVILAR = [
  { ad: "Su", ozIsi: 1.0, yogunluk: 1.0, sivi: true },
  { ad: "Sıvı yağ", ozIsi: 0.5, yogunluk: 0.92, sivi: true },
];
const KUTLE = [50, 500];
const CANLANDIRMA = 6, DALMA = 0.5, SONUM_SABITI = 5;
const ozIsiNotu = (m) => "c = " + String(m.ozIsi).replace(".", ",");

export const tanim = {
  id: "thermalEquilibrium",
  baslik: "Isıl denge",
  konular: ["g9-enerji-isil-denge"],
  parametreler: [
    // Simgesi yok: tablo başlığında adı görünür.
    { id: "hotMaterial", ad: "Sıcak madde", simge: "", birim: "", aralik: [0, 3], adim: 1, varsayilan: 0, secenekler: SICAK_MADDELER.map((m) => m.ad), secenekNotlari: SICAK_MADDELER.map(ozIsiNotu) },
    { id: "hotMass", ad: "Kütle", simge: "*m*₁", birim: "g", aralik: KUTLE, adim: 50, varsayilan: 100 },
    { id: "hotTemperature", ad: "İlk sıcaklık", simge: "*T*₁", birim: "°C", aralik: [40, 100], adim: 5, varsayilan: 80 },
    { id: "coldLiquid", ad: "Soğuk sıvı", simge: "", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: SOGUK_SIVILAR.map((m) => m.ad), secenekNotlari: SOGUK_SIVILAR.map(ozIsiNotu) },
    { id: "coldMass", ad: "Kütle", simge: "*m*₂", birim: "g", aralik: KUTLE, adim: 50, varsayilan: 100 },
    { id: "coldTemperature", ad: "İlk sıcaklık", simge: "*T*₂", birim: "°C", aralik: [10, 30], adim: 5, varsayilan: 20 },
  ],
  // Ölçüm hatası yalnızca termometrede (denge sıcaklığı), %1. Isılar tablodaki T'den hesaplanır.
  olculen: [
    { id: "equilibriumTemperature", ad: "Denge sıcaklığı", simge: "*T*", birim: "°C", ondalik: 1, bagilHata: 0.01 },
    { id: "heatGiven", ad: "Sıcak maddenin verdiği ısı", simge: "*Q*_{verilen}", birim: "cal", ondalik: 0, bagilHata: 0 },
    { id: "heatReceived", ad: "Soğuk sıvının aldığı ısı", simge: "*Q*_{alınan}", birim: "cal", ondalik: 0, bagilHata: 0 },
  ],
  grafikler: [
    // Eğri: T, m₁ arttıkça artar ama gittikçe yavaşlayarak T₁'e yaklaşır (karşılaştırma için).
    { x: "hotMass", y: "equilibriumTemperature" },
    // Doğru: eğim C₁/(C₁ + C₂) (birimsiz, 0 ile 1 arasında).
    { x: "hotTemperature", y: "equilibriumTemperature" },
    // Başlangıçtan geçen, eğimi 1 olan doğru: Qalınan = Qverilen.
    { x: "heatGiven", y: "heatReceived", orijin: true },
  ],
  sorular: [
    {
      tahmin: "Kütleleri eşit sıcak ve soğuk su ısıl dengeye gelince denge sıcaklığı kaç °C olur?",
      dene: `Sıcak madde ve soğuk sıvı Su olsun; *m*₁ = *m*₂ = 100${NS}g, *T*₁ = 80${NS}°C, *T*₂ = 20${NS}°C ile ölçüm alın. Sonra *T*₁'i 60${NS}°C yapıp yineleyin.`,
      acikla: `Denge sıcaklığı ilk sıcaklıkların ortalamasıdır: önce 50${NS}°C, sonra 40${NS}°C. Sıcak su ne kadar soğuduysa soğuk su o kadar ısınır; kütleler ve öz ısılar eşit olduğundan verilen ısının alınan ısıya eşit olması için iki sıcaklık değişimi de eşit olmalıdır.`,
    },
    {
      tahmin: "Sıcak demir bloğu soğuk suya koyarsak hangisinin sıcaklığı daha çok değişir: demirin mi, suyun mu?",
      dene: `Sıcak madde Demir, *m*₁ = 350${NS}g, *T*₁ = 80${NS}°C; soğuk sıvı Su, *m*₂ = 150${NS}g, *T*₂ = 20${NS}°C olsun; ölçüm alın. Sonra yalnızca sıcak maddeyi Su yapıp yineleyin.`,
      acikla: `Demirle denge yaklaşık 32${NS}°C'dir: demir yaklaşık 48${NS}°C soğurken su yalnızca yaklaşık 12${NS}°C ısınır. Demirin kütlesi büyük olsa da öz ısısı suyunkinden çok küçüktür, ısı sığası küçük kalır. Verilen ve alınan ısı eşittir; eşit ısıda ısı sığası küçük olanın sıcaklığı daha çok değişir. Sıcak madde su olunca denge 62${NS}°C'ye çıkar.`,
    },
    {
      tahmin: "Termometreler aynı değeri gösterdikten sonra sıcak maddeden soğuk sıvıya ısı akmaya devam eder mi?",
      dene: `Herhangi bir ayarla ölçüm alın; ısı oklarını ve iki sıcaklık eğrisini izleyin. Sonra farklı ayarlarla birkaç ölçüm daha alıp *Q*ₐₗᵢₙₐₙ–*Q*ᵥₑᵣᵢₗₑₙ grafiğini çizin.`,
      acikla: `Sıcaklıklar eşitlenince net ısı akışı durur: oklar kaybolur, iki eğri aynı değerde yatay sürer. Bu durum ısıl dengedir. Kap yalıtılmış olduğundan sıcak maddenin verdiği ısı soğuk sıvının aldığı ısıya eşittir: grafik eğimi 1 olan bir doğrudur. Tablodaki küçük farklar termometre okumasının yuvarlanmasından ve ölçüm hatası açıksa okuma hatasından gelir.`,
    },
    {
      tahmin: "Sıcak suyun kütlesini artırdıkça denge sıcaklığı nasıl değişir? Sıcak suyun ilk sıcaklığını aşabilir mi?",
      dene: `Sıcak madde Su, *T*₁ = 80${NS}°C; soğuk sıvı 100${NS}g su, *T*₂ = 20${NS}°C olsun. *m*₁'i 50${NS}g'dan 500${NS}g'a kadar değiştirip ölçüm alın ve *T*–*m*₁ grafiğini çizin. Aynısını Bakır için yineleyin.`,
      acikla: `Denge sıcaklığı artar ama gittikçe yavaşlayarak 80${NS}°C'ye yaklaşır; 500${NS}g sıcak suyla 70${NS}°C olur, hiçbir zaman ilk sıcaklıkların dışına çıkmaz. Grafik doğru değil, eğridir. Bakırın eğrisi çok daha aşağıdadır: aynı kütlede bakırın ısı sığası suyunkinden çok küçüktür.`,
    },
    {
      tahmin: `Sıcak suyun ilk sıcaklığını 10${NS}°C artırırsak denge sıcaklığı da 10${NS}°C artar mı?`,
      dene: `Sıcak madde 100${NS}g su, soğuk sıvı 300${NS}g su, *T*₂ = 20${NS}°C olsun. *T*₁'i 40${NS}°C'den 90${NS}°C'ye 10${NS}°C'lik adımlarla değiştirip ölçüm alın; *T*–*T*₁ grafiğini çizin.`,
      acikla: `Hayır, yalnızca 2,5${NS}°C artar. *T*–*T*₁ grafiği eğimi 0,25 olan bir doğrudur: sıcak su bütün suyun dörtte biri olduğundan ilk sıcaklığındaki artışın dörtte biri dengeye yansır. Sıcak suyun payı büyüdükçe doğrunun eğimi 1'e yaklaşır.`,
    },
  ],
  formuller: ["*Q*_{verilen} = *Q*_{alınan}", "*Q* = *m*·*c*·Δ*T*"],
};

// ---- Model (ThermalEquilibriumExperiment) ----
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır; seçenekler en yakın sıraya yuvarlanır. */
function kur(ayar) {
  const a = ayarSik(tanim, ayar);
  const sicakSira = sinir(Math.round(a.hotMaterial), 0, SICAK_MADDELER.length - 1), sogukSira = sinir(Math.round(a.coldLiquid), 0, SOGUK_SIVILAR.length - 1);
  const s = {
    sicakSira, sicakMadde: SICAK_MADDELER[sicakSira], sicakKutle: a.hotMass, sicakT: a.hotTemperature,
    sogukSira, sogukSivi: SOGUK_SIVILAR[sogukSira], sogukKutle: a.coldMass, sogukT: a.coldTemperature,
  };
  s.sicakSigasi = Math.max(s.sicakKutle, 0) * s.sicakMadde.ozIsi;
  s.sogukSigasi = Math.max(s.sogukKutle, 0) * s.sogukSivi.ozIsi;
  s.denge = dengeSicakligi(s.sicakSigasi, s.sicakT, s.sogukSigasi, s.sogukT);
  s.aktarilan = s.sicakSigasi * (s.sicakT - s.denge);
  return s;
}

/** T = (C₁·T₁ + C₂·T₂)/(C₁ + C₂); ikisi de 0 ise ortalama. */
function dengeSicakligi(sicakSigasi, sicakT, sogukSigasi, sogukT) {
  const toplam = sicakSigasi + sogukSigasi;
  return toplam > 0 ? (sicakSigasi * sicakT + sogukSigasi * sogukT) / toplam : (sicakT + sogukT) / 2;
}

function kalanKesir(t) {
  const aralik = CANLANDIRMA - DALMA, s = sinir((t - DALMA) / aralik, 0, 1);
  if (s >= 1) return 0;
  const kuyruk = Math.exp(-SONUM_SABITI);
  return (Math.exp(-SONUM_SABITI * s) - kuyruk) / (1 - kuyruk);
}

/** State(setup, at: time). */
function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, CANLANDIRMA) : 0;
  const dalma = Math.min(t / DALMA, 1), kalan = kalanKesir(t);
  const sicak = s.sicakT - (s.sicakT - s.denge) * (1 - kalan);
  const soguk = s.sogukT + (s.denge - s.sogukT) * (1 - kalan);
  return { t, dalma, sicak, soguk, denge: s.denge, aktarilan: s.aktarilan * (1 - kalan), kalan, dengede: t >= CANLANDIRMA };
}

export function olc(ayar) {
  const s = kur(ayar);
  return {
    equilibriumTemperature: s.denge,
    heatGiven: s.sicakSigasi * (s.sicakT - s.denge),
    heatReceived: s.sogukSigasi * (s.denge - s.sogukT),
  };
}

/** Isılar tablodaki (hatalı, yuvarlanmış) denge sıcaklığından: Qverilen = m₁c₁(T₁ − T), Qalınan = m₂c₂(T − T₂). */
export function turet(degerler, ayar) {
  const T = degerler.equilibriumTemperature;
  if (!Number.isFinite(T)) return degerler;
  const s = kur(ayar);
  return { ...degerler, heatGiven: s.sicakSigasi * (s.sicakT - T), heatReceived: s.sogukSigasi * (T - s.sogukT) };
}

/** Canlandırma süresi (s): her ayarda 6 s. */
export function sure() { return CANLANDIRMA; }

/** state(at:): `zaman` ≤ 0 ya da sonlu değilse başlangıç; sure ve sonrası denge. */
export function durum(ayar, zaman) { return durumHesapla(kur(ayar), zaman); }

// ---- Biçim (TRFormat) ----
const DAR = "\u202F", EKSI = "\u2212";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  const carpan = 10 ** Math.max(0, Math.min(ond, 9)), olcekli = Math.round(Math.abs(v) * carpan);
  const tam = Math.floor(olcekli / carpan), kes = olcekli % carpan, duz = String(tam);
  let r = duz.length > 4 ? duz.replace(/\B(?=(\d{3})+(?!\d))/g, DAR) : duz;
  if (ond > 0 && kes > 0) r += "," + String(kes).padStart(ond, "0").replace(/0+$/, "");
  return (v < 0 && olcekli > 0 ? EKSI : "") + r;
}
const derece = (v) => sayi(v, 1) + DAR + "°C";
const kucukHarf = (m) => m.toLocaleLowerCase("tr");

// ---- Çizim ----
const satirY = (boyut) => Math.round(boyut * 1.2);

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (sıcak madde kabın üstünde, ilk sıcaklıklar). `okuma` yalnızca ölçüm bitince kullanılır. */
export function sahne(ctx, W, H, { ayar, zaman = null, okuma = null, lab }) {
  model.zemin(ctx,W,H);
  const s = kur(ayar);
  const basladi = zaman !== null;
  const d = durumHesapla(s, basladi ? zaman : 0);
  const bitti = basladi && d.dengede;
  const okunan = bitti && Number.isFinite(okuma?.equilibriumTemperature) ? okuma.equilibriumTemperature : null;
  const gostergeAdlari = {
    sicak: s.sicakMadde.sivi ? `Sıcak ${kucukHarf(s.sicakMadde.ad)}` : s.sicakMadde.ad,
    soguk: s.sogukSivi.ad === "Su" ? "Soğuk su" : s.sogukSivi.ad,
  };
  // Dengeye gelmeden anlık değer; dengede yalnızca tablodaki denge sıcaklığı (yoksa "…").
  const metin = (canli) => (bitti ? (okunan === null ? "…" : derece(okunan)) : derece(canli));
  const sicakMetni = metin(d.sicak), sogukMetni = metin(d.soguk);
  const vurgulu = okunan !== null;

  const kurW = Math.min(Math.max(W * 0.42, 180), 420), aralik = 16;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, kurW, H); ctx.clip();
  duzenek(ctx, kurW, H, s, d, lab);
  ctx.restore();

  const sx = kurW + aralik, sw = W - sx;
  const gosterge1 = gostergeCiz(ctx, sx, 0, sw, gostergeAdlari.sicak, sicakMetni, RENK.isi, vurgulu);
  const gosterge2 = gostergeCiz(ctx, sx, gosterge1 + 8, sw, gostergeAdlari.soguk, sogukMetni, RENK.vurgu, vurgulu);
  const gy = gosterge1 + 8 + gosterge2 + 8;
  ctx.save(); ctx.translate(sx, gy); ctx.beginPath(); ctx.rect(0, 0, sw, H - gy); ctx.clip();
  grafik(ctx, sw, H - gy, s, d, basladi);
  ctx.restore();
}

/** Termometre göstergesi: renk işareti, maddenin adı ve sıcaklık. Yüksekliği döndürür. */
function gostergeCiz(ctx, x, y, w, ad, deger, renk, vurgulu) {
  const h = Math.max(satirY(24), satirY(28)) + 8;
  yuvarlakDikdortgen(ctx, x, y, w, h, 12); ctx.fillStyle = RENK.yuzey; ctx.fill();
  const kal = vurgulu ? 3 : 1.5;
  yuvarlakDikdortgen(ctx, x + kal / 2, y + kal / 2, w - kal, h - kal, 12 - kal / 2);
  ctx.strokeStyle = vurgulu ? renk : RENK.cizgi; ctx.lineWidth = kal; ctx.stroke();
  yuvarlakDikdortgen(ctx, x + 16, y + h / 2 - 4, 24, 8, 4); ctx.fillStyle = renk; ctx.fill();
  // Değer sağda (28 pt, gerekirse küçülür); ad solda (24 pt, gerekirse küçülür).
  const ic = w - 32, bosluk = 8;
  let dBoyut = 28, aBoyut = 24;
  const dW = () => yaziGenisligi(ctx, deger, dBoyut, true), aW = () => yaziGenisligi(ctx, ad, aBoyut);
  while (24 + bosluk + aW() + bosluk + dW() > ic && (aBoyut > 20 || dBoyut > 20)) { aBoyut = Math.max(aBoyut - 0.5, 20); dBoyut = Math.max(dBoyut - 0.5, 20); }
  yazi(ctx, ad, x + 16 + 24 + bosluk, y + h / 2, { boyut: aBoyut, renk: RENK.yazi, taban: "middle" });
  yazi(ctx, deger, x + w - 16, y + h / 2, { boyut: dBoyut, kalin: true, renk, hiza: "right", taban: "middle" });
  return h;
}

/** Termometre: top'tan tip'e çubuk, üstünde renkli sap, saptan sağ kenara (cableY) kablo. */
function termometre(ctx, x, top, tip, sagKenar, kabloY, ink, renk) {
  ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, tip);
  ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.stroke();
  const sapY = top - 22;
  yuvarlakDikdortgen(ctx, x - 8, sapY, 16, 24, 5); ctx.fillStyle = renk; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, sapY); ctx.quadraticCurveTo(x, kabloY, sagKenar, kabloY);
  ctx.strokeStyle = alfaRenk(renk, 0.7); ctx.lineWidth = 2; ctx.stroke();
}

function bloktaRenk(sira) {
  switch (sira) {
    case 1: return alfaRenk(RENK.genel, 0.35);
    case 2: return alfaRenk(RENK.genel, 0.8);
    default: return alfaRenk(RENK.uyari, 0.6);
  }
}

/** Yalıtılmış kap, soğuk sıvı, sıcak madde, iki termometre ve ısı okları. */
function duzenek(ctx, w, h, s, d, lab) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, yalitim = RENK.cizgi;
  const sicakRenk = RENK.isi, sogukRenk = RENK.vurgu;
  const sivi = s.sicakMadde.sivi;
  const sivilik = s.sogukSira === 0 ? alfaRenk(sogukRenk, 0.18) : alfaRenk(RENK.enerji, 0.3);
  const aralikK = KUTLE[1] - KUTLE[0];
  const sviOran = 0.5 + 0.4 * (s.sogukKutle - KUTLE[0]) / aralikK;
  const kutuDolu = 0.35 + 0.55 * (s.sicakKutle - KUTLE[0]) / aralikK;
  const blokHacmi = s.sicakKutle / Math.max(s.sicakMadde.yogunluk, 0.1);
  const dalma = d.dalma, kalan = d.kalan;
  const akisVar = dalma >= 1 && kalan > 0.02 && !d.dengede;
  const parilti = sinir((d.sicak - 20) / 80, 0, 1);

  const duvar = Math.max(w * 0.06, 8);
  const kap = { x: w * 0.04, y: h * 0.40, w: w * 0.80, h: Math.max(h * 0.60 - 2, 40) };
  const ic = { x: kap.x + duvar, y: kap.y, w: Math.max(kap.w - 2 * duvar, 10), h: Math.max(kap.h - duvar, 10) };
  const icAlt = ic.y + ic.h;

  // Sıcak madde: boyutu ve konumu (askıda → kabın dibinde).
  let govdeW, govdeH;
  if (sivi) { govdeW = ic.w * 0.40; govdeH = ic.h * 0.46; }
  else { const kenar = Math.min(ic.w * 0.075 * Math.cbrt(blokHacmi), ic.w * 0.42, ic.h * 0.45); govdeW = kenar; govdeH = kenar; }
  const govdeYuk = Math.min(govdeH, Math.max(kap.y - 42, 12));
  const govdeX = ic.x + ic.w * 0.38;
  const durBas = icAlt - 3, asBas = kap.y - 6;
  const yumus = dalma * dalma * (3 - 2 * dalma);
  const alt = asBas + (durBas - asBas) * yumus;
  const gv = { x: govdeX - govdeW / 2, y: alt - govdeYuk, w: govdeW, h: govdeYuk };

  const sviUst = icAlt - ic.h * sviOran;
  const uc = gv.y + gv.h - (sivi ? 10 : gv.h/2);
  const boyutlu = lab?.ciz(ctx, g => model.denge(g,ic,duvar,sviUst,s,gv,kutuDolu,parilti));
  if (!boyutlu) {
    // Yalıtılmış kabın duvarı: dolu, taralı (köpük).
    ctx.save();
    ctx.beginPath(); ctx.rect(kap.x, kap.y, kap.w, kap.h); ctx.rect(ic.x, ic.y, ic.w, ic.h);
    ctx.fillStyle = yalitim; ctx.fill("evenodd");
    ctx.clip("evenodd");
    ctx.beginPath();
    for (let b = kap.x - kap.h; b < kap.x + kap.w; b += 12) { ctx.moveTo(b, kap.y + kap.h); ctx.lineTo(b + kap.h, kap.y); }
    ctx.strokeStyle = alfaRenk(ikincil, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    // Soğuk sıvı.
    ctx.fillStyle = sivilik; ctx.fillRect(ic.x, sviUst, ic.w, icAlt - sviUst);
    ctx.beginPath(); ctx.moveTo(ic.x, sviUst); ctx.lineTo(ic.x + ic.w, sviUst);
    ctx.strokeStyle = alfaRenk(sogukRenk, 0.6); ctx.lineWidth = 2; ctx.stroke();

    // Kabın çizgileri: dış ve iç kenar (U biçimi) ve duvarların üstü; ağzı açık.
    ctx.beginPath();
    ctx.moveTo(kap.x, kap.y); ctx.lineTo(kap.x, kap.y + kap.h); ctx.lineTo(kap.x + kap.w, kap.y + kap.h); ctx.lineTo(kap.x + kap.w, kap.y);
    ctx.lineTo(ic.x + ic.w, kap.y); ctx.lineTo(ic.x + ic.w, icAlt); ctx.lineTo(ic.x, icAlt); ctx.lineTo(ic.x, kap.y);
    ctx.closePath();
    ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
  }

  // Isı okları: sıcak maddeden sıvıya, sıcaklık farkı azaldıkça kısalır.
  if (akisVar) {
    const okY = Math.max(gv.y + gv.h / 2, sviUst + 14);
    const uz = Math.min(ic.w * 0.16, 44) * (0.35 + 0.65 * kalan), renk = alfaRenk(sicakRenk, 0.45 + 0.55 * kalan);
    for (const yon of [-1, 1]) {
      const kenar = yon < 0 ? gv.x - 4 : gv.x + gv.w + 4;
      ok(ctx, kenar, okY, kenar + yon * uz, okY, { renk, kalinlik: 4, hale: false });
    }
  }

  if (!boyutlu) {
    // Sıcak maddenin çevresinde parıltı (sıcakken); gövde.
    const r = sivi ? 4 : 6;
    if (parilti > 0) { yuvarlakDikdortgen(ctx, gv.x, gv.y, gv.w, gv.h, r); ctx.strokeStyle = alfaRenk(sicakRenk, 0.55 * parilti); ctx.lineWidth = 8; ctx.stroke(); }
    if (sivi) {
      // İnce metal kutu: içi sıcak su (üstü boş).
      yuvarlakDikdortgen(ctx, gv.x, gv.y, gv.w, gv.h, r); ctx.fillStyle = yuzey; ctx.fill();
      const suUst = gv.y + gv.h - gv.h * kutuDolu;
      ctx.fillStyle = alfaRenk(sicakRenk, 0.25); ctx.fillRect(gv.x, suUst, gv.w, gv.y + gv.h - suUst);
      yuvarlakDikdortgen(ctx, gv.x, gv.y, gv.w, gv.h, r); ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.stroke();
    } else {
      yuvarlakDikdortgen(ctx, gv.x, gv.y, gv.w, gv.h, r); ctx.fillStyle = bloktaRenk(s.sicakSira); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
    }
  }

  // Termometreler: çubuk, renkli sap ve sağa, göstergelere giden kablo.
  const sicakUst = Math.min(gv.y - 14, kap.y - 24);
  termometre(ctx, gv.x + gv.w / 2, sicakUst, uc, w, Math.min(20, sicakUst - 22), ink, sicakRenk);
  const sogukUst = kap.y - 24;
  termometre(ctx, ic.x + ic.w - ic.w * 0.14, sogukUst, icAlt - 10, w, Math.min(64, sogukUst - 22), ink, sogukRenk);
}

/** İki sıcaklığın zamanla değişimi: dikey eksen 0–100 °C; yatay eksende sayı yok. Dengede "Isıl denge" yazısı. */
function grafik(ctx, W, H, s, d, basladi) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, izgara = RENK.izgara, sicakRenk = RENK.isi, sogukRenk = RENK.vurgu;
  const sureNokta = 90, ornekler = [], tSon = basladi ? d.t : 0;
  for (let k = 0; k <= sureNokta; k++) { const st = durumHesapla(s, tSon * k / sureNokta); ornekler.push({ t: st.t, sicak: st.sicak, soguk: st.soguk }); }

  const baslikH = satirY(20), tickH = satirY(20), tickW = yaziGenisligi(ctx, "100", 20);
  const sol = tickW + 12, ust = baslikH + 8, alt = tickH + 8;
  const px = sol, py = ust, pw = Math.max(W - sol - 12, 10), ph = Math.max(H - ust - alt, 10);
  const sx = (t) => px + pw * (t / CANLANDIRMA), sy = (v) => py + ph - ph * (v / 100);

  // Kılavuz çizgileri ve dikey eksenin sayıları (20 °C'de bir).
  for (let k = 0; k <= 5; k++) {
    const deger = k * 20, y = sy(deger);
    if (k > 0) {
      ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + pw, y);
      ctx.strokeStyle = alfaRenk(izgara, 0.7); ctx.lineWidth = 1;
      kesikli(ctx, [6, 6], () => ctx.stroke());
    }
    yazi(ctx, sayi(deger, 0), px - 6, y, { boyut: 20, renk: ikincil, hiza: "right", taban: "middle" });
  }
  // Eksenler (oklu) ve adları.
  ok(ctx, px, py + ph, px, py - 6, { renk: ink, kalinlik: 2.5, hale: false });
  ok(ctx, px, py + ph, px + pw + 6, py + ph, { renk: ink, kalinlik: 2.5, hale: false });
  zenginYazi(ctx, "*T* (°C)", 2, 0, { boyut: 20, renk: ikincil, taban: "top" });
  yazi(ctx, "Zaman", px + pw, H, { boyut: 20, renk: ikincil, hiza: "right", taban: "bottom" });

  // Eğriler: önce soğuk sıvı, sonra sıcak madde (dengede üst üste biner).
  const son = ornekler[ornekler.length - 1];
  if (ornekler.length >= 2 && son.t > 0) {
    for (const [sicakMi, renk] of [[false, sogukRenk], [true, sicakRenk]]) {
      ctx.beginPath();
      ornekler.forEach((p, i) => { const x = sx(p.t), y = sy(sicakMi ? p.sicak : p.soguk); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.strokeStyle = renk; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }
  }
  // Başlangıç ve şimdiki noktalar.
  const ilk = ornekler[0];
  for (const [t, v, renk] of [[ilk.t, ilk.sicak, sicakRenk], [ilk.t, ilk.soguk, sogukRenk], [son.t, son.soguk, sogukRenk], [son.t, son.sicak, sicakRenk]]) {
    ctx.beginPath(); ctx.arc(sx(t), sy(v), 6, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
  }

  // Dengede: "Isıl denge" yazısı, eğrinin sonunun üstünde (yer yoksa altında).
  if (d.dengede) {
    const y = sy(s.denge), yukari = y - 12 - satirY(20) >= py;
    yazi(ctx, "Isıl denge", px + pw - 4, yukari ? y - 12 : y + 12, { boyut: 20, renk: ink, hiza: "right", taban: yukari ? "bottom" : "top" });
  }
}
