// Hâl değişimi: phaseChange deneyi (FİZ.9.4.3).
// Birebir taşıma: FizikKit/Simulations/PhaseChange/PhaseChangeExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/PhaseChange/PhaseChangeScene.swift (üstte kronometre, termometre ve kronometrenin ara zamanları; solda ısıtıcı, beher, katı parçalar,
// sıvı, kabarcık, buhar, termometre; sağda sıcaklık–zaman eğrisi; altta hâl bölgelerinin adları). Çizim serbest moddaki (simulasyonlar/phaseChange.js) çizimden alındı;
// fark: durum kabuğun `zaman`ından gelir, kronometrenin ara zamanları (tₑ, tₖ) ölçüm bitince yalnızca `okuma`daki (tablodaki, ölçüm hatalı) değeri yazar; yoksa "…".
// Birimler soru bankasındaki gibi: kütle g, öz ısı cal/(g·°C), erime ve buharlaşma ısısı cal/g, güç cal/s (1 cal = 4,2 J), sıcaklık °C, süre s.
// Ölçüm hatası yalnızca kronometre okumalarında (%1); hâl değişimi sıcaklıkları hatasız. Türetilmiş büyüklük yok. Canlandırma hızlandırılmış: 3,2–8 s. Yalnızca açık tema.
import * as model from "../../anim/isiSim.js";
export { ekSahneKur } from "../../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, yaziGenisligi, zenginYazi, yuvarlakDikdortgen, kesikli } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = " ";            // dar bölünmez boşluk (değer ile birim arası)
const DAR = " ", EKSI = "−";
const EN_UZUN_CANLANDIRMA = 8;   // s; sözleşmenin sınırı

export const MADDELER = [
  { ad: "Su", ilkSicaklik: -20, erimeNoktasi: 0, kaynamaNoktasi: 100, katiOzIsi: 0.5, siviOzIsi: 1.0, erimeIsisi: 80, buharlasmaIsisi: 540 },
  { ad: "Naftalin", ilkSicaklik: 20, erimeNoktasi: 80, kaynamaNoktasi: 218, katiOzIsi: 0.31, siviOzIsi: 0.40, erimeIsisi: 35, buharlasmaIsisi: 80 },
];

export const tanim = {
  id: "phaseChange",
  baslik: "Hâl değişimi",
  konular: ["g9-enerji-hal-degisimi"],
  parametreler: [
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "g", aralik: [50, 250], adim: 25, varsayilan: 100 },
    // Simgesi yok: tablo başlığında adı görünür.
    { id: "material", ad: "Madde", simge: "", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: MADDELER.map((m) => m.ad) },
    { id: "heaterPower", ad: "Isıtıcının gücü", simge: "*P*", birim: "cal/s", aralik: [25, 150], adim: 25, varsayilan: 50 },
  ],
  // Ölçüm hatası yalnızca kronometre okumalarında (%1). Hâl değişimi sıcaklıkları termometrenin yatay bölümlerde gösterdiği tam sayılardır (hata 0).
  olculen: [
    { id: "meltingTemperature", ad: "Erime sıcaklığı", simge: "*T*ₑ", birim: "°C", ondalik: 0, bagilHata: 0 },
    { id: "meltingTime", ad: "Erime süresi", simge: "*t*ₑ", birim: "s", ondalik: 1, bagilHata: 0.01 },
    { id: "boilingTemperature", ad: "Kaynama sıcaklığı", simge: "*T*ₖ", birim: "°C", ondalik: 0, bagilHata: 0 },
    { id: "boilingTime", ad: "Kaynama süresi", simge: "*t*ₖ", birim: "s", ondalik: 1, bagilHata: 0.01 },
  ],
  grafikler: [
    // Aynı madde ve güçte başlangıçtan geçen doğru; eğim Lₑ/P (buz, 50 cal/s: 1,6 s/g).
    { x: "mass", y: "meltingTime", orijin: true },
    // Aynı madde ve kütlede başlangıçtan geçen doğru; eğim erime için gereken ısı m·Lₑ (cal).
    { x: "heaterPower", y: "meltingTime", xDonusum: "ters", orijin: true },
    // Aynı madde ve güçte başlangıçtan geçen doğru; eğim Lₖ/P (su, 50 cal/s: 10,8 s/g).
    { x: "mass", y: "boilingTime", orijin: true },
    // Aynı madde ve kütlede başlangıçtan geçen doğru; eğim kaynama için gereken ısı m·Lₖ (cal).
    { x: "heaterPower", y: "boilingTime", xDonusum: "ters", orijin: true },
  ],
  sorular: [
    {
      tahmin: "Buz erirken ısıtıcı ısı vermeyi sürdürür. Erime sırasında termometre ne gösterir; verilen ısı nereye gider?",
      dene: `Madde su, kütle 100${NS}g, ısıtıcının gücü 50${NS}cal/s olsun. Ölçüm alın; sıcaklık–zaman eğrisinin katı + sıvı bölümünü izleyin.`,
      acikla: `Termometre erime boyunca 0${NS}°C'yi gösterir; erime 160${NS}s sürer ve buz bu sürede 50${NS}cal/s · 160${NS}s = 8000${NS}cal ısı alır. Bu ısı tanecikleri hızlandırmaz, aralarındaki bağları zayıflatır: taneciklerin ortalama kinetik enerjisi (sıcaklık) değişmez, potansiyel enerjileri ve iç enerji artar. Kaynamada da sıcaklık 100${NS}°C'de sabit kalır.`,
    },
    {
      tahmin: "Buzun kütlesi 2 katına çıkarsa erime süresi nasıl değişir?",
      dene: `Madde su, ısıtıcının gücü 50${NS}cal/s olsun. Kütleyi 50${NS}g'dan 250${NS}g'a kadar değiştirerek ölçüm alın; *t*ₑ–*m* ve *t*ₖ–*m* grafiklerini çizin.`,
      acikla: `Erime süresi de 2 katına çıkar: 100${NS}g buz 160${NS}s'de, 200${NS}g buz 320${NS}s'de erir. *t*ₑ–*m* grafiği başlangıç noktasından geçen bir doğrudur: erime için gereken ısı kütleyle doğru orantılıdır (*Q* = *m*·*L*). Erime sıcaklığı (0${NS}°C) kütleye bağlı değildir. Kaynama süresi de kütleyle doğru orantılıdır.`,
    },
    {
      tahmin: "Isıtıcının gücü 2 katına çıkarsa sıcaklık–zaman eğrisi nasıl değişir?",
      dene: `Madde su, kütle 100${NS}g olsun. Gücü 25${NS}cal/s, 50${NS}cal/s ve 100${NS}cal/s yaparak ölçüm alın; eğrileri karşılaştırın ve *t*ₑ–1/*P* grafiğini çizin.`,
      acikla: `Yatay bölümlerin sıcaklıkları (0${NS}°C ve 100${NS}°C) değişmez; her bölüm yarı sürede biter. 100${NS}g buzun erimesi 50${NS}cal/s ile 160${NS}s, 100${NS}cal/s ile 80${NS}s sürer: gereken ısı (8000${NS}cal) aynıdır, güçlü ısıtıcı bu ısıyı daha kısa sürede verir. *t*ₑ–1/*P* grafiği başlangıç noktasından geçen bir doğrudur; eğimi erime için gereken ısıdır (8000${NS}cal).`,
    },
    {
      tahmin: "Eşit kütlede buz ve naftalin aynı ısıtıcıyla ısıtılıyor. Erime sıcaklıkları ve erime süreleri aynı olur mu?",
      dene: `Kütle 100${NS}g, ısıtıcının gücü 50${NS}cal/s olsun. Önce suyla, sonra naftalinle ölçüm alın; *T*ₑ, *t*ₑ, *T*ₖ ve *t*ₖ sütunlarını karşılaştırın.`,
      acikla: `Olmaz. Buz 0${NS}°C'de, naftalin 80${NS}°C'de erir; su 100${NS}°C'de, naftalin 218${NS}°C'de kaynar. Naftalinin erimesi 70${NS}s sürer, buzunki 160${NS}s: naftalinin erime ısısı (35${NS}cal/g) buzunkinden (80${NS}cal/g) küçüktür. Hâl değişimi sıcaklıkları ve hâl değişimi için gereken ısı maddenin cinsine bağlıdır.`,
    },
  ],
  formuller: ["*Q* = *m*·*c*·Δ*T*", "*Q* = *m*·*L*", "*Q* = *P*·*t*"],
};

// ---- Model (PhaseChangeExperiment) ----
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
const sureHesap = (isi, guc) => (guc > 0 && Number.isFinite(isi) && isi > 0 ? isi / guc : 0);

/** Setup(settings): aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır, madde sırası yuvarlanır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const sira = sinir(Math.round(a.material), 0, MADDELER.length - 1);
  return { kutle: a.mass, sira, guc: a.heaterPower, madde: MADDELER[sira] };
}

/** Timeline: bölümlerin başlangıç ve bitiş anları (s, deneydeki zaman). */
export function zamanCizelgesi(s) {
  const m = Math.max(s.kutle, 0), p = s.guc > 0 ? s.guc : 1, md = s.madde;
  const erimeBasi = m * md.katiOzIsi * (md.erimeNoktasi - md.ilkSicaklik) / p;
  const erimeSonu = erimeBasi + sureHesap(m * md.erimeIsisi, p);
  const kaynamaBasi = erimeSonu + m * md.siviOzIsi * (md.kaynamaNoktasi - md.erimeNoktasi) / p;
  const kaynamaSonu = kaynamaBasi + sureHesap(m * md.buharlasmaIsisi, p);
  const kesir = (e, bas, son) => (!(e > bas) ? 0 : (!(son > bas) || !(e < son) ? 1 : (e - bas) / (son - bas)));
  const z = {
    s, erimeBasi, erimeSonu, kaynamaBasi, kaynamaSonu, toplam: kaynamaSonu,
    erimeSuresi: sureHesap(s.kutle * md.erimeIsisi, s.guc),
    kaynamaSuresi: sureHesap(s.kutle * md.buharlasmaIsisi, s.guc),
    koseler: [
      { t: 0, T: md.ilkSicaklik }, { t: erimeBasi, T: md.erimeNoktasi }, { t: erimeSonu, T: md.erimeNoktasi },
      { t: kaynamaBasi, T: md.kaynamaNoktasi }, { t: kaynamaSonu, T: md.kaynamaNoktasi },
    ],
    bolge(e) { return e < erimeBasi ? 0 : e < erimeSonu ? 1 : e < kaynamaBasi ? 2 : 3; },
    sicaklik(e) {
      const x = sinir(e, 0, kaynamaSonu), gucGram = s.guc / Math.max(s.kutle, 1e-9);
      switch (z.bolge(x)) {
        case 0: return Math.min(md.ilkSicaklik + gucGram * x / md.katiOzIsi, md.erimeNoktasi);
        case 1: return md.erimeNoktasi;
        case 2: return Math.min(md.erimeNoktasi + gucGram * (x - erimeSonu) / md.siviOzIsi, md.kaynamaNoktasi);
        default: return md.kaynamaNoktasi;
      }
    },
    erimisKesir: (e) => kesir(e, erimeBasi, erimeSonu),
    kaynamisKesir: (e) => kesir(e, kaynamaBasi, kaynamaSonu),
  };
  return z;
}

/** Hızlandırma katı: 1, 2, 5, 10, 20, 50… dizisinden, toplam ısıtmayı en çok 8 s'de gösteren en küçük değer. */
export function hizlandirma(toplam) {
  if (!Number.isFinite(toplam) || !(toplam > EN_UZUN_CANLANDIRMA)) return 1;
  let onluk = 1;
  while (onluk < 1e12) {
    for (const adim of [1, 2, 5]) if (toplam / (adim * onluk) <= EN_UZUN_CANLANDIRMA) return adim * onluk;
    onluk *= 10;
  }
  return toplam / EN_UZUN_CANLANDIRMA;
}

export function olc(ayar) {
  const s = kurulum(ayar), z = zamanCizelgesi(s);
  return { meltingTemperature: s.madde.erimeNoktasi, meltingTime: z.erimeSuresi, boilingTemperature: s.madde.kaynamaNoktasi, boilingTime: z.kaynamaSuresi };
}

/** Canlandırma süresi (s): toplam ısıtma süresi / hızlandırma katı (3,2–8 s). */
export function sure(ayar) { const top = zamanCizelgesi(kurulum(ayar)).toplam; return top / hizlandirma(top); }

/** State(at:): `zaman` ≤ 0 ya da sonlu değilse ısıtma başlamadı; sure ve sonrası kaynamanın sonu. */
export function durum(ayar, zaman) {
  const s = kurulum(ayar), z = zamanCizelgesi(s), toplam = z.toplam, hizlanma = hizlandirma(toplam);
  const t = Number.isFinite(zaman) ? Math.max(zaman, 0) : 0;
  const bitti = t * hizlanma >= toplam * (1 - 1e-9);
  const gecen = bitti ? toplam : t * hizlanma;
  const erimeBitti = gecen >= z.erimeSonu * (1 - 1e-12);
  return {
    z, t, gecen, hizlanma, sicaklik: z.sicaklik(gecen), bolge: z.bolge(gecen),
    erimisKesir: z.erimisKesir(gecen), kaynamisKesir: bitti ? 1 : z.kaynamisKesir(gecen),
    isi: s.guc * gecen,
    erimeSuresi: erimeBitti ? z.erimeSuresi : null, kaynamaSuresi: bitti ? z.kaynamaSuresi : null,
    isitiyor: t > 0 && !bitti, bitti,
  };
}

// ---- Biçim (TRFormat) ----
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  const carpan = 10 ** Math.max(0, Math.min(ond, 9)), olcekli = Math.round(Math.abs(v) * carpan);
  const tam = Math.floor(olcekli / carpan), kes = olcekli % carpan, duz = String(tam);
  let r = duz.length > 4 ? duz.replace(/\B(?=(\d{3})+(?!\d))/g, DAR) : duz;
  if (ond > 0 && kes > 0) r += "," + String(kes).padStart(ond, "0").replace(/0+$/, "");
  return (v < 0 && olcekli > 0 ? EKSI : "") + r;
}
const nicelik = (v, birim, ond) => sayi(v, ond) + DAR + birim;

// ---- Sahne (PhaseChangeScene) ----
const BOLGE_ADLARI = ["katı", "katı + sıvı", "sıvı", "sıvı + gaz"];
const BOLGE_RENKLERI = [RENK.vurgu, RENK.dalgalar, RENK.optik, RENK.isi];   // accent, dalgalar, optik, isi
const KENAR = RENK.cizgi;   // Theme.Palette.border
const satirY = (boyut) => Math.round(boyut * 1.2);   // SwiftUI satır yüksekliği (yaklaşık)

/** 1, 2, 5 × 10ⁿ dizisinden raw'a eşit ya da ondan büyük en küçük adım. */
function guzelAdim(ham) {
  if (!Number.isFinite(ham) || !(ham > 0)) return 1;
  const onluk = 10 ** Math.floor(Math.log10(ham));
  for (const f of [1, 2, 5, 10]) if (f * onluk >= ham * (1 - 1e-9)) return f * onluk;
  return 10 * onluk;
}
const kesisir = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (ısıtıcı kapalı, madde katı ve ilk sıcaklıkta). `okuma` yalnızca kaynama bitince kullanılır. */
export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab }) {
  model.zemin(ctx,w,h);
  const s = kurulum(ayar), basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const bitti = basladi && d.bitti;
  const okunanErime = bitti ? (okuma?.meltingTime ?? null) : null, okunanKaynama = bitti ? (okuma?.boilingTime ?? null) : null;
  const gecen = basladi ? d.gecen : 0;
  const aralik = 8;   // Theme.Spacing.xs

  // Göstergeler (üst), bölge adları (alt), ortada beher ve eğri.
  const g = gostergeler(ctx, w, d, basladi, bitti, okunanErime, okunanKaynama, gecen);
  const yaz = bolgeYerlesimi(ctx, w, basladi ? d.bolge : -1);
  const orta = h - g.yuk - yaz.yuk - 2 * aralik;
  gostergeCiz(ctx, g);
  const ortaY = g.yuk + aralik;
  const beherW = Math.max(Math.min(w * 0.32, 300), 120);
  ctx.save(); ctx.translate(0, ortaY); ctx.beginPath(); ctx.rect(0, 0, beherW, orta); ctx.clip();
  beherCiz(ctx, beherW, orta, s, d, basladi, lab); ctx.restore();
  ctx.save(); ctx.translate(beherW + 16, ortaY); ctx.beginPath(); ctx.rect(0, 0, w - beherW - 16, orta); ctx.clip();
  egriCiz(ctx, w - beherW - 16, orta, d, basladi ? d.gecen : 0); ctx.restore();
  ctx.save(); ctx.translate(0, ortaY + orta + aralik); bolgeCiz(ctx, w, yaz, basladi ? d.bolge : -1); ctx.restore();
}

// ---- Göstergeler: kronometre, termometre, kronometrenin ara zamanları ----
/** Ara zaman: bitince tablodaki (yoksa "…"); sürerken bölüm bittiyse modelinki; yoksa "—". */
function aralikMetni(bitti, okunan, calisan) {
  if (bitti) return okunan != null ? nicelik(okunan, "s", 1) : "…";
  return calisan != null ? nicelik(calisan, "s", 1) : "—";
}

function gostergeler(ctx, w, d, basladi, bitti, okunanErime, okunanKaynama, gecen) {
  const erime = aralikMetni(bitti, okunanErime, basladi ? d.erimeSuresi : null), kaynama = aralikMetni(bitti, okunanKaynama, basladi ? d.kaynamaSuresi : null);
  const olcuG = (metin, boyut, kalin) => yaziGenisligi(ctx, metin, boyut, kalin);
  const kutuW = (w - 2 * 8) / 3, ic = kutuW - 16, simge = 28;
  const metinler = [nicelik(gecen, "s", 0), nicelik(d.sicaklik, "°C", 1)];
  const lapGenislik = (k) => Math.max(...[`*t*ₑ = ${erime}`, `*t*ₖ = ${kaynama}`].map((m) => olcuG(ctx, m.replace(/\*/g, ""), 24 * k, false)));
  // shrinkable(label): sığmazsa hepsi birlikte küçülür; en çok 20/28.
  let k = 1;
  const gerek = (k_) => Math.max(simge * k_ + 6 + olcuG(ctx, metinler[0], 28 * k_, true), simge * k_ + 6 + olcuG(ctx, metinler[1], 28 * k_, true), lapGenislik(k_));
  if (gerek(1) > ic) k = Math.max(20 / 28, ic / gerek(1));
  const yuk = Math.max(satirY(28 * k), 2 * satirY(24 * k)) + 16;
  return { ctx, kutuW, k, erime, kaynama, metinler, yuk, kayit: okunanErime != null && okunanKaynama != null };
}

function gostergeCiz(ctx, g) {
  const { kutuW, k, yuk } = g;
  const kutu = (x, vurgulu) => {
    yuvarlakDikdortgen(ctx, x, 0, kutuW, yuk, 20);
    ctx.fillStyle = RENK.yuzey; ctx.fill();
    ctx.strokeStyle = vurgulu ? RENK.vurgu : KENAR; ctx.lineWidth = vurgulu ? 3 : 1.5; ctx.stroke();
  };
  const orta = yuk / 2, sz = 28 * k;
  kutu(0, false);
  kronometreSimgesi(ctx, 8 + sz / 2, orta, sz);
  yazi(ctx, g.metinler[0], 8 + sz + 6, orta, { boyut: 28 * k, kalin: true, renk: RENK.yazi, taban: "middle" });
  const x2 = kutuW + 8;
  kutu(x2, false);
  termometreSimgesi(ctx, x2 + 8 + sz / 2, orta, sz);
  yazi(ctx, g.metinler[1], x2 + 8 + sz + 6, orta, { boyut: 28 * k, kalin: true, renk: RENK.yazi, taban: "middle" });
  const x3 = 2 * (kutuW + 8);
  kutu(x3, g.kayit);
  const lapRenk = g.kayit ? RENK.vurgu : RENK.yazi, lh = satirY(24 * k);
  zenginYazi(ctx, `*t*ₑ = ${g.erime}`, x3 + 8, orta - lh / 2, { boyut: 24 * k, renk: lapRenk, taban: "middle" });
  zenginYazi(ctx, `*t*ₖ = ${g.kaynama}`, x3 + 8, orta + lh / 2, { boyut: 24 * k, renk: lapRenk, taban: "middle" });
}


function kronometreSimgesi(ctx, cx, cy, b) {
  ctx.save(); ctx.strokeStyle = RENK.yazi; ctx.fillStyle = RENK.yazi; ctx.lineWidth = Math.max(b / 14, 1.5); ctx.lineCap = "round";
  const r = b * 0.38, my = cy + b * 0.06;
  ctx.beginPath(); ctx.arc(cx, my, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, my - r); ctx.lineTo(cx, my - r - b * 0.12); ctx.moveTo(cx - b * 0.1, my - r - b * 0.12); ctx.lineTo(cx + b * 0.1, my - r - b * 0.12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(cx + r * 0.5, my - r * 0.5); ctx.stroke();
  ctx.restore();
}

function termometreSimgesi(ctx, cx, cy, b) {
  ctx.save(); ctx.strokeStyle = RENK.yazi; ctx.fillStyle = RENK.yazi; ctx.lineWidth = Math.max(b / 14, 1.5); ctx.lineCap = "round";
  const ust = cy - b * 0.46, alt = cy + b * 0.22, r = b * 0.2;
  ctx.beginPath(); ctx.moveTo(cx - r * 0.45, alt - r * 0.5); ctx.lineTo(cx - r * 0.45, ust + r * 0.45);
  ctx.arc(cx, ust + r * 0.45, r * 0.45, Math.PI, 0); ctx.lineTo(cx + r * 0.45, alt - r * 0.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, alt + r * 0.35, r, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx, alt); ctx.lineTo(cx, cy - b * 0.1); ctx.stroke();
  ctx.restore();
}

// ---- Hâl bölgeleri (adlar, eğrideki renkleriyle; o anki bölge kalın ve renkli kenarlı) ----
function bolgeYerlesimi(ctx, w, simdiki) {
  const ogeW = (i) => 22 + 8 + yaziGenisligi(ctx, BOLGE_ADLARI[i], 20, i === simdiki) + 8;
  const genislik = [0, 1, 2, 3].map(ogeW);
  const tek = genislik.reduce((a, b) => a + b, 0) + 3 * 16;
  if (tek <= w) return { ikiSatir: false, genislik, yuk: satirY(20) };
  return { ikiSatir: true, genislik, yuk: 2 * satirY(20) + 4 };
}

function bolgeCiz(ctx, w, yaz, simdiki) {
  const { genislik } = yaz, sh = satirY(20);
  let yer;
  if (!yaz.ikiSatir) {
    const toplam = genislik.reduce((a, b) => a + b, 0) + 3 * 16;
    let x = (w - toplam) / 2;
    yer = genislik.map((g) => { const r = { x, y: 0 }; x += g + 16; return r; });
  } else {
    const c0 = Math.max(genislik[0], genislik[2]), c1 = Math.max(genislik[1], genislik[3]);
    const x0 = (w - (c0 + 16 + c1)) / 2;
    yer = [{ x: x0, y: 0 }, { x: x0 + c0 + 16, y: 0 }, { x: x0, y: sh + 4 }, { x: x0 + c0 + 16, y: sh + 4 }];
  }
  for (let i = 0; i < 4; i++) {
    const { x, y } = yer[i], renk = BOLGE_RENKLERI[i], simdi = i === simdiki;
    yuvarlakDikdortgen(ctx, x + 4, y + sh / 2 - 4, 22, 8, 4); ctx.fillStyle = renk; ctx.fill();
    yazi(ctx, BOLGE_ADLARI[i], x + 4 + 22 + 8, y + sh / 2, { boyut: 20, kalin: simdi, renk: simdi ? renk : RENK.ikincil, taban: "middle" });
    if (simdi) {
      yuvarlakDikdortgen(ctx, x - 2, y - 2, genislik[i] + 4, sh + 4, (sh + 4) / 2);
      ctx.strokeStyle = renk; ctx.lineWidth = 2; ctx.stroke();
    }
  }
}

// ---- Beher: ısıtıcı, madde, kabarcıklar, buhar, termometre ----
function beherCiz(ctx, width, height, s, d, basladi, lab) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, sicak = RENK.kuvvet, levhaRenk = RENK.genel;
  const su = s.sira === 0;
  const kati = su ? RENK.vurgu : RENK.genel, sivi = su ? RENK.vurgu : RENK.enerji;
  const cizgi = 3;
  const baslik = `${s.madde.ad}, ${nicelik(s.kutle, "g", 0)}`;
  const guc = nicelik(s.guc, "cal/s", 0);
  const hizNotu = `${sayi(d.hizlanma, 0)} kat hızlı`;
  const isitiyor = d.isitiyor, kaynarken = isitiyor && d.bolge === 3;
  const kutlePayi = s.kutle / 250;
  const katiPayi = 1 - d.erimisKesir, siviPayi = Math.max(d.erimisKesir - d.kaynamisKesir, 0);
  const parcaSayisi = Math.max(Math.round(s.kutle / 25), 2);
  const gorunen = Math.ceil(parcaSayisi * katiPayi);
  const an = d.t;

  const kenar = 4, satir = satirY(20);
  // Üstte yazılar; altta ısıtıcı; ortada beher.
  let yaziAlt = kenar;
  if (yaziGenisligi(ctx, baslik, 20) <= width - 2 * kenar) {
    yazi(ctx, baslik, width / 2, kenar, { boyut: 20, renk: ink, hiza: "center", taban: "top" });
    yaziAlt += satir + 2;
  }
  if (basladi && yaziGenisligi(ctx, hizNotu, 20) <= width - 2 * kenar) yazi(ctx, hizNotu, width / 2, yaziAlt, { boyut: 20, renk: ikincil, hiza: "center", taban: "top" });
  yaziAlt += satir + 6;

  const levhaY = height - kenar - 30, levhaX = width * 0.06, levhaW = width * 0.88;
  const beherW = Math.min(width * 0.64, 220);
  const beherAlt = levhaY - 3;
  const beherH = Math.max(Math.min((beherAlt - yaziAlt) * 0.62, beherW * 1.25), 30);
  const beherUst = beherAlt - beherH;
  const sol = width / 2 - beherW / 2, sag = width / 2 + beherW / 2;
  const icSol = sol + 3, icW = beherW - 6, icAlt = beherAlt - 3;

  if (lab?.ciz(ctx, g => model.hal(g,width/2,beherW/2,beherUst-16,beherAlt-19,s,d,parcaSayisi,katiPayi,siviPayi,kaynarken))) {
    yazi(ctx, guc, width/2, levhaY+18, { boyut: 18, kalin: true, renk: ink, hiza: "center", taban: "middle" });
    return;
  }
  // Isıtıcı: gövde, çalışırken kızaran üst yüz, gücü.
  yuvarlakDikdortgen(ctx, levhaX, levhaY, levhaW, 30, 6);
  ctx.fillStyle = alfaRenk(levhaRenk, 0.35); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.strokeStyle = isitiyor ? sicak : alfaRenk(ink, 0.6); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(levhaX + 6, levhaY + 1.5); ctx.lineTo(levhaX + levhaW - 6, levhaY + 1.5); ctx.stroke(); ctx.restore();
  yazi(ctx, guc, levhaX + levhaW / 2, levhaY + 15 + 2, { boyut: 20, kalin: true, renk: isitiyor ? sicak : ink, hiza: "center", taban: "middle" });

  // Sıvı: yüksekliği sıvı kütlesiyle (250 g beherin %70'i).
  const tamYukseklik = (beherH - 8) * 0.7;
  const siviYuk = tamYukseklik * kutlePayi * siviPayi;
  const siviUst = icAlt - siviYuk;
  if (siviYuk > 0.5) {
    ctx.fillStyle = alfaRenk(sivi, 0.35); ctx.fillRect(icSol, siviUst, icW, siviYuk);
    ctx.beginPath(); ctx.moveTo(icSol, siviUst); ctx.lineTo(icSol + icW, siviUst); ctx.strokeStyle = sivi; ctx.lineWidth = 2; ctx.stroke();
  }

  // Katı parçalar: kütleyle sayısı (2–10), eridikçe azalır; dipte sıra sıra.
  const satirdaki = 4;
  const parca = Math.min(icW / (satirdaki + 1.2), Math.max(tamYukseklik / 3, 8));
  const bosluk = (icW - satirdaki * parca) / (satirdaki + 1);
  for (let i = 0; i < Math.max(gorunen, 0); i++) {
    const sr = Math.floor(i / satirdaki), sut = i % satirdaki;
    const x = icSol + bosluk + sut * (parca + bosluk) + (sr % 2 === 1 ? bosluk / 2 : 0);
    const y = icAlt - (sr + 1) * (parca * 0.9) - 1;
    yuvarlakDikdortgen(ctx, x, y, parca, parca * 0.85, parca * 0.18);
    ctx.fillStyle = alfaRenk(kati, 0.28); ctx.fill();
    ctx.strokeStyle = kati; ctx.lineWidth = 1.5; ctx.stroke();
  }

  // Kaynarken kabarcıklar (sıvının içinde yükselir).
  if (kaynarken && siviYuk > 6) {
    ctx.beginPath();
    for (let k = 0; k < 9; k++) {
      const tohum = k, fx = (tohum * 0.618034) % 1, yuksel = (tohum * 0.371 + an * 0.9) % 1;
      const r = 2.5 + ((tohum * 0.47) % 1) * 2.5;
      const x = icSol + r + fx * (icW - 2 * r), y = icAlt - r - yuksel * Math.max(siviYuk - 2 * r, 0);
      ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.strokeStyle = sivi; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // Kapalı kap: buhar kapağın altında toplanır; sayısı buharlaşan kısımla artar.
  const buharSayisi = Math.round(d.kaynamisKesir * 36) + (kaynarken ? 3 : 0);
  if (buharSayisi > 0) {
    const gazUst = beherUst + 8, gazAlt = Math.max(Math.min(siviUst - 4, icAlt - 6), gazUst + 6);
    ctx.beginPath();
    for (let k = 0; k < buharSayisi; k++) {
      const tohum = k + 1, fx = (tohum * 0.618034) % 1, fy = (tohum * 0.381966 + 0.17) % 1;
      const sx = Math.sin(an * 2.1 + tohum * 1.7) * 5, sy = Math.cos(an * 1.8 + tohum * 2.3) * 5;
      const x = icSol + 5 + fx * (icW - 10) + sx, y = gazUst + fy * (gazAlt - gazUst) + sy;
      const cx = Math.min(Math.max(x, icSol + 3), icSol + icW - 3), cy = Math.min(Math.max(y, gazUst), gazAlt);
      ctx.moveTo(cx + 3, cy); ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    }
    ctx.fillStyle = alfaRenk(ikincil, 0.55); ctx.fill();
  }

  // Termometre: beherin sağ yanından dibe iner.
  const termoX = sag - beherW * 0.18, govdeUst = Math.max(beherUst - 24, yaziAlt), ampulY = icAlt - 9;
  yuvarlakDikdortgen(ctx, termoX - 4, govdeUst, 8, Math.max(ampulY - govdeUst, 0), 4);
  ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(termoX, ampulY, 6, 0, Math.PI * 2); ctx.fillStyle = sicak; ctx.fill();

  // Beher: cam çeper ve ağız.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(sol - 6, beherUst); ctx.lineTo(sol, beherUst + 6); ctx.lineTo(sol, beherAlt); ctx.lineTo(sag, beherAlt); ctx.lineTo(sag, beherUst);
  ctx.strokeStyle = ikincil; ctx.lineWidth = cizgi; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  ctx.restore();

  // Kapak (tıpa).
  yuvarlakDikdortgen(ctx, sol - 8, beherUst - 9, beherW + 16, 9, 3);
  ctx.fillStyle = alfaRenk(levhaRenk, 0.55); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
}

// ---- Sıcaklık–zaman eğrisi ----
function egriCiz(ctx, W, H, d, gecenSure) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, izgara = RENK.izgara;
  const z = d.z, madde = z.s.madde, koseler = z.koseler;
  const toplam = Math.max(z.toplam, 1e-9), simdi = Math.min(Math.max(gecenSure, 0), toplam);
  const anahtar = [madde.ilkSicaklik, madde.erimeNoktasi, madde.kaynamaNoktasi];
  const alt = madde.ilkSicaklik, ust = madde.kaynamaNoktasi, aciklik = Math.max(ust - alt, 1);
  const yMin = alt - 0.08 * aciklik, yMax = ust + 0.12 * aciklik;
  const etiketH = satirY(20);
  const etiketW = Math.max(...anahtar.map((T) => yaziGenisligi(ctx, sayi(T, 0), 20)), 0) || 30;
  const px = etiketW + 10, py = etiketH + 6, pw = Math.max(W - etiketW - 22, 20), ph = Math.max(H - 2 * etiketH - 14, 20);
  const sx = (t) => px + (t / toplam) * pw, sy = (T) => py + ph - ((T - yMin) / (yMax - yMin)) * ph;

  // Kılavuz çizgileri (erime ve kaynama sıcaklıkları).
  ctx.save();
  ctx.beginPath();
  for (const T of anahtar.slice(1)) { ctx.moveTo(px, sy(T)); ctx.lineTo(px + pw, sy(T)); }
  ctx.strokeStyle = izgara; ctx.lineWidth = 1;
  kesikli(ctx, [6, 6], () => ctx.stroke());
  // Düşey eksen etiketleri: önce erime ve kaynama, sonra ilk sıcaklık (üst üste binecekse atlanır).
  const cizilen = [];
  for (const T of [anahtar[1], anahtar[2], anahtar[0]]) {
    const y = sy(T), yari = Math.max(etiketH / 2 - 1, 1), bant = [y - yari, y + yari];
    if (cizilen.some((b) => b[0] <= bant[1] && bant[0] <= b[1])) continue;
    yazi(ctx, sayi(T, 0), px - 6, y, { boyut: 20, renk: ikincil, hiza: "right", taban: "middle" });
    cizilen.push(bant);
  }

  // Eksenler ve adları.
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + ph); ctx.lineTo(px + pw, py + ph);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.lineCap = "butt"; ctx.lineJoin = "miter"; ctx.stroke();
  zenginYazi(ctx, "*T* (°C)", px - 6, py - 4, { boyut: 20, renk: ink, taban: "bottom" });
  const xBaslik = "*t* (s)", xbw = yaziGenisligi(ctx, "t (s)", 20);
  const xKutu = { x: px + pw + 10 - xbw, y: py + ph + 4, w: xbw, h: etiketH };
  zenginYazi(ctx, xBaslik, px + pw + 10, py + ph + 4, { boyut: 20, renk: ink, hiza: "right", taban: "top" });

  // Yatay eksenin çentikleri: 1-2-5 dizisinden adım, etiketler en az 70 nokta arayla.
  const enCok = Math.max(Math.floor(pw / 70), 1), adim = guzelAdim(toplam / enCok);
  ctx.beginPath();
  for (let k = 0; k * adim <= toplam * (1 + 1e-9) && k < 100; k++) {
    const tt = k * adim, x = sx(tt);
    ctx.moveTo(x, py + ph); ctx.lineTo(x, py + ph + 6);
    const metin = sayi(tt, 0), gw = yaziGenisligi(ctx, metin, 20);
    const kutu = { x: x - gw / 2, y: py + ph + 4, w: gw, h: etiketH };
    if (!kesisir({ x: kutu.x - 4, y: kutu.y, w: kutu.w + 8, h: kutu.h }, xKutu) && kutu.x + kutu.w <= W) {
      yazi(ctx, metin, x, py + ph + 4, { boyut: 20, renk: ikincil, hiza: "center", taban: "top" });
    }
  }
  ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();

  // Eğri: her bölüm hâl bölgesinin renginde, şimdiki ana kadar.
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 4;
  for (let i = 0; i < koseler.length - 1; i++) {
    if (!(simdi > koseler[i].t)) continue;
    const bitis = Math.min(simdi, koseler[i + 1].t);
    ctx.beginPath(); ctx.moveTo(sx(koseler[i].t), sy(koseler[i].T)); ctx.lineTo(sx(bitis), sy(z.sicaklik(bitis)));
    ctx.strokeStyle = BOLGE_RENKLERI[Math.min(i, 3)]; ctx.stroke();
  }
  const cx = sx(simdi), cy = sy(z.sicaklik(simdi));
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fillStyle = BOLGE_RENKLERI[Math.min(z.bolge(simdi), 3)]; ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}
