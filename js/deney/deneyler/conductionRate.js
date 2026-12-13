// Isı iletim hızı: conductionRate deneyi (9. sınıf Enerji, "Isı İletim Hızı").
// Birebir taşıma: FizikKit/Simulations/ConductionRate/ConductionRateExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/ConductionRate/ConductionRateScene.swift (500×360 tasarım uzayı: solda sıcak kaynak, ortada madde renginde çubuk, sağda soğuk uç; üstte ısı okları, P ve Q).
// Çizim serbest moddaki (simulasyonlar/conductionRate.js) çizimden alındı; fark: durum kabuğun `zaman`ından gelir, süre bitince P ve Q yalnızca `okuma`daki (tablodaki, ölçüm hatalı) değerleri yazar; yoksa "…".
// Birimler Swift'tekiyle aynı: güç cal/s, ısı cal (1 cal = 4,2 J), k cal/(s·m·°C), alan m², uzunluk cm, sıcaklık °C. Formül sahnede yok.
// Ölçüm hatası yalnızca P'de (%2); Q = P·60 s tablodaki P'den `turet` ile hesaplanır. Canlandırma her ayarda 6 s. Yalnızca açık tema.
import * as model from "../../anim/isiSim.js";
export { ekSahneKur } from "../../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, zenginYazi, yuvarlakDikdortgen, ok } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = " ";   // dar bölünmez boşluk

const MADDELER = [
  { ad: "Bakır", k: 95, renk: [0.80, 0.46, 0.24] },
  { ad: "Alüminyum", k: 57, renk: [0.78, 0.80, 0.83] },
  { ad: "Demir", k: 19, renk: [0.46, 0.48, 0.52] },
  { ad: "Cam", k: 0.24, renk: [0.72, 0.88, 0.91] },
  { ad: "Tahta", k: 0.036, renk: [0.72, 0.53, 0.32] },
  { ad: "Strafor", k: 0.0083, renk: [0.96, 0.95, 0.91] },
];
const ALAN = [0.5, 2], UZUNLUK = [2, 10], FARK = [5, 60];
const SOGUK_UC = 20, ISITMA_SURESI = 60, CANLANDIRMA = 6, GELISME = 2;

// ---- Biçim (TRFormat) ----
const EKSI = "−";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  const carpan = 10 ** Math.max(0, Math.min(ond, 9)), olcekli = Math.round(Math.abs(v) * carpan);
  const tam = Math.floor(olcekli / carpan), kes = olcekli % carpan, duz = String(tam);
  let r = duz.length > 4 ? duz.replace(/\B(?=(\d{3})+(?!\d))/g, NS) : duz;
  if (ond > 0 && kes > 0) r += "," + String(kes).padStart(ond, "0").replace(/0+$/, "");
  return (v < 0 && olcekli > 0 ? EKSI : "") + r;
}
const nicelik = (v, birim, ond) => sayi(v, ond) + NS + birim;

export const tanim = {
  id: "conductionRate",
  baslik: "Isı iletim hızı",
  konular: ["g9-enerji-isi-iletim-hizi"],
  parametreler: [
    // Simgesi yok: tablo başlığında adı görünür; katsayı çipte.
    { id: "material", ad: "Madde", simge: "", birim: "", aralik: [0, MADDELER.length - 1], adim: 1, varsayilan: MADDELER.length - 1, secenekler: MADDELER.map((m) => m.ad), secenekNotlari: MADDELER.map((m) => "k = " + sayi(m.k, 4) + NS + "cal/(s·m·°C)") },
    { id: "area", ad: "Kesit alanı", simge: "*A*", birim: "m²", aralik: ALAN, adim: 0.25, varsayilan: 1 },
    { id: "length", ad: "Uzunluk (kalınlık)", simge: "*d*", birim: "cm", aralik: UZUNLUK, adim: 1, varsayilan: 4 },
    { id: "temperatureDifference", ad: "Sıcaklık farkı", simge: "Δ*T*", birim: "°C", aralik: FARK, adim: 5, varsayilan: 20 },
  ],
  // Ölçüm hatası yalnızca doğrudan ölçülen P'de (%2). Q öğrencinin hesaplayacağı büyüklüktür (hata 0); tablodaki P'den türetilir.
  olculen: [
    { id: "power", ad: "Isı iletim hızı", simge: "*P*", birim: "cal/s", ondalik: 2, bagilHata: 0.02 },
    { id: "heat", ad: "60 s'de iletilen ısı", simge: "*Q*", birim: "cal", ondalik: 0, bagilHata: 0 },
  ],
  grafikler: [
    // Doğru: eğim k·A/d (başlangıçtan geçer).
    { x: "temperatureDifference", y: "power", orijin: true },
    // Doğru: eğim k·ΔT/d; P kesit alanıyla doğru orantılı.
    { x: "area", y: "power", orijin: true },
    // Eğri: slayt 11'deki grafikle aynı biçim (ters orantı).
    { x: "length", y: "power" },
    // Ters orantı doğrusallaştırılır: P, 1/d ile doğru orantılı.
    { x: "length", y: "power", xDonusum: "ters", orijin: true },
  ],
  sorular: [
    {
      tahmin: "Yalıtım levhasının kalınlığını yarıya indirirsek ısı iletim hızı nasıl değişir?",
      dene: `Madde Strafor, *A* = 1${NS}m², Δ*T* = 40${NS}°C olsun. *d* = 8${NS}cm ile ölçüm alın, sonra *d*'yi 4${NS}cm ve 2${NS}cm yapıp yineleyin.`,
      acikla: `Isı iletim hızı kalınlıkla ters orantılıdır: *d* yarıya inince *P* 2 katına çıkar. 8${NS}cm'de 4,15${NS}cal/s, 4${NS}cm'de 8,3${NS}cal/s, 2${NS}cm'de 16,6${NS}cal/s okunur. Isının geçeceği yol kısaldıkça ısı daha çabuk karşıya ulaşır.`,
    },
    {
      tahmin: "Aynı ölçülerde bakır ve strafor levhadan hangisi ısıyı kaç kat hızlı iletir?",
      dene: `*A* = 1${NS}m², *d* = 4${NS}cm, Δ*T* = 20${NS}°C sabit; yalnızca maddeyi Strafor, Tahta, Cam, Demir, Alüminyum ve Bakır yaparak sırayla ölçüm alın.`,
      acikla: `Bu ölçülerde *P* yalnızca maddeye göre değişir; değişmeyen etmenler sabittir. Isı iletim katsayısı büyük olan ısıyı daha hızlı iletir: bakırdaki hız stroforunkinin yaklaşık 11${NS}000 katıdır. Bu yüzden tencere dibi metalden, bina yalıtımı strafordan yapılır.`,
    },
    {
      tahmin: "Kesit alanını 2 katına çıkarıp sıcaklık farkını da 2 katına çıkarırsak ısı iletim hızı kaç katına çıkar?",
      dene: `Madde Tahta, *d* = 4${NS}cm olsun. Önce *A* = 1${NS}m², Δ*T* = 20${NS}°C ile; sonra yalnızca *A* = 2${NS}m² ile; en sonunda hem *A* = 2${NS}m² hem Δ*T* = 40${NS}°C ile ölçüm alın.`,
      acikla: `*A* tek başına 2 katına çıkınca *P* 2 katına; Δ*T* de 2 katına çıkınca ayrıca 2 katına çıkar. İki etki birlikte çarpılır: *P* 4 katına çıkar. Tahtada 18${NS}cal/s'ten 36${NS}cal/s'ye, oradan 72${NS}cal/s'ye.`,
    },
    {
      tahmin: "Soğuk bir günde dışarıyla içerisi arasındaki sıcaklık farkı artarsa duvardan geçen ısı iletim hızı nasıl değişir?",
      dene: `Madde Cam, *A* = 1${NS}m², *d* = 4${NS}cm olsun. Δ*T*'yi 10${NS}°C'den 50${NS}°C'ye 10${NS}°C'lik adımlarla artırıp ölçüm alın; *P*–Δ*T* grafiğini çizin.`,
      acikla: `Grafik başlangıçtan geçen bir doğrudur: ısı iletim hızı sıcaklık farkıyla doğru orantılıdır. Δ*T* 10${NS}°C'den 50${NS}°C'ye çıkınca *P* 5 katına çıkar: 60${NS}cal/s'ten 300${NS}cal/s'ye. Soğuk günlerde yalıtımın önemi bu yüzden artar.`,
    },
  ],
  formuller: ["*P* = *Q* / *t*"],
};

// ---- Model (ConductionRateExperiment) ----
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** P = k·A·ΔT / d (cal/s): d cm'den m'ye çevrilir; uzunluk 0 ya da eksiyse 0. */
function gucHesapla(k, alan, uzunlukCm, fark) {
  const d = uzunlukCm / 100;
  return d > 0 ? k * alan * fark / d : 0;
}

const GUC_SINIRLARI = [
  gucHesapla(Math.min(...MADDELER.map((m) => m.k)), ALAN[0], UZUNLUK[1], FARK[0]),
  gucHesapla(Math.max(...MADDELER.map((m) => m.k)), ALAN[1], UZUNLUK[0], FARK[1]),
];

/** Isı akışının nitel düzeyi (0…1): P'nin logaritmik ölçekte aralıktaki yeri. */
function akisDuzeyi(guc) {
  if (!(Number.isFinite(guc) && guc > 0)) return 0;
  const [alt, ust] = GUC_SINIRLARI;
  return sinir((Math.log10(guc) - Math.log10(alt)) / (Math.log10(ust) - Math.log10(alt)), 0, 1);
}
const okSayisi = (guc) => 1 + Math.min(Math.floor(akisDuzeyi(guc) * 5), 4);

/** Setup(settings): aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır; madde en yakın sıraya yuvarlanır. */
function kur(ayar) {
  const a = ayarSik(tanim, ayar);
  const sira = sinir(Math.round(a.material), 0, MADDELER.length - 1), madde = MADDELER[sira];
  const guc = gucHesapla(madde.k, a.area, a.length, a.temperatureDifference);
  return { sira, madde, alan: a.area, uzunluk: a.length, fark: a.temperatureDifference, sicak: SOGUK_UC + a.temperatureDifference, soguk: SOGUK_UC, guc, isi: guc * ISITMA_SURESI };
}

function gelisme(t) { const s = sinir(t / GELISME, 0, 1); return s * s * (3 - 2 * s); }

/** Çubuk boyunca bağıl sıcaklık (0 soğuk uç, 1 sıcak uç). */
function bagilSicaklik(u, gel) {
  const x = sinir(u, 0, 1), w = sinir(gel, 0, 1);
  return w * (1 - x) + (1 - w) * Math.exp(-8 * x);
}

/** State(setup, at: time). */
function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, CANLANDIRMA) : 0;
  const ilerleme = t / CANLANDIRMA;
  return { t, gelisme: gelisme(t), ilerleme, isi: s.isi * ilerleme, toplamIsi: s.isi, guc: s.guc, duzey: akisDuzeyi(s.guc), bitti: t >= CANLANDIRMA };
}

export function olc(ayar) {
  const s = kur(ayar);
  return { power: s.guc, heat: s.isi };
}

/** Q = P·t, tablodaki (hatalı, yuvarlanmış) P'den. Hatasız P'de `olc` ile aynıdır. */
export function turet(degerler) {
  const p = degerler.power;
  if (!Number.isFinite(p)) return degerler;
  return { ...degerler, heat: p * ISITMA_SURESI };
}

/** Canlandırma süresi (s): her ayarda 6 s. */
export function sure() { return CANLANDIRMA; }

/** state(at:): `zaman` ≤ 0 ya da sonlu değilse başlangıç; sure ve sonrası son durum. */
export function durum(ayar, zaman) { return durumHesapla(kur(ayar), zaman); }

// ---- Çizim (ConductionRateDrawing): 500×360 tasarım uzayı, alana orantılı ölçeklenir ve ortalanır ----
/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (kararlı durum, oklar sabit; P hatasız model, Q "…"). `okuma` yalnızca süre bitince kullanılır. */
export function sahne(ctx, W, H, { ayar, zaman = null, okuma = null, lab }) {
  model.zemin(ctx,W,H);
  const s = kur(ayar);
  const basladi = zaman !== null;
  const d = durumHesapla(s, basladi ? zaman : CANLANDIRMA);
  const bitti = basladi && d.bitti;
  const gucMetni = bitti
    ? (Number.isFinite(okuma?.power) ? nicelik(okuma.power, "cal/s", 2) : "…")
    : nicelik(s.guc, "cal/s", 2);
  const isiMetni = !basladi ? "…" : bitti
    ? (Number.isFinite(okuma?.heat) ? nicelik(okuma.heat, "cal", 0) : "…")
    : nicelik(d.isi, "cal", 0);
  const gel = basladi ? d.gelisme : 1, tZaman = basladi ? d.t : 0, calisiyor = basladi && !bitti;

  const olcek = Math.min(W / 500, H / 360);
  if (!(olcek > 0) || !Number.isFinite(olcek)) return;
  const w = 500;
  const ink = RENK.yazi, ikincil = RENK.ikincil, sicakRenk = RENK.isi, sogukRenk = RENK.vurgu;
  const okKalin = 2.5 + 4.5 * d.duzey;
  const ayrinti = `${s.madde.ad} · *k* = ${sayi(s.madde.k, 4)} cal/(s·m·°C)`;
  const ayarlarMetni = `*A* = ${nicelik(s.alan, "m²", 2)} · *d* = ${nicelik(s.uzunluk, "cm", 0)} · Δ*T* = ${nicelik(s.fark, "°C", 0)}`;

  ctx.save();
  ctx.translate((W - 500 * olcek) / 2, (H - 360 * olcek) / 2);
  ctx.scale(olcek, olcek);

  // Üst yazılar: P (sol) ve Q (sağ), madde ve sabit etmenler.
  zenginYazi(ctx, `*P* = ${gucMetni}`, 14, 22, { boyut: 28, kalin: true, renk: sicakRenk, taban: "middle" });
  zenginYazi(ctx, `*Q* = ${isiMetni}`, w - 14, 22, { boyut: 22, kalin: true, renk: ink, hiza: "right", taban: "middle" });
  zenginYazi(ctx, ayrinti, 14, 54, { boyut: 20, renk: ikincil, taban: "middle" });
  zenginYazi(ctx, ayarlarMetni, 14, 78, { boyut: 20, renk: ikincil, taban: "middle" });

  // Yerleşim: kaynak, çubuk, soğuk uç; ortalanmış.
  const blokW = 64, blokH = 130, merkezY = 200, enAz = 88, enCok = 350;
  const uzKesir = (s.uzunluk - UZUNLUK[0]) / (UZUNLUK[1] - UZUNLUK[0]);
  const cubukUz = enAz + (enCok - enAz) * sinir(uzKesir, 0, 1);
  const alanKesir = (s.alan - ALAN[0]) / (ALAN[1] - ALAN[0]);
  const cubukH = 28 + (blokH - 28) * sinir(alanKesir, 0, 1);
  const baslangicX = (w - (2 * blokW + cubukUz)) / 2;
  const sicakBlok = { x: baslangicX, y: merkezY - blokH / 2, w: blokW, h: blokH };
  const cubuk = { x: sicakBlok.x + blokW, y: merkezY - cubukH / 2, w: cubukUz, h: cubukH };
  const sogukBlok = { x: cubuk.x + cubuk.w, y: sicakBlok.y, w: blokW, h: blokH };

  if (!lab?.ciz(ctx, g => model.iletim(g,s,sicakBlok,sogukBlok,cubuk,u => bagilSicaklik(u, gel)))) {
    // Kaynak ve soğuk uç: sıcaklık farkı büyüdükçe sıcak uç koyulaşır.
    const farkKesir = (s.fark - 5) / 55;
    yuvarlakDikdortgen(ctx, sicakBlok.x, sicakBlok.y, sicakBlok.w, sicakBlok.h, 8); ctx.fillStyle = alfaRenk(sicakRenk, 0.35 + 0.55 * farkKesir); ctx.fill();
    yuvarlakDikdortgen(ctx, sogukBlok.x, sogukBlok.y, sogukBlok.w, sogukBlok.h, 8); ctx.fillStyle = alfaRenk(sogukRenk, 0.35); ctx.fill();
    ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
    yuvarlakDikdortgen(ctx, sicakBlok.x, sicakBlok.y, sicakBlok.w, sicakBlok.h, 8); ctx.stroke();
    yuvarlakDikdortgen(ctx, sogukBlok.x, sogukBlok.y, sogukBlok.w, sogukBlok.h, 8); ctx.stroke();

    // Çubuk: madde rengi, üstünde sıcaklık dağılımı (soğuk taban, sıcak katman).
    const [r, g, b] = s.madde.renk.map((c) => Math.round(c * 255));
    ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.fillRect(cubuk.x, cubuk.y, cubuk.w, cubuk.h);
    ctx.fillStyle = alfaRenk(sogukRenk, 0.28); ctx.fillRect(cubuk.x, cubuk.y, cubuk.w, cubuk.h);
    const dilim = 48, dilimW = cubuk.w / dilim;
    for (let i = 0; i < dilim; i++) {
      const u = (i + 0.5) / dilim, deg = bagilSicaklik(u, gel);
      ctx.fillStyle = alfaRenk(sicakRenk, 0.72 * deg);
      ctx.fillRect(cubuk.x + i * dilimW, cubuk.y, dilimW + 0.5, cubuk.h);
    }
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.strokeRect(cubuk.x, cubuk.y, cubuk.w, cubuk.h);
  }

  // Isı okları: sıcak uçtan soğuk uca; sayı ve kalınlık P ile nitel; akış kuruldukça belirir.
  const okY = 112, adet = Math.max(okSayisi(s.guc), 1), aralik = cubukUz + blokW, parca = aralik / adet;
  const akis = sinir((gel - 0.3) / 0.7, 0, 1);
  const sicakMerkez = sicakBlok.x + blokW / 2;
  for (let i = 0; i < adet; i++) {
    const evre = calisiyor ? Math.sin(2 * Math.PI * (tZaman * 1.0 - i / adet)) : 1;
    const nabiz = 0.65 + 0.35 * evre;
    const x0 = sicakMerkez + parca * i + parca * 0.12, x1 = sicakMerkez + parca * (i + 1) - parca * 0.12;
    const opaklik = (calisiyor ? akis : 1) * nabiz;
    ok(ctx, x0, okY, x1, okY, { renk: alfaRenk(sicakRenk, Math.max(opaklik, 0.15)), kalinlik: okKalin, hale: false });
  }

  // Uç sıcaklıkları (altta, iki satır: simge, değer).
  for (const [blok, simge, deg, renk] of [[sicakBlok, "*T*₁", nicelik(s.sicak, "°C", 0), sicakRenk], [sogukBlok, "*T*₂", nicelik(s.soguk, "°C", 0), sogukRenk]]) {
    zenginYazi(ctx, simge, blok.x + blok.w / 2, blok.y + blok.h + 34, { boyut: 22, kalin: true, renk, hiza: "center", taban: "middle" });
    yazi(ctx, deg, blok.x + blok.w / 2, blok.y + blok.h + 57, { boyut: 20, renk: ink, hiza: "center", taban: "middle" });
  }

  // Uzunluk ölçüsü: çubuğun altında, iki uçta çentikli çizgi.
  const olcuY = sicakBlok.y + blokH + 60;
  ctx.beginPath();
  ctx.moveTo(cubuk.x, olcuY); ctx.lineTo(cubuk.x + cubuk.w, olcuY);
  for (const x of [cubuk.x, cubuk.x + cubuk.w]) { ctx.moveTo(x, olcuY - 7); ctx.lineTo(x, olcuY + 7); }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.lineCap = "butt"; ctx.stroke();
  zenginYazi(ctx, `*d* = ${nicelik(s.uzunluk, "cm", 0)}`, cubuk.x + cubuk.w / 2, olcuY + 20, { boyut: 20, renk: ikincil, hiza: "center", taban: "middle" });
  ctx.restore();
}
