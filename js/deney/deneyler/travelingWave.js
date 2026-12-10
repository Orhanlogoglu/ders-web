// İlerleyen dalga: travelingWave deneyi (FİZ.10.4.2; FİZ.10.4.3–10.4.4 ile ilişkili).
// Birebir taşıma: FizikKit/Simulations/TravelingWave/TravelingWaveExperiment.swift (model, tanım, sınıf soruları, state(at:), derive)
// ve FizikDers/Simulations/TravelingWave/TravelingWaveScene.swift (üstte kronometre ve cetvel göstergeleri, altta ip/yay, metre cetveli).
// Kaynak durgun ipte 10 tam titreşim yapar; kronometre süreyi ölçer, sonra dalga dondurulur ve cetvel ardışık iki tepe
// (boyuna dalgada iki sıkışma) arasını ölçer. Fizik: y = A·sin(2π(f·t − x/λ)), T = 1/f, λ = v/f; görünen uzunluk 4 m.
// Dondurma anı 8 s'yi aşarsa canlandırma 2 ya da 3 kat hızlanır (gösterge "×N hızlı" yazar); kronometre gerçek süreyi gösterir.
import { RENK, yazi, zenginYazi, alfaRenk, sayiTR, nicelikTR, ok as okCiz } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kutu, sigdir } from "../cizimYardim.js";

const NS = " ";           // dar bölünmez boşluk (değer ile birim arası)
const TITRESIM = 10;           // bir ölçümde sayılan tam titreşim
const EN_UZUN_SURE = 8;        // canlandırmanın en uzun süresi (s)
const UZUNLUK = 4;             // görünen ip/yay uzunluğu (m), serbest moddaki gibi
const GENLIK_UST = 0.3;        // genlik aralığının üst sınırı (düşey ölçek için)

export const tanim = {
  id: "travelingWave",
  baslik: "İlerleyen dalga: dalga boyu ve periyot",
  konular: ["g10-dalgalar-dalgalarin-temel-kavramlari", "g10-dalgalar-dalgalarin-siniflandirilmasi", "g10-dalgalar-dalgalarin-yayilma-suratini"],
  parametreler: [
    { id: "frequency", ad: "Frekans", simge: "*f*", birim: "Hz", aralik: [0.5, 2], adim: 0.25, varsayilan: 1 },
    { id: "speed", ad: "Yayılma sürati", simge: "*v*", birim: "m/s", aralik: [0.5, 2], adim: 0.25, varsayilan: 1 },
    // Simgesi yok: tablo başlığında adı görünür.
    { id: "kind", ad: "Dalga türü", simge: "", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: ["Enine (ip)", "Boyuna (yay)"] },
    { id: "amplitude", ad: "Genlik", simge: "*A*", birim: "m", aralik: [0.1, 0.3], adim: 0.05, varsayilan: 0.2 },
  ],
  // Ölçüm hatası: cetvel %2, kronometre %1. Periyot türetilir: hata 0.
  olculen: [
    { id: "wavelength", ad: "Dalga boyu", simge: "*λ*", birim: "m", ondalik: 2, bagilHata: 0.02 },
    { id: "tenOscillationTime", ad: "10 titreşimin süresi", simge: "*t*", birim: "s", ondalik: 1, bagilHata: 0.01 },
    { id: "period", ad: "Periyot", simge: "*T*", birim: "s", ondalik: 2, bagilHata: 0 },
  ],
  grafikler: [
    // Sürat sabit, frekans değişir: başlangıçtan geçen doğru, eğim yayılma sürati (m/s).
    { x: "period", y: "wavelength", orijin: true },
    // Eğri: frekans artınca dalga boyu azalır (karşılaştırma).
    { x: "frequency", y: "wavelength" },
    // Frekans sabit, sürat değişir: başlangıçtan geçen doğru, eğim periyot (s).
    { x: "speed", y: "wavelength", orijin: true },
    // Yatay doğru: dalga boyu genliğe bağlı değil.
    { x: "amplitude", y: "wavelength" },
  ],
  sorular: [
    {
      tahmin: "Kaynağın frekansını 2 katına çıkarırsak ipteki dalganın dalga boyu nasıl değişir?",
      dene: `Yayılma süratini 1${NS}m/s'de bırakın. *f* = 0,5${NS}Hz ve *f* = 1${NS}Hz ile ölçüm alın; *λ* ve *T* sütunlarını karşılaştırın.`,
      acikla: `Dalga boyu yarıya iner: 2${NS}m'den 1${NS}m'ye. Periyot da yarıya iner. Sürat ipe bağlıdır, frekans değişince değişmez; el iki kat sık titreşince ardışık iki tepe birbirine iki kat yaklaşır (*v* = *λ*·*f*).`,
    },
    {
      tahmin: "Aynı frekansta daha gergin bir ipte dalga daha hızlı ilerler. Dalga boyu ve periyot nasıl değişir?",
      dene: `Frekansı 1${NS}Hz'de bırakın. Yayılma süratini 0,5${NS}m/s'den 2${NS}m/s'ye kadar değiştirerek ölçüm alın; *λ*–*v* grafiğini çizin.`,
      acikla: `Periyot değişmez: frekansı kaynak belirler, ortam değil; kronometre her ölçümde aynı süreyi (yaklaşık 10${NS}s) gösterir. Dalga boyu süratle doğru orantılı artar: *λ*–*v* grafiği başlangıçtan geçen bir doğrudur, eğimi periyoda (1${NS}s) eşittir.`,
    },
    {
      tahmin: "Dalga boyu–periyot grafiğinin eğimi neyi verir?",
      dene: `Yayılma süratini 1,5${NS}m/s'de bırakıp frekansı 0,5${NS}Hz'den 2${NS}Hz'e kadar değiştirerek ölçüm alın; *λ*–*T* grafiğini çizin.`,
      acikla: `Noktalar başlangıçtan geçen bir doğru üzerindedir; eğim yaklaşık 1,5${NS}m/s, yani dalganın yayılma süratidir. Bir periyotta dalga bir dalga boyu ilerler: *v* = *λ* / *T*. *T* = 1 / *f* olduğundan bu, dalga boyu–1/frekans grafiğidir.`,
    },
    {
      tahmin: "Elimizi daha geniş sallarsak (genliği artırırsak) dalga boyu değişir mi?",
      dene: `Frekansı ve yayılma süratini değiştirmeden genliği 0,1${NS}m'den 0,3${NS}m'ye kadar değiştirerek ölçüm alın; *λ*–*A* grafiğini çizin.`,
      acikla: "Dalga boyu da periyot da değişmez; grafik yatay bir doğrudur. Genlik yalnızca tepenin denge konumuna uzaklığını değiştirir; dalga boyunu frekans ve sürat belirler.",
    },
  ],
  formuller: [],
};

// ---- Model (TravelingWave, serbest mod fiziği) ----
const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);

/** TravelingWave: aralığa sıkıştırılmış ayarlar ve kaynak çalışmaya başlayalı geçen süre `zaman` (s). */
function dalga(f, v, A, boyuna, zaman) {
  const lambda = v / f, T = 1 / f;
  let time = zaman;
  // Uzun çalışmada sayısal büyümeyi önle (Swift step): cephe dolduktan sonra 100 periyot geri al.
  if (time > UZUNLUK / v + 100 * T) time -= 100 * T;
  const gosterimGenligi = boyuna ? A / 4 : A;
  const yerDegistirme = (x) => {
    if (!Number.isFinite(x) || x < 0 || x > v * time) return 0;
    return gosterimGenligi * Math.sin(2 * Math.PI * (f * time - x / lambda));
  };
  // Fazın 2π·(n + ofset) olduğu, cephenin gerisindeki noktalar (kaynaktan uzağa sıralı).
  const konumlar = (ofset) => {
    const sinir = Math.min(v * time, UZUNLUK);
    const sonuc = [];
    let n = Math.floor(f * time - ofset);
    for (let g = 0; g < 100000; g++) {
      const x = lambda * (f * time - ofset - n);
      if (x > sinir + 1e-9) break;
      if (x >= -1e-9) sonuc.push(Math.max(x, 0));
      n -= 1;
    }
    return sonuc.sort((a, b) => a - b);
  };
  return {
    f, v, A, boyuna, lambda, T, yerDegistirme,
    tepeler: konumlar(boyuna ? 0 : 0.25),
    cukurlar: konumlar(boyuna ? 0.5 : 0.75),
  };
}

/** Setup(settings): aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const f = a.frequency, v = a.speed, A = a.amplitude, boyuna = a.kind >= 0.5;
  const periyot = 1 / f, dalgaBoyu = v / f;
  const onTitresim = TITRESIM * periyot;
  // Enine: 10. titreşimden çeyrek periyot sonra (kaynakta tepe); boyuna: tam 10. titreşimin sonunda (kaynakta sıkışma).
  const donma = (TITRESIM + (boyuna ? 0 : 0.25)) * periyot;
  let hizlanma = 1;
  if (Number.isFinite(donma) && donma > 0) hizlanma = Math.max(1, Math.trunc(Math.min(Math.ceil(donma / EN_UZUN_SURE - 1e-9), 1000)));
  const sure = Math.min(donma / hizlanma, EN_UZUN_SURE);
  const cephe = Math.min(v * donma, UZUNLUK);
  return { f, v, A, boyuna, periyot, dalgaBoyu, onTitresim, donma, hizlanma, sure, cephe, cetvel: cetvelTepeleri(dalgaBoyu, cephe) };
}

/** Dondurulmuş dalgada cetvelin ölçtüğü iki ardışık tepe (sıkışma): ulaşılan kısmın ortasına en yakın komşu çift. */
function cetvelTepeleri(lambda, cephe) {
  if (!(Number.isFinite(lambda) && lambda > 0)) return null;
  const son = Math.trunc(Math.min(Math.floor(cephe / lambda + 1e-9), 1000));
  if (son < 1) return null;
  const orta = cephe / 2;
  let k = 0;
  for (let a = 1; a < son; a++) if (Math.abs((a + 0.5) * lambda - orta) < Math.abs((k + 0.5) * lambda - orta)) k = a;
  return [k * lambda, (k + 1) * lambda];
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { wavelength: k.dalgaBoyu, tenOscillationTime: k.onTitresim, period: k.periyot };
}

/** Türetilmiş büyüklük, öğrencinin hesabıyla: T = t / 10, tablodaki (hatalı, yuvarlanmış) süreden. */
export function turet(degerler, _ayar) {
  const r = { ...degerler };
  const t = degerler.tenOscillationTime;
  if (!Number.isFinite(t)) return r;
  r.period = t / TITRESIM;
  return r;
}

/** Dondurma anına kadarki (gerekirse hızlandırılmış) canlandırma süresi (s): 4,1–8 s. */
export function sure(ayar) { return kurulum(ayar).sure; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0'da kaynak durgun, sure ve sonrasında dondurulmuş son durum. */
export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), k.sure) : 0;
  const bitti = t >= k.sure - 1e-9;
  const gecen = bitti ? k.donma : t * k.hizlanma;
  const durdu = gecen >= k.onTitresim - 1e-9;
  const tamam = durdu ? TITRESIM : Math.min(Math.max(Math.trunc(gecen / k.periyot + 1e-9), 0), TITRESIM);
  return {
    zaman: t, gecen, dalga: dalga(k.f, k.v, k.A, k.boyuna, gecen), kronometre: durdu ? k.onTitresim : gecen,
    tamamlanan: tamam, kronometreDurdu: durdu, hizlanma: k.hizlanma, bitti, cetvel: bitti ? k.cetvel : null,
  };
}

// ---- Sahne (TravelingWaveScene) ----
// ctx 640×420 mantıksal; üstte iki gösterge kutusu (kronometre, cetvel), altta düzenek (500×240 tasarım alanına ölçeklenir).

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar), d = durum(ayar, zaman ?? 0);
  const olcuyor = zaman !== null;
  const bitti = olcuyor && d.bitti;
  const gosterilen = bitti ? okuma : null;   // ölçüm değerleri yalnızca dalga dondurulmuşken geçerli
  const kutuH = gostergeler(ctx, w, k, d, olcuyor, gosterilen);
  const ustBosluk = kutuH + 8;
  duzenek(ctx, 0, ustBosluk, w, h - ustBosluk, k, d, bitti);
}

function simgeSecimi(ctx, tur, cx, cy, renk) {
  ctx.save();
  ctx.strokeStyle = renk; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (tur === "kronometre") {
    const r = 10;
    ctx.beginPath(); ctx.arc(cx, cy + 2, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy - r - 1); ctx.lineTo(cx, cy - r - 4); ctx.moveTo(cx - 3, cy - r - 4); ctx.lineTo(cx + 3, cy - r - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy + 2); ctx.lineTo(cx + r * 0.55, cy + 2 - r * 0.55); ctx.stroke();
  } else {
    // Cetvel: eğik dikdörtgen ve çentikler.
    ctx.translate(cx, cy); ctx.rotate(-Math.PI / 4);
    ctx.strokeRect(-13, -5, 26, 10);
    ctx.beginPath();
    for (let i = -9; i <= 9; i += 6) { ctx.moveTo(i, -5); ctx.lineTo(i, 0); }
    ctx.stroke();
  }
  ctx.restore();
}

/** Kronometre (10 titreşimin süresi, titreşim sayacı, hızlandırma katı) ve cetvel göstergesi; kutu yüksekliğini döndürür. */
function gostergeler(ctx, w, k, d, olcuyor, okuma) {
  const zamanOnd = tanim.olculen[1].ondalik, boyOnd = tanim.olculen[0].ondalik;
  const bitti = olcuyor && d.bitti;
  const sureOkuma = okuma?.tenOscillationTime, boyOkuma = okuma?.wavelength;
  const sureVar = bitti && Number.isFinite(sureOkuma), boyVar = bitti && Number.isFinite(boyOkuma);
  // Kronometre: çalışırken akan (10. titreşimde duran) süre; dalga donunca tablodaki değer (henüz yoksa "…").
  const sureMetni = bitti ? (sureVar ? nicelikTR(sureOkuma, "s", zamanOnd) : "…") : nicelikTR(olcuyor ? d.kronometre : 0, "s", zamanOnd);
  const cetvelMetni = bitti ? (boyVar ? nicelikTR(boyOkuma, "m", boyOnd) : "…") : "—";
  const tamam = olcuyor ? d.tamamlanan : 0;
  const hizli = olcuyor && d.hizlanma > 1;
  const aradan = k.boyuna ? "İki sıkışma arası" : "İki tepe arası";

  const bosluk = 8, kw = (w - bosluk) / 2, ic = 12, ikon = 28, kutuH = 96;
  const kutular = [
    { x: 0, baslik: hizli ? `Kronometre (×${d.hizlanma} hızlı)` : "Kronometre", simge: "kronometre", vurgu: sureVar ? RENK.vurgu : null,
      deger: `*t* = ${sureMetni}`, alt: `Kaynak: ${tamam} / ${TITRESIM} titreşim`, altRenk: RENK.yazi },
    { x: kw + bosluk, baslik: "Cetvel", simge: "cetvel", vurgu: boyVar ? RENK.dalgalar : null,
      deger: `*λ* = ${cetvelMetni}`, alt: aradan, altRenk: RENK.ikincil },
  ];
  ctx.save();
  for (const b of kutular) {
    const satirG = kw - 2 * ic - ikon - 8;
    const boyut = Math.min(sigdir(ctx, b.deger, satirG, 24, true), sigdir(ctx, b.alt, kw - 2 * ic, 22));
    const baslikBoyut = sigdir(ctx, b.baslik, kw - 2 * ic, 22);
    kutu(ctx, b.x, 0, kw, kutuH, b.vurgu);
    yazi(ctx, b.baslik, b.x + ic, 8, { boyut: baslikBoyut, renk: RENK.ikincil, taban: "top" });
    const renk = b.vurgu ?? RENK.yazi;
    const y1 = 8 + 24 + 8 + 14;
    simgeSecimi(ctx, b.simge, b.x + ic + ikon / 2, y1, renk);
    zenginYazi(ctx, b.deger, b.x + ic + ikon + 8, y1, { boyut, kalin: true, renk, taban: "middle" });
    zenginYazi(ctx, b.alt, b.x + ic, y1 + 14 + 6 + 11, { boyut: Math.min(boyut, 22), renk: b.altRenk, taban: "middle" });
  }
  ctx.restore();
  return kutuH;
}

function duzenek(ctx, ox, oy, W, H, k, d, cetvelGoster) {
  const mur = RENK.yazi, yumusak = RENK.ikincil, ortam = RENK.dalgalar, tepeRenk = RENK.vurgu, cukurRenk = RENK.uyari;
  const dl = d.dalga;
  const enine = !k.boyuna;
  const cetvel = cetvelGoster ? d.cetvel : null;

  ctx.save();
  ctx.translate(ox, oy);
  // Çizim ölçeği: 500 × 240 noktalık alan 1.
  const birim = Math.max(Math.min(W / 500, H / 240), 0.6);
  const sol = 66 * birim, sag = 24 * birim;
  const olcekX = Math.max((W - sol - sag) / UZUNLUK, 1);
  const cetvelY = H - 30 * birim;
  const bantUst = 46 * birim, bantAlt = cetvelY - 14 * birim;
  const ortaY = (bantUst + bantAlt) / 2;
  const bantYari = Math.max((bantAlt - bantUst) / 2, 10);
  const olcekY = bantYari / GENLIK_UST;
  const sx = (x) => sol + x * olcekX;
  const cifteOk = (ax, ay, bx, by, renk) => {
    const mx = (ax + bx) / 2, my = (ay + by) / 2, kal = 3 * birim;
    okCiz(ctx, mx, my, ax, ay, { renk, kalinlik: kal, hale: false });
    okCiz(ctx, mx, my, bx, by, { renk, kalinlik: kal, hale: false });
  };
  const nokta = (px, py, renk) => { ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(px, py, 6 * birim, 0, Math.PI * 2); ctx.fill(); };

  // Metre cetveli: 10 cm'de kısa, 50 cm'de orta, 1 m'de uzun çentik; metre etiketleri altta.
  ctx.strokeStyle = yumusak; ctx.lineWidth = 1.5; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(sx(0), cetvelY); ctx.lineTo(sx(UZUNLUK), cetvelY);
  for (let i = 0; i <= UZUNLUK * 10; i++) {
    const centik = i % 10 === 0 ? 14 : (i % 5 === 0 ? 10 : 5);
    ctx.moveTo(sx(i / 10), cetvelY); ctx.lineTo(sx(i / 10), cetvelY - centik * birim);
  }
  ctx.stroke();
  for (let m = 0; m <= UZUNLUK; m++) {
    yazi(ctx, m === UZUNLUK ? nicelikTR(m, "m", 0) : sayiTR(m, 0), sx(m), cetvelY + 3 * birim, { boyut: 20, renk: yumusak, hiza: "center", taban: "top" });
  }

  // Ölçülen aralık: cetvelde renkli şerit ve tepelerden cetvele kesik çizgiler.
  if (cetvel) {
    ctx.strokeStyle = ortam; ctx.lineWidth = 6 * birim; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.moveTo(sx(cetvel[0]), cetvelY); ctx.lineTo(sx(cetvel[1]), cetvelY); ctx.stroke();
    ctx.strokeStyle = alfaRenk(ortam, 0.7); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (const x of cetvel) { ctx.moveTo(sx(x), bantUst - 26 * birim); ctx.lineTo(sx(x), cetvelY); }
    ctx.stroke(); ctx.setLineDash([]);
  }

  if (enine) {
    // Denge konumu.
    ctx.strokeStyle = yumusak; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(sx(0), ortaY); ctx.lineTo(sx(UZUNLUK), ortaY); ctx.stroke(); ctx.setLineDash([]);
    // İp.
    ctx.strokeStyle = ortam; ctx.lineWidth = 5 * birim; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= 400; i++) {
      const x = UZUNLUK * i / 400, py = ortaY - dl.yerDegistirme(x) * olcekY;
      if (i === 0) ctx.moveTo(sx(x), py); else ctx.lineTo(sx(x), py);
    }
    ctx.stroke();
    // Kaynak: ray üzerinde aşağı yukarı hareket eden el.
    const kaynakY = ortaY - dl.yerDegistirme(0) * olcekY;
    const erisim = dl.A * olcekY + 18 * birim, rayX = sol - 36 * birim, el = 28 * birim;
    ctx.strokeStyle = yumusak; ctx.lineWidth = 3; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.moveTo(rayX, ortaY - erisim); ctx.lineTo(rayX, ortaY + erisim); ctx.stroke();
    ctx.fillStyle = mur; ctx.beginPath(); ctx.roundRect(rayX - el / 2, kaynakY - el / 2, el, el, 6 * birim); ctx.fill();
    ctx.strokeStyle = mur; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(rayX + el / 2, kaynakY); ctx.lineTo(sx(0), kaynakY); ctx.stroke();
    // Tepe ve çukur noktaları.
    for (const x of dl.tepeler) nokta(sx(x), ortaY - dl.yerDegistirme(x) * olcekY, tepeRenk);
    for (const x of dl.cukurlar) nokta(sx(x), ortaY - dl.yerDegistirme(x) * olcekY, cukurRenk);
  } else {
    // Yay halkaları: her biri yalnızca sağa sola titreşir.
    const halkaYari = bantYari * 0.8;
    ctx.strokeStyle = alfaRenk(ortam, 0.4); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx(0), ortaY); ctx.lineTo(sx(UZUNLUK), ortaY); ctx.stroke();
    const aralik = 0.05, adet = Math.round(UZUNLUK / aralik);
    ctx.strokeStyle = ortam; ctx.lineWidth = 2.5 * birim; ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i <= adet; i++) {
      const x = sx(i * aralik + dl.yerDegistirme(i * aralik));
      ctx.moveTo(x, ortaY - halkaYari); ctx.lineTo(x, ortaY + halkaYari);
    }
    ctx.stroke();
    // Kaynak: sağa sola itilen levha.
    const levhaX = sx(dl.yerDegistirme(0)) - 10 * birim;
    ctx.fillStyle = mur;
    ctx.beginPath(); ctx.roundRect(levhaX - 12 * birim, ortaY - halkaYari - 6 * birim, 12 * birim, 2 * halkaYari + 12 * birim, 4 * birim); ctx.fill();
    // Sıkışma (mavi) ve seyrelme (turuncu) işaretleri: halkaların üstünde üçgen.
    const isaretY = ortaY - halkaYari - 12 * birim;
    for (const [xs, renk] of [[dl.tepeler, tepeRenk], [dl.cukurlar, cukurRenk]]) {
      ctx.fillStyle = renk;
      for (const x of xs) {
        ctx.beginPath(); ctx.moveTo(sx(x), isaretY + 7 * birim); ctx.lineTo(sx(x) - 7 * birim, isaretY - 5 * birim); ctx.lineTo(sx(x) + 7 * birim, isaretY - 5 * birim);
        ctx.closePath(); ctx.fill();
      }
    }
  }

  // Dalga boyu oku: ölçülen iki tepe (sıkışma) arasında, en üstte.
  if (cetvel) {
    const y = bantUst - 20 * birim;
    cifteOk(sx(cetvel[0]), y, sx(cetvel[1]), y, ortam);
    yazi(ctx, "λ", (sx(cetvel[0]) + sx(cetvel[1])) / 2, y - 4 * birim, { boyut: 24, italik: true, renk: ortam, hiza: "center", taban: "bottom" });
  }
  ctx.restore();
}
