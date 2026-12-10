// Su dalgalarında girişim: twoSourceInterference deneyi (12.3.1.2; fen lisesinde 12.3.1.3–12.3.1.4).
// Birebir taşıma: FizikKit/Simulations/TwoSourceInterference/TwoSourceInterferenceExperiment.swift (model, tanım, sınıf soruları, state, derive)
// ve FizikDers/Simulations/TwoSourceInterference/TwoSourceInterferenceScene.swift (sayaç, leğen, çizgiler, sayım yayı, titreştirici, ölçüler).
// Fizik: iki kaynak birlikte titreşir; düğüm çizgisi |r₁ − r₂| = (n + ½)·λ, dal çizgisi |r₁ − r₂| = n·λ (|değer| < d). Ekranda formül yok.
// Sayılar yalnızca d/λ'ya bağlıdır; sayım tam sayı, ölçüm hatası yok. Birimler m.
// Canlandırma 5,5 s: 0–1,5 s dalgalar yayılır, 1,5–4,5 s sayım çizgisi soldan sağa döner, 4,5–5,5 s son durum.
import { RENK, yaziGenisligi, zenginYazi, alfaRenk, sayiTR, yuvarlakDikdortgen } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = " ";            // dar bölünmez boşluk (değer ile birim arası)
const HIZ = 0.20;               // dalgaların sürati (m/s)
const SAYIM_YARICAPI = 0.16;    // sayım yayının yarıçapı (m)
const YAYILMA = 1.5, SAYIM = 3.0, BEKLEME = 1.0;
const SURE = YAYILMA + SAYIM + BEKLEME;   // 5,5 s
const SINIR_PAYI = 1e-9;        // |r₁ − r₂| = d sınırı kayan nokta hatasıyla çizgi sayılmasın
const DUGUM = "Düğüm çizgisi", DAL = "Dal çizgisi";

export const tanim = {
  id: "twoSourceInterference",
  baslik: "Su dalgalarında girişim",
  konular: ["g12-dalga-mekanigi-dalgalarda-kirinim-girisim", "g12-fen-dalga-mekanigi-dalgalarda-kirinim-girisim"],
  parametreler: [
    { id: "separation", ad: "Kaynaklar arası uzaklık", simge: "*d*", birim: "m", aralik: [0.01, 0.1], adim: 0.005, varsayilan: 0.05 },
    // Sürat sabit: dalga boyunu değiştirmek titreştiricinin frekansını değiştirmektir.
    { id: "wavelength", ad: "Dalga boyu", simge: "*λ*", birim: "m", aralik: [0.02, 0.04], adim: 0.002, varsayilan: 0.03 },
  ],
  // Sayım tam sayı: hata yok. Simge yerine kısa ad (tablo başlığı ve grafik ekseni). d/λ ayarlardan hesaplanır.
  olculen: [
    { id: "nodalLines", ad: `${DUGUM} sayısı`, simge: "Düğüm", birim: "", ondalik: 0, bagilHata: 0 },
    { id: "antinodalLines", ad: `${DAL} sayısı`, simge: "Dal", birim: "", ondalik: 0, bagilHata: 0 },
    { id: "separationRatio", ad: "Kaynaklar arası uzaklığın dalga boyuna oranı", simge: "*d*/*λ*", birim: "", ondalik: 2, bagilHata: 0 },
  ],
  grafikler: [
    // λ sabitken: d büyüdükçe sayı basamak basamak (2'şer) artar.
    { x: "separation", y: "nodalLines" },
    // d sabitken: λ küçüldükçe (1/λ büyüdükçe) sayı basamak basamak artar.
    { x: "wavelength", y: "nodalLines", xDonusum: "ters" },
    // Bütün ölçümler aynı basamaklı çizgide: sayı yalnızca d/λ'ya bağlı (eğim ≈ 2).
    { x: "separationRatio", y: "nodalLines" },
  ],
  sorular: [
    {
      tahmin: `Kaynakları birbirinden uzaklaştırırsak desendeki düğüm çizgisi sayısı nasıl değişir?`,
      dene: `Dalga boyunu *λ* = 0,02${NS}m'de tutun. *d*'yi 0,01${NS}m'den 0,1${NS}m'ye kadar adım adım artırarak ölçüm alın; Düğüm–*d* grafiğini çizin.`,
      acikla: `Kaynaklar uzaklaştıkça düğüm çizgisi sayısı artar: önce hiç düğüm çizgisi yoktur, sonra 2, 4, 6… diye çoğalır; bazı adımlarda aynı kalır ama hiç azalmaz. Sayım tam sayı olduğu için noktalar basamak basamak yükselir; en uygun doğru yalnızca yaklaşık bir artış eğilimi gösterir.`,
    },
    {
      tahmin: `Kaynaklar arası uzaklığı değiştirmeden dalga boyunu küçültürsek çizgiler nasıl değişir?`,
      dene: `*d* = 0,1${NS}m'de tutun; *λ*'yı 0,04${NS}m'den 0,02${NS}m'ye adım adım küçülterek ölçüm alın. Düğüm–1/*λ* grafiğini çizin.`,
      acikla: `Dalga boyu küçüldükçe çizgiler sıklaşır; düğüm ve dal çizgilerinin sayısı artar (bazı adımlarda aynı kalır). Suyun derinliği değişmediği için sürat aynıdır: dalga boyunu küçültmek, titreştiricinin frekansını artırmak demektir.`,
    },
    {
      tahmin: `Kaynakların tam ortasından geçen çizgi düğüm çizgisi mi, dal çizgisi mi olur? Kaynaklar çok yaklaşınca desende hangi çizgiler kalır?`,
      dene: `*λ* = 0,04${NS}m'de *d*'yi en küçük değere, 0,01${NS}m'ye getirip ölçüm alın. Sonra *d*'yi büyütüp merkezdeki çizgiyi izleyin.`,
      acikla: `Merkezdeki çizgi her zaman bir dal çizgisidir: üzerindeki her nokta iki kaynağa eşit uzaklıktadır, iki kaynağın tepeleri oraya hep birlikte varır. Kaynaklar çok yakınken yalnızca bu çizgi vardır, düğüm çizgisi yoktur; kaynaklar uzaklaştıkça iki yanında yeni çizgiler belirir.`,
    },
    {
      tahmin: `Düğüm çizgisi sayısı ile dal çizgisi sayısı arasında bir düzen bekler misiniz?`,
      dene: `Farklı *d* ve *λ* değerleriyle beş altı ölçüm alın; tablodaki Düğüm ve Dal sütunlarını karşılaştırın.`,
      acikla: `Desende düğüm ve dal çizgileri sırayla dizilir: iki komşu dal çizgisinin arasında bir düğüm çizgisi vardır. Bu yüzden iki sayının farkı hep 1'dir. Çizgiler merkezin iki yanında eşit sayıdadır: dal çizgisi sayısı tek (merkez çizgi dahil), düğüm çizgisi sayısı çifttir.`,
    },
    {
      tahmin: `Kaynaklar arası uzaklığı ve dalga boyunu birlikte iki katına çıkarırsak çizgi sayıları değişir mi?`,
      dene: `Önce *d* = 0,035${NS}m ve *λ* = 0,02${NS}m, sonra *d* = 0,07${NS}m ve *λ* = 0,04${NS}m ile ölçüm alın. Başka ayarlarla da ölçüm alıp Düğüm–*d*/*λ* grafiğini çizin.`,
      acikla: `İki ölçümde sayılar aynıdır: *d* ile *λ* aynı oranda büyüyünce desen yalnızca büyür. Çizgi sayıları kaynaklar arası uzaklığın dalga boyuna oranına bağlıdır; bütün ölçümler Düğüm–*d*/*λ* grafiğinde aynı basamaklı diziye düşer. En uygun doğru bu basamakların yaklaşık eğilimidir.`,
    },
  ],
  formuller: [],
};

// ---- Model (TwoSourceInterferenceExperiment) ----
const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): eksik/sonlu olmayan varsayılanı alır, aralığa sıkıştırılır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const d = a.separation, lambda = a.wavelength;
  return { d, lambda, frekans: HIZ / lambda, oran: d / lambda };
}

/** r₁ − r₂ değerleri: ±n·λ (dal) ya da ±(n + ½)·λ (düğüm), |değer| < d; küçükten büyüğe. Sınırdaki değer alınmaz. */
export function farklar(d, lambda, yarim) {
  if (!(Number.isFinite(d) && Number.isFinite(lambda) && d > 0 && lambda > 0)) return [];
  const sinir = d / lambda * (1 - SINIR_PAYI);
  const sonuc = [];
  for (let k = 0; k < 1000; k++) {
    const kat = k + (yarim ? 0.5 : 0);
    if (!(kat < sinir)) break;
    if (kat === 0) sonuc.push(0); else { sonuc.push(-kat * lambda); sonuc.push(kat * lambda); }
  }
  return sonuc.sort((a, b) => a - b);
}

/** Bir çizgi (Line): tur "dugum" | "dal", fark = r₁ − r₂, d = kaynaklar arası uzaklık. */
function cizgi(tur, fark, d) {
  const enAz = (d + Math.abs(fark)) / 2;
  const nokta = (uzak) => {
    const yari = d / 2, delta = Math.abs(fark);
    if (!(yari > 0)) return { x: 0, y: Math.max(uzak, 0) };
    const far = Math.max(uzak, enAz);
    const xb = delta * (2 * far - delta) / (4 * yari);
    const y2 = far * far - (xb + yari) * (xb + yari);
    return { x: fark < 0 ? -xb : xb, y: Math.sqrt(Math.max(y2, 0)) };
  };
  const yaricapta = (yaricap) => {
    const yari = d / 2, yd = Math.abs(fark) / 2;
    return nokta(yd + Math.sqrt(Math.max(yari * yari + yaricap * yaricap - yd * yd, 0)));
  };
  return {
    tur, fark, d, enAzUzak: enAz, nokta, yaricapta,
    aci: (yaricap) => { const p = yaricapta(yaricap); return Math.atan2(p.y, p.x); },
    ornekler(sinir, sayi = 48) {
      if (!(Number.isFinite(sinir) && sinir > enAz && sayi > 0)) return [];
      const aralik = sinir - enAz, r = [];
      for (let k = 0; k <= sayi; k++) { const u = k / sayi; r.push(nokta(enAz + aralik * u * u)); }
      return r;
    },
  };
}

/** Bütün çizgiler, soldan sağa (r₁ − r₂ artan). */
export function cizgiler(ayar) {
  const s = kurulum(ayar);
  const dugum = farklar(s.d, s.lambda, true).map((f) => cizgi("dugum", f, s.d));
  const dal = farklar(s.d, s.lambda, false).map((f) => cizgi("dal", f, s.d));
  return [...dugum, ...dal].sort((a, b) => a.fark - b.fark);
}

export function olc(ayar) {
  const s = kurulum(ayar);
  return {
    nodalLines: farklar(s.d, s.lambda, true).length,
    antinodalLines: farklar(s.d, s.lambda, false).length,
    separationRatio: s.oran,
  };
}

/** Sayımlar değişmez (hata yok); d/λ tablodaki ayarlardan yeniden hesaplanır. */
export function turet(degerler, ayar) {
  return { ...degerler, separationRatio: kurulum(ayar).oran };
}

/** Canlandırma süresi (s): ayarlardan bağımsız, 5,5 s. */
export function sure(_ayar) { return SURE; }

/** Cephenin gerisindeki tepe (gecikme ¼) ya da çukur (¾) çemberleri: r = v·t − (gecikme + n)·λ > 0; küçükten büyüğe. */
export function halkalar(cephe, lambda, gecikme) {
  if (!(Number.isFinite(cephe) && cephe > 0 && lambda > 0)) return [];
  const sonuc = [];
  for (let n = 0; n < 10000; n++) {
    const r = cephe - (gecikme + n) * lambda;
    if (!(r > 0)) break;
    sonuc.push(r);
  }
  return sonuc.reverse();
}

/** `zaman` saniyedeki durum (Swift state(_:at:)). */
export function durum(ayar, zaman) {
  const s = kurulum(ayar);
  const t = zaman == null || Number.isNaN(zaman) ? 0 : sinirla(zaman, 0, SURE);
  const cephe = HIZ * t;
  let tarama = null, dugum = 0, dal = 0;
  if (t >= YAYILMA) {
    const ilerleme = Math.min((t - YAYILMA) / SAYIM, 1);
    const aci = Math.PI * (1 - ilerleme);
    tarama = aci;
    for (const c of cizgiler(ayar)) {
      if (c.aci(SAYIM_YARICAPI) >= aci) { if (c.tur === "dugum") dugum++; else dal++; }
    }
  }
  return {
    zaman: t, cephe,
    tepeler: halkalar(cephe, s.lambda, 0.25), cukurlar: halkalar(cephe, s.lambda, 0.75),
    tarama, sayilanDugum: dugum, sayilanDal: dal, bitti: t >= YAYILMA + SAYIM,
    basladi: tarama !== null,
  };
}

/** (x, y) noktasında suyun yer değiştirmesi (bir kaynağın genliği biriminde): iki dalganın toplamı. */
export function yerDegistirme(x, y, zaman, ayar) {
  if (!(Number.isFinite(zaman) && zaman > 0)) return 0;
  const s = kurulum(ayar), yari = s.d / 2, cephe = HIZ * zaman;
  let toplam = 0;
  for (const kx of [-yari, yari]) {
    const r = Math.sqrt((x - kx) * (x - kx) + y * y);
    if (r > cephe) continue;
    toplam += Math.sin(2 * Math.PI * (s.frekans * zaman - r / s.lambda));
  }
  return toplam;
}

// ---- Sahne (TwoSourceInterferenceScene) ----
const CEKIRDEK_YARI_GEN = 0.18, CEKIRDEK_YUK = 0.22, SERIT = 48;
const SAYAC_YUK = 46, ARA = 8;     // üst sayaç satırı ve leğenle arası
const YAZI = 22;                    // ikincil yazı (≥ 20)
const CIZIM_GEN = 3;                // Theme.Metrics.drawingLineWidth
const frekansYazi = (v) => sayiTR(Math.round(v * 10) / 10, 1) + NS + "Hz";
const genislik = (ctx, metin, boyut, kalin) => yaziGenisligi(ctx, metin.replace(/\*/g, ""), boyut, kalin);
const yaz = (ctx, metin, x, y, renk, { boyut = YAZI, kalin = false, hiza = "left" } = {}) => zenginYazi(ctx, metin, x, y, { boyut, kalin, renk, hiza, taban: "middle" });

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const s = kurulum(ayar);
  const d = durum(ayar, zaman ?? 0);
  const tumCizgiler = cizgiler(ayar);
  // Tablodaki değerler yalnızca sayım bitmişken gösterilir.
  const gosterilenOkuma = d.bitti ? okuma : null;
  ctx.save();
  sayac(ctx, w, d, gosterilenOkuma);
  ctx.translate(0, SAYAC_YUK + ARA);
  leğen(ctx, w, h - SAYAC_YUK - ARA, s, d, tumCizgiler);
  ctx.restore();
}

function sayac(ctx, w, d, okuma) {
  const deger = (sayilan, anahtar) => {
    if (!d.basladi) return "—";
    if (d.bitti && okuma && Number.isFinite(okuma[anahtar])) return sayiTR(okuma[anahtar], 0);
    return String(sayilan);
  };
  const dg = deger(d.sayilanDugum, "nodalLines"), dl = deger(d.sayilanDal, "antinodalLines");
  const sonuc = d.bitti && okuma != null;
  const kisa = (ad) => ad.replace(" çizgisi", "");
  const bosluk = 10, ic = 12, ornek = 40, aralik = 8, degerGen = 32;
  // Dar alanda adlar kısalır (uzun ad → kısa ad → simge).
  const secenekler = [[DUGUM, DAL], [kisa(DUGUM), kisa(DAL)], ["Düğüm", "Dal"]];
  const olc = (adlar) => adlar.map((ad) => ic + ornek + aralik + genislik(ctx, ad, YAZI, false) + aralik + degerGen + ic);
  let adlar = secenekler[secenekler.length - 1];
  for (const sec of secenekler) {
    const g = olc(sec);
    if (g[0] + g[1] + bosluk <= w) { adlar = sec; break; }
  }
  const genler = olc(adlar);
  let x = 0;
  [[adlar[0], dg, true, genler[0], RENK.vurgu], [adlar[1], dl, false, genler[1], RENK.uyari]].forEach(([ad, v, kesik, g, renk]) => {
    yuvarlakDikdortgen(ctx, x, 0, g, SAYAC_YUK, 12);
    ctx.fillStyle = RENK.yuzey; ctx.fill();
    ctx.strokeStyle = sonuc ? RENK.vurgu : RENK.cizgi; ctx.lineWidth = sonuc ? 3 : 1.5; ctx.stroke();
    // Çizgi örneği: desendeki çizimle aynı renk ve biçim.
    const cy = SAYAC_YUK / 2;
    ctx.beginPath(); ctx.moveTo(x + ic + 2, cy); ctx.lineTo(x + ic + ornek - 2, cy);
    ctx.strokeStyle = renk; ctx.lineWidth = CIZIM_GEN + (kesik ? 0 : 1); ctx.lineCap = "round";
    ctx.setLineDash(kesik ? [8, 6] : []); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = "butt";
    yaz(ctx, ad, x + ic + ornek + aralik, cy, RENK.ikincil);
    yaz(ctx, v, x + g - ic, cy, RENK.yazi, { kalin: true, hiza: "right" });
    x += g + bosluk;
  });
}

function leğen(ctx, w, h, s, d, tumCizgiler) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, su = RENK.dalgalar, yuzey = RENK.yuzey;
  const dugumRenk = RENK.vurgu, dalRenk = RENK.uyari;
  const tepeRenk = "#FFFFFF", cukurRenk = RENK.yazi;
  const sutunlu = { x: 2, y: 2, g: Math.max(w - 4, 10), y2: Math.max(h - SERIT - 2, 10) };
  const olcek = Math.max(Math.min(sutunlu.g / (2 * CEKIRDEK_YARI_GEN), sutunlu.y2 / CEKIRDEK_YUK), 1);
  const orijin = { x: sutunlu.x + sutunlu.g / 2, y: sutunlu.y + sutunlu.y2 };
  const P = (x, y) => [orijin.x + x * olcek, orijin.y - y * olcek];
  const yari = s.d / 2;
  // Görünen suyun en uzak noktasının kaynaklara uzaklığı (m): daha uzaktaki parçalar çizilmez.
  const enGeniş = Math.max(orijin.x - sutunlu.x, sutunlu.x + sutunlu.g - orijin.x);
  const erisim = Math.hypot(enGeniş, orijin.y - sutunlu.y) / olcek + yari;
  const suYolu = () => { ctx.beginPath(); ctx.rect(sutunlu.x, sutunlu.y, sutunlu.g, sutunlu.y2); };

  ctx.save();
  ctx.lineJoin = "round"; ctx.lineCap = "butt";
  suYolu(); ctx.fillStyle = alfaRenk(su, 0.45); ctx.fill();

  ctx.save(); suYolu(); ctx.clip();
  // Tepe ve çukur çemberleri (iki kaynakta aynı yarıçaplar).
  const cember = (yaricaplar) => {
    ctx.beginPath();
    for (const kx of [-yari, yari]) {
      const [cx, cy] = P(kx, 0);
      for (const r of yaricaplar) {
        if (!(r <= erisim)) continue;
        const rr = r * olcek;
        ctx.moveTo(cx + rr, cy); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      }
    }
  };
  cember(d.cukurlar); ctx.strokeStyle = alfaRenk(cukurRenk, 0.55); ctx.lineWidth = 2.5; ctx.stroke();
  cember(d.tepeler); ctx.strokeStyle = alfaRenk(tepeRenk, 0.9); ctx.lineWidth = 2.5; ctx.stroke();

  // Çizgiler: iki dalganın da ulaştığı yere kadar.
  const sinir = Math.min(d.cephe, erisim);
  ctx.lineCap = "round";
  for (const c of tumCizgiler) {
    const nk = c.ornekler(sinir, 64);
    if (nk.length < 2) continue;
    const yol = () => { ctx.beginPath(); nk.forEach((p, i) => { const q = P(p.x, p.y); if (i === 0) ctx.moveTo(...q); else ctx.lineTo(...q); }); };
    // Açık bir alt çizgi: çizgiler tepe ve çukur çemberlerinden ayrılsın.
    yol(); ctx.strokeStyle = alfaRenk(yuzey, 0.7); ctx.lineWidth = CIZIM_GEN + 5; ctx.stroke();
    if (c.tur === "dugum") { yol(); ctx.strokeStyle = dugumRenk; ctx.lineWidth = CIZIM_GEN + 0.5; ctx.setLineDash([10, 7]); ctx.stroke(); ctx.setLineDash([]); }
    else { yol(); ctx.strokeStyle = dalRenk; ctx.lineWidth = CIZIM_GEN + 1.5; ctx.stroke(); }
  }

  // Sayım yayı, sayım çizgisi ve sayılan çizgilerin işaretleri.
  if (d.tarama !== null) {
    const son = d.bitti ? 0 : d.tarama;
    ctx.beginPath();
    const adimSayisi = 72;
    for (let k = 0; k <= adimSayisi; k++) {
      const a = Math.PI - (Math.PI - son) * k / adimSayisi;
      const q = P(SAYIM_YARICAPI * Math.cos(a), SAYIM_YARICAPI * Math.sin(a));
      if (k === 0) ctx.moveTo(...q); else ctx.lineTo(...q);
    }
    ctx.strokeStyle = alfaRenk(ink, 0.75); ctx.lineWidth = 2.5; ctx.setLineDash([2, 7]); ctx.stroke(); ctx.setLineDash([]);
    if (!d.bitti) {
      const uc = SAYIM_YARICAPI + 0.02;
      ctx.beginPath(); ctx.moveTo(...P(0, 0)); ctx.lineTo(...P(uc * Math.cos(d.tarama), uc * Math.sin(d.tarama)));
      ctx.strokeStyle = alfaRenk(ink, 0.8); ctx.lineWidth = 2.5; ctx.stroke();
    }
    for (const c of tumCizgiler) {
      if (!(c.aci(SAYIM_YARICAPI) >= d.tarama)) continue;
      const k = c.yaricapta(SAYIM_YARICAPI), q = P(k.x, k.y);
      ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, Math.PI * 2);
      if (c.tur === "dugum") { ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = dugumRenk; ctx.lineWidth = 3; ctx.stroke(); }
      else { ctx.fillStyle = dalRenk; ctx.fill(); ctx.strokeStyle = yuzey; ctx.lineWidth = 2; ctx.stroke(); }
    }
  }
  ctx.restore();

  // Leğenin çerçevesi.
  suYolu(); ctx.strokeStyle = alfaRenk(ink, 0.8); ctx.lineWidth = 2.5; ctx.stroke();

  // Titreştirici: kaynakların altında çubuk; kaynaklar suyun kenarında, titreşirken biraz büyüyüp küçülür.
  const s1 = P(-yari, 0), s2 = P(yari, 0), barY = orijin.y + 10;
  ctx.beginPath(); ctx.moveTo(s1[0] - 14, barY); ctx.lineTo(s2[0] + 14, barY);
  ctx.strokeStyle = ink; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke();
  const faz = d.cephe > 0 ? Math.sin(2 * Math.PI * d.cephe / s.lambda) : 0;
  const kr = 7 + 1.5 * faz;
  for (const q of [s1, s2]) {
    ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0], barY);
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(q[0], q[1], kr, 0, Math.PI * 2);
    ctx.fillStyle = ink; ctx.fill(); ctx.strokeStyle = yuzey; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.lineCap = "butt";

  // Kaynaklar arası uzaklık d: çubuğun altında ölçü çizgisi.
  const satirY = orijin.y + 28;
  ctx.beginPath(); ctx.moveTo(s1[0], satirY); ctx.lineTo(s2[0], satirY);
  for (const x of [s1[0], s2[0]]) { ctx.moveTo(x, satirY - 6); ctx.lineTo(x, satirY + 6); }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.stroke();
  yaz(ctx, "*d*", s2[0] + 22, satirY, ikincil);

  // Dalga boyu ölçeği (solda).
  const lamBas = sutunlu.x + 36, lamSon = lamBas + s.lambda * olcek;
  yaz(ctx, "*λ*", sutunlu.x + 10, satirY, su);
  ctx.beginPath(); ctx.moveTo(lamBas, satirY); ctx.lineTo(lamSon, satirY);
  for (const x of [lamBas, lamSon]) { ctx.moveTo(x, satirY - 6); ctx.lineTo(x, satirY + 6); }
  ctx.strokeStyle = su; ctx.lineWidth = 3; ctx.stroke();

  // Titreştiricinin frekansı (sağda); yer yoksa yazılmaz.
  const etiket = "*f* = " + frekansYazi(s.frekans);
  const fg = genislik(ctx, etiket, YAZI, false);
  if (sutunlu.x + sutunlu.g - 8 - fg > s2[0] + 52) yaz(ctx, etiket, sutunlu.x + sutunlu.g - 8, satirY, ikincil, { hiza: "right" });
  ctx.restore();
}
