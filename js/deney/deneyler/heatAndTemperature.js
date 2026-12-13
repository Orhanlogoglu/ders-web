// Isı ve sıcaklık değişimi: heatAndTemperature deneyi (FİZ.9.4.2; FİZ.9.4.1 ile ilişkili).
// Birebir taşıma: FizikKit/Simulations/HeatAndTemperature/HeatAndTemperatureExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/HeatAndTemperature/HeatAndTemperatureScene.swift (üstte kronometre/termometre/ısıtıcı göstergeleri; beher ya da alüminyum blok,
// daldırma ısıtıcısı, cam termometre ve ölçeği, ΔT oku, C ve madde yazısı, "100 kat hızlı" notu). Çizim serbest moddaki (simulasyonlar/heatAndTemperature.js) panelden alındı;
// fark: durum kabuğun `zaman`ından gelir, ısıtma bitince termometre ve göstergesi yalnızca `okuma`daki (tablodaki, ölçüm hatalı) son sıcaklığı yazar; yoksa "…".
// Birimler soru bankasındaki gibi: kütle g, öz ısı cal/(g·°C), ısı cal, güç cal/s (1 cal = 4,2 J). Model: Q = P·t (P = 10 cal/s), ΔT = Q/(m·c), T = 20 °C + ΔT.
// Ölçüm hatası yalnızca son sıcaklıkta (%0,5). Canlandırma 100 kat hızlı: 0,3–6 s. Yalnızca açık tema.
import * as model from "../../anim/isiSim.js";
export { ekSahneKur } from "../../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, yaziGenisligi, zenginYazi, yuvarlakDikdortgen, kesikli, ok } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = " ";            // dar bölünmez boşluk (değer ile birim arası)
const DAR = " ", EKSI = "−";
const ISITICI_GUCU = 10;        // P (cal/s)
const ILK_SICAKLIK = 20;        // T₀ (°C)
const HIZLANDIRMA = 100;        // 1 s canlandırma = 100 s ısıtma

/** Ölçüm hatasız ısı birimi cal; öz ısı cal/(g·°C). */
export const MADDELER = [
  { ad: "Su", ozIsi: 1.0, yogunluk: 1.0, kati: false, termometreEnCok: 100 },
  { ad: "Sıvı yağ", ozIsi: 0.5, yogunluk: 0.92, kati: false, termometreEnCok: 150 },
  { ad: "Alüminyum", ozIsi: 0.21, yogunluk: 2.7, kati: true, termometreEnCok: 350 },
];

export const tanim = {
  id: "heatAndTemperature",
  baslik: "Isı ve sıcaklık değişimi",
  konular: ["g9-enerji-isi-oz-isi-isi-sigasi", "g9-enerji-ic-enerji-isi-ve-sicaklik"],
  parametreler: [
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "g", aralik: [100, 500], adim: 50, varsayilan: 200 },
    // Simgesi yok: tablo başlığında adı görünür.
    { id: "material", ad: "Madde", simge: "", birim: "", aralik: [0, 2], adim: 1, varsayilan: 0, secenekler: MADDELER.map((m) => m.ad), secenekNotlari: MADDELER.map((m) => "c = " + String(m.ozIsi).replace(".", ",")) },
    { id: "heatingTime", ad: "Isıtma süresi", simge: "*t*", birim: "s", aralik: [30, 600], adim: 30, varsayilan: 300 },
  ],
  // Ölçüm hatası yalnızca termometrenin okuduğu son sıcaklıkta. ΔT ve Q öğrencinin hesabıdır (hata 0, turet).
  olculen: [
    { id: "finalTemperature", ad: "Son sıcaklık", simge: "*T*", birim: "°C", ondalik: 1, bagilHata: 0.005 },
    { id: "temperatureChange", ad: "Sıcaklık değişimi", simge: "Δ*T*", birim: "°C", ondalik: 1, bagilHata: 0 },
    { id: "heat", ad: "Verilen ısı", simge: "*Q*", birim: "cal", ondalik: 0, bagilHata: 0 },
  ],
  grafikler: [
    // Aynı madde ve kütlede başlangıçtan geçen doğru; eğim P/(m·c) (200 g suda 0,05 °C/s).
    { x: "heatingTime", y: "temperatureChange", orijin: true },
    // Aynı madde ve sürede başlangıçtan geçen doğru; eğim Q/c (g·°C).
    { x: "mass", y: "temperatureChange", xDonusum: "ters", orijin: true },
    // Aynı madde ve kütlede başlangıçtan geçen doğru; eğim ısı sığası C = m·c (cal/°C).
    { x: "temperatureChange", y: "heat", orijin: true },
  ],
  sorular: [
    {
      tahmin: "Aynı ısıtıcıyla aynı süre ısıtılan suyun kütlesi 2 katına çıkarsa sıcaklık artışı nasıl değişir?",
      dene: `Madde su, ısıtma süresi 300${NS}s olsun. Kütleyi 100${NS}g, 200${NS}g, 300${NS}g ve 400${NS}g yaparak ölçüm alın; Δ*T*–1/*m* grafiğini çizin.`,
      acikla: `Sıcaklık artışı yarıya iner: 100${NS}g su 30${NS}°C, 200${NS}g su 15${NS}°C ısınır. Özdeş ısıtıcı eşit sürede eşit ısı verir (3000${NS}cal); bu ısı 2 kat kütleye dağılır. Δ*T*–1/*m* grafiği başlangıç noktasından geçen bir doğrudur: eşit ısı alan aynı maddede sıcaklık artışı kütleyle ters orantılıdır.`,
    },
    {
      tahmin: "Eşit kütlede su ve sıvı yağ aynı ısıtıcıyla aynı süre ısıtılıyor. Hangisinin sıcaklığı daha çok artar?",
      dene: `Kütle 200${NS}g, ısıtma süresi 300${NS}s olsun. Önce suyla, sonra sıvı yağla, sonra alüminyumla ölçüm alın; Δ*T* sütununu karşılaştırın.`,
      acikla: `Sıvı yağın sıcaklığı daha çok artar: su 15${NS}°C, sıvı yağ 30${NS}°C, alüminyum yaklaşık 71${NS}°C ısınır. Üçü de eşit ısı (3000${NS}cal) alır; sıcaklık artışını maddenin cinsi belirler. Öz ısısı küçük olan maddenin sıcaklığı daha çok artar: su 1${NS}cal/(g·°C), sıvı yağ 0,5${NS}cal/(g·°C), alüminyum 0,21${NS}cal/(g·°C).`,
    },
    {
      tahmin: `100${NS}g su 150${NS}s, 200${NS}g su 300${NS}s ısıtılıyor. Hangisi daha çok ısı alır, hangisinin sıcaklığı daha çok artar? Isı ile sıcaklık aynı şey mi?`,
      dene: `Madde su olsun. Önce 100${NS}g ve 150${NS}s, sonra 200${NS}g ve 300${NS}s ile ölçüm alın; *Q* ve Δ*T* sütunlarını karşılaştırın.`,
      acikla: `200${NS}g su 2 kat ısı alır (3000${NS}cal'e karşı 1500${NS}cal), ama iki suyun da sıcaklığı 15${NS}°C artar. Isı, aktarılan enerjidir (cal); sıcaklık, taneciklerin ortalama kinetik enerjisinin göstergesidir (°C). Aynı sıcaklık artışı için kütlesi büyük suya daha çok ısı gerekir: ısı ile sıcaklık aynı şey değildir.`,
    },
    {
      tahmin: "Isıtma süresi 2 katına çıkarsa suyun sıcaklık artışı nasıl değişir?",
      dene: `200${NS}g su için ısıtma süresini 60${NS}s'den 600${NS}s'ye kadar değiştirerek ölçüm alın; Δ*T*–*t* ve *Q*–Δ*T* grafiklerini çizin.`,
      acikla: `2 katına çıkar: ısıtıcı her saniye 10${NS}cal ısı verir, verilen ısı süreyle doğru orantılıdır. Δ*T*–*t* grafiği başlangıç noktasından geçen bir doğrudur. *Q*–Δ*T* grafiğinin eğimi suyun ısı sığasıdır: *C* = *m*·*c* = 200${NS}g · 1${NS}cal/(g·°C) = 200${NS}cal/°C.`,
    },
  ],
  formuller: ["*Q* = *P*·*t*", "*Q* = *m*·*c*·Δ*T*", "*C* = *m*·*c*"],
};

// ---- Model (HeatAndTemperatureExperiment) ----
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
const isiVer = (sn) => (Number.isFinite(sn) && sn > 0 ? ISITICI_GUCU * sn : 0);
const sicaklikDegisimi = (isi, sigasi) => (sigasi > 0 && Number.isFinite(isi) ? isi / sigasi : 0);

/** Setup(settings): aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır, madde sırası yuvarlanır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const sira = sinir(Math.round(a.material), 0, MADDELER.length - 1);
  const madde = MADDELER[sira], kutle = a.mass, sure = a.heatingTime;
  const sigasi = kutle * madde.ozIsi, isi = isiVer(sure), degisim = sicaklikDegisimi(isi, sigasi);
  return { kutle, sira, sure, madde, sigasi, isi, degisim, sonSicaklik: ILK_SICAKLIK + degisim };
}

export function olc(ayar) {
  const s = kurulum(ayar);
  return { finalTemperature: s.sonSicaklik, temperatureChange: s.degisim, heat: s.isi };
}

/** Türetilmiş büyüklükler, öğrencinin hesabıyla: ΔT = T − T₀ (tablodaki hatalı, yuvarlanmış son sıcaklıktan), Q = P·t (ayardan). */
export function turet(degerler, ayar) {
  const s = kurulum(ayar), r = { ...degerler };
  r.heat = s.isi;
  const T = degerler.finalTemperature;
  if (Number.isFinite(T)) r.temperatureChange = T - ILK_SICAKLIK;
  return r;
}

/** Canlandırma süresi (s): ısıtma süresi / 100 (0,3–6 s). */
export function sure(ayar) { return kurulum(ayar).sure / HIZLANDIRMA; }

/** State(at:): `zaman` ≤ 0 ya da sonlu değilse ısıtma başlamadı (20 °C); sure ve sonrası son durum. */
export function durum(ayar, zaman) {
  const s = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.max(zaman, 0) : 0;
  const toplam = s.sure, gecen = Math.min(t * HIZLANDIRMA, toplam), bitti = gecen >= toplam - 1e-9;
  const verilen = isiVer(gecen), artis = sicaklikDegisimi(verilen, s.sigasi);
  return {
    zaman: t, gecen: bitti ? toplam : gecen, isi: bitti ? s.isi : verilen,
    sicaklik: bitti ? s.sonSicaklik : ILK_SICAKLIK + artis, isitiyor: t > 0 && !bitti, bitti,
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

// ---- Sahne (HeatAndTemperatureScene) ----
const KENAR = RENK.cizgi;
const satirY = (boyut) => Math.round(boyut * 1.2);

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (ısıtıcı kapalı, 20 °C, 0 s). `okuma` yalnızca ısıtma bitince kullanılır. */
export function sahne(ctx, W, H, { ayar, zaman = null, okuma = null, lab }) {
  model.zemin(ctx,W,H);
  const s = kurulum(ayar), basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const bittiMi = basladi && d.bitti;
  const okunan = bittiMi ? (okuma?.finalTemperature ?? null) : null;
  // Termometrenin çizilen sıcaklığı: bitince tablodaki, sürerken o anki.
  const cizilen = okunan ?? d.sicaklik;
  const ondalik = tanim.olculen[0].ondalik;
  const sicaklikMetni = bittiMi ? (okunan !== null ? nicelik(okunan, "°C", ondalik) : "…") : nicelik(d.sicaklik, "°C", ondalik);
  const gecen = basladi ? d.gecen : 0;
  const aralik = 8;

  // Üstte göstergeler (başlıksız kutular: simge ve değer, sağa yaslı); altta düzenek.
  const kutuW = (W - 2 * aralik) / 3, ic = kutuW - 16;
  const metinler = [nicelik(gecen, "s", 0), sicaklikMetni, nicelik(ISITICI_GUCU, "cal/s", 0)];
  const simge = 28;
  const gerek = (k) => Math.max(...metinler.map((m) => simge * k + 6 + yaziGenisligi(ctx, m, 28 * k, true)));
  let k = 1;
  if (gerek(1) > ic) k = Math.max(20 / 28, ic / gerek(1));
  const kutuH = satirY(28 * k) + 16;
  const okundu = okunan !== null;
  const kutular = [
    { kenar: null, renk: RENK.yazi, simge: "kronometre" },
    { kenar: okundu ? RENK.vurgu : null, renk: okundu ? RENK.vurgu : RENK.yazi, simge: "termometre" },
    { kenar: d.isitiyor ? RENK.kuvvet : null, renk: d.isitiyor ? RENK.kuvvet : RENK.yazi, simge: d.isitiyor ? "alev-dolu" : "alev" },
  ];
  kutular.forEach((kt, i) => {
    const x = i * (kutuW + aralik);
    yuvarlakDikdortgen(ctx, x, 0, kutuW, kutuH, 20);
    ctx.fillStyle = RENK.yuzey; ctx.fill();
    ctx.strokeStyle = kt.kenar ?? KENAR; ctx.lineWidth = kt.kenar ? 3 : 1.5; ctx.stroke();
    const gw = yaziGenisligi(ctx, metinler[i], 28 * k, true), toplam = simge * k + 6 + gw;
    const bx = x + kutuW - 8 - toplam;
    simgeCiz(ctx, kt.simge, bx + simge * k / 2, kutuH / 2, simge * k, kt.renk);
    yazi(ctx, metinler[i], bx + simge * k + 6, kutuH / 2, { boyut: 28 * k, kalin: true, renk: kt.renk, taban: "middle" });
  });

  ctx.save();
  ctx.translate(0, kutuH + aralik);
  ctx.beginPath(); ctx.rect(0, 0, W, H - kutuH - aralik); ctx.clip();
  duzenek(ctx, W, H - kutuH - aralik, s, cizilen, d.isitiyor, basladi, okundu, lab, zaman ?? 0);
  ctx.restore();
}

function simgeCiz(ctx, tur, cx, cy, b, renk) {
  ctx.save(); ctx.strokeStyle = renk; ctx.fillStyle = renk; ctx.lineWidth = Math.max(b / 14, 1.5); ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (tur === "kronometre") {
    const r = b * 0.38, my = cy + b * 0.06;
    ctx.beginPath(); ctx.arc(cx, my, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, my - r); ctx.lineTo(cx, my - r - b * 0.12); ctx.moveTo(cx - b * 0.1, my - r - b * 0.12); ctx.lineTo(cx + b * 0.1, my - r - b * 0.12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, my); ctx.lineTo(cx + r * 0.5, my - r * 0.5); ctx.stroke();
  } else if (tur === "termometre") {
    const ust = cy - b * 0.46, alt = cy + b * 0.22, r = b * 0.2;
    ctx.beginPath(); ctx.moveTo(cx - r * 0.45, alt - r * 0.5); ctx.lineTo(cx - r * 0.45, ust + r * 0.45);
    ctx.arc(cx, ust + r * 0.45, r * 0.45, Math.PI, 0); ctx.lineTo(cx + r * 0.45, alt - r * 0.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, alt + r * 0.35, r, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, alt); ctx.lineTo(cx, cy - b * 0.1); ctx.stroke();
  } else {
    // Alev (içi dolu ya da yalnız çizgi).
    const ust = cy - b * 0.46, alt = cy + b * 0.42, gen = b * 0.3;
    ctx.beginPath(); ctx.moveTo(cx, ust);
    ctx.bezierCurveTo(cx + gen * 0.2, cy - b * 0.15, cx + gen, cy - b * 0.05, cx + gen, cy + b * 0.18);
    ctx.bezierCurveTo(cx + gen, alt, cx - gen, alt, cx - gen, cy + b * 0.18);
    ctx.bezierCurveTo(cx - gen, cy - b * 0.02, cx - gen * 0.3, cy - b * 0.12, cx, ust);
    ctx.closePath();
    if (tur === "alev-dolu") ctx.fill(); else ctx.stroke();
  }
  ctx.restore();
}

/** Tezgâh, beher (sıvı) ya da alüminyum blok, daldırma ısıtıcısı, cam termometre ve ölçeği, ΔT oku, hızlandırma notu. */
function duzenek(ctx, width, height, s, cizilenSicaklik, isitiyor, basladi, okunan, lab, an) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, sicak = RENK.kuvvet, vurgu = RENK.vurgu;
  const maddeRenkleri = [RENK.vurgu, RENK.enerji, RENK.genel];
  const md = s.madde, dolgu = maddeRenkleri[sinir(s.sira, 0, 2)];
  const olcekMax = md.termometreEnCok;
  const gosterilen = sinir(cizilenSicaklik, 0, olcekMax);
  const kati = md.kati;
  const hacim = s.kutle / md.yogunluk, dolgu_orani = Math.min(hacim / (kati ? 220 : 650), 1);
  const isaretRenk = okunan ? vurgu : sicak;
  const aciklamaMetni = `${md.ad}, ${nicelik(s.kutle, "g", 0)}`;
  const hizNotu = `${HIZLANDIRMA} kat hızlı`;
  const cizgi = 3, okKalin = 4;
  const kenar = 8, tezgahY = height - kenar;

  const kapH = Math.max(Math.min(height * 0.48, 300), 40);
  const kapW = Math.max(Math.min(width * 0.34, kapH * 1.15), 50);
  const cx = Math.max(width * 0.36, kapW / 2 + kenar + 20);
  const sol = cx - kapW / 2, sag = cx + kapW / 2, ust = tezgahY - kapH;
  const isiticiX = cx - kapW * 0.2, termoX = cx + kapW * 0.2, ampulY = tezgahY - 10;
  const olcekUst = kenar + 14, olcekAlt = Math.max(ust - 34, olcekUst + 40);
  const yOf = (c) => olcekAlt - (c / olcekMax) * (olcekAlt - olcekUst);

  // Tezgâh.
  ctx.beginPath(); ctx.moveTo(0, tezgahY); ctx.lineTo(width, tezgahY);
  ctx.strokeStyle = ink; ctx.lineWidth = cizgi; ctx.stroke();

  if (!lab?.ciz(ctx, g => model.isitma(g,cx,kapW,ust,tezgahY,s,dolgu_orani,isitiyor,an,isiticiX,termoX,olcekUst,yOf(gosterilen)))) {
    // Madde: beherde sıvı ya da tezgâhta blok (içinde ısıtıcı ve termometre delikleri).
    const icH = kapH - 6;
    if (kati) {
      const blokH = Math.max(icH * dolgu_orani, 24);
      const bx = sol + 4, by = tezgahY - blokH, bw = kapW - 8;
      yuvarlakDikdortgen(ctx, bx, by, bw, blokH, 4); ctx.fillStyle = alfaRenk(dolgu, 0.55); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = alfaRenk(ikincil, 0.35);
      for (const x of [isiticiX, termoX]) ctx.fillRect(x - 8, by, 16, blokH - 4);
    } else {
      const sH = Math.max(icH * dolgu_orani, 26), sx = sol + 2, sy = tezgahY - 2 - sH, sw = kapW - 4;
      ctx.fillStyle = alfaRenk(dolgu, 0.35); ctx.fillRect(sx, sy, sw, sH);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sw, sy); ctx.strokeStyle = dolgu; ctx.lineWidth = 2; ctx.stroke();
      // Beher: cam çeper ve ağız.
      ctx.beginPath(); ctx.moveTo(sol - 6, ust); ctx.lineTo(sol, ust + 6); ctx.lineTo(sol, tezgahY - 2); ctx.lineTo(sag, tezgahY - 2); ctx.lineTo(sag, ust);
      ctx.strokeStyle = ikincil; ctx.lineWidth = cizgi; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    }

    // Daldırma ısıtıcısı: üstte sap ve kablo, aşağıda bobin. Çalışırken bobin kızarır.
    const sapY = kenar, sapH = 26;
    yuvarlakDikdortgen(ctx, isiticiX - 9, sapY, 18, sapH, 4); ctx.fillStyle = ink; ctx.fill();
    ctx.beginPath(); ctx.moveTo(isiticiX - 9, sapY + 6); ctx.quadraticCurveTo(kenar + 6, sapY + 4, kenar, sapY + 30);
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.stroke();
    const bobinAlt = tezgahY - 8, bobinUst = bobinAlt - 14;
    ctx.beginPath(); ctx.moveTo(isiticiX, sapY + sapH); ctx.lineTo(isiticiX, bobinUst);
    ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.stroke();
    if (isitiyor) {
      ctx.beginPath(); ctx.ellipse(isiticiX, bobinUst - 6 + (bobinAlt - bobinUst + 12) / 2, 16, (bobinAlt - bobinUst + 12) / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = alfaRenk(sicak, 0.3); ctx.fill();
    }
    ctx.beginPath(); ctx.moveTo(isiticiX, bobinUst);
    const tur = 4;
    for (let i = 0; i < tur; i++) {
      const y = bobinUst + (i + 1) * (bobinAlt - bobinUst) / tur;
      ctx.lineTo(isiticiX + (i % 2 === 0 ? 7 : -7), y - (bobinAlt - bobinUst) / (2 * tur));
      ctx.lineTo(isiticiX, y);
    }
    ctx.strokeStyle = isitiyor ? sicak : ink; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();

    // Termometre: cam gövde, hazne, sıvı sütunu.
    yuvarlakDikdortgen(ctx, termoX - 5, olcekUst - 8, 10, ampulY - olcekUst + 8, 5);
    ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.stroke();
    const sutunUst = yOf(gosterilen);
    ctx.fillStyle = sicak; ctx.fillRect(termoX - 2, sutunUst, 4, Math.max(ampulY - sutunUst, 0));
    ctx.beginPath(); ctx.arc(termoX, ampulY, 7, 0, Math.PI * 2); ctx.fill();
  }

  // Ölçek: beşte birde etiketli çentik, onda birde kısa çentik; en üst etiket birimli.
  const buyukAdim = olcekMax / 5, seyrek = (olcekAlt - olcekUst) / 5 < 30;
  ctx.beginPath();
  let etiketSag = termoX + 18;
  const etiketler = [];
  for (let i = 0; i <= 10; i++) {
    const deger = i * buyukAdim / 2, y = yOf(deger);
    const buyuk = seyrek ? (i === 0 || i === 5 || i === 10) : i % 2 === 0;
    ctx.moveTo(termoX + 5, y); ctx.lineTo(termoX + (buyuk ? 14 : 10), y);
    if (buyuk) {
      const m = i === 10 ? nicelik(deger, "°C", 0) : sayi(deger, 0);
      etiketSag = Math.max(etiketSag, termoX + 18 + yaziGenisligi(ctx, m, 20));
      etiketler.push([m, termoX + 18, y]);
    }
  }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.lineCap = "butt"; ctx.stroke();
  for (const [m, x, y] of etiketler) yazi(ctx, m, x, y, { boyut: 20, renk: ikincil, taban: "middle" });

  // ΔT oku: ilk sıcaklıktan o anki sıcaklığa (ölçüm başladıysa ve yer varsa).
  const ilkY = yOf(ILK_SICAKLIK), simdiY = yOf(gosterilen), okX = etiketSag + 12;
  const deltaGenislik = yaziGenisligi(ctx, "ΔT", 21);
  if (basladi && ilkY - simdiY >= 16 && okX + 10 + deltaGenislik <= width) {
    ctx.beginPath();
    for (const y of [ilkY, simdiY]) { ctx.moveTo(termoX + 6, y); ctx.lineTo(okX + 8, y); }
    ctx.strokeStyle = alfaRenk(isaretRenk, 0.8); ctx.lineWidth = 1.5;
    kesikli(ctx, [5, 4], () => ctx.stroke());
    const orta = (ilkY + simdiY) / 2;
    ok(ctx, okX, orta, okX, simdiY, { renk: isaretRenk, kalinlik: okKalin, hale: false });
    ok(ctx, okX, orta, okX, ilkY, { renk: isaretRenk, kalinlik: okKalin, hale: false });
    zenginYazi(ctx, "Δ*T*", okX + 10, orta, { boyut: 21, renk: isaretRenk, taban: "middle" });
  }

  // Kabın altında madde ve kütle; sağ altta canlandırmanın hızlandırma notu.
  const aciklamaW = yaziGenisligi(ctx, aciklamaMetni, 20), notW = yaziGenisligi(ctx, hizNotu, 20);
  const sigasiMetni = `*C* = ${nicelik(s.sigasi, "cal/°C", 1)}`, sigasiW = yaziGenisligi(ctx, sigasiMetni.replace(/\*/g, ""), 20);
  const metinX = sag + 12;
  if (metinX + sigasiW <= width - kenar) zenginYazi(ctx, sigasiMetni, metinX, tezgahY - 34, { boyut: 20, renk: ink, taban: "bottom" });
  if (metinX + aciklamaW <= width - kenar) {
    yazi(ctx, aciklamaMetni, metinX, tezgahY - 6, { boyut: 20, renk: ink, taban: "bottom" });
    if (basladi && metinX + aciklamaW + 16 + notW <= width - kenar) yazi(ctx, hizNotu, width - kenar, tezgahY - 6, { boyut: 20, renk: ikincil, hiza: "right", taban: "bottom" });
    else if (basladi) yazi(ctx, hizNotu, metinX, tezgahY - 62, { boyut: 20, renk: ikincil, taban: "bottom" });
  } else if (basladi && sag + 12 + notW <= width - kenar) {
    yazi(ctx, hizNotu, width - kenar, tezgahY - 6, { boyut: 20, renk: ikincil, hiza: "right", taban: "bottom" });
  }
}
