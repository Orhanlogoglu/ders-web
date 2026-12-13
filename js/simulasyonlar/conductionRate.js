// Isı iletim hızı (9. sınıf Enerji): solda sıcak kaynak (T₁), sağda soğuk uç (T₂); aralarında dikdörtgen bir çubuk ya da levha.
// Birebir taşıma: FizikKit/Simulations/ConductionRate/ConductionRateExperiment.swift (model, serbest mod)
// ve FizikDers/Simulations/ConductionRate/ConductionRateScene.swift (çizim, 500×360 tasarım uzayı).
// Serbest mod: 6 s'lik canlandırma döngüyle oynar; sayaçlar hatasız modeli yazar (ölçüm hatası yalnızca deney modundadır).
import * as model from "../anim/isiSim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, zenginYazi, yuvarlakDikdortgen, ok } from "../anim/cizim.js";

// ---- Model (ConductionRateExperiment) ----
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
const TUR_SONU_BEKLEME = 1.5;

export const ayarlar = [
  { id: "material", ad: "Madde", tur: "secim", secenekler: MADDELER.map((m) => m.ad), varsayilan: 5 },
  { id: "area", ad: "Kesit alanı *A*", min: ALAN[0], max: ALAN[1], adim: 0.25, varsayilan: 1, birim: "m²", ondalik: 2 },
  { id: "length", ad: "Uzunluk (kalınlık) *d*", min: UZUNLUK[0], max: UZUNLUK[1], adim: 1, varsayilan: 4, birim: "cm", ondalik: 0 },
  { id: "temperatureDifference", ad: "Sıcaklık farkı Δ*T*", min: FARK[0], max: FARK[1], adim: 5, varsayilan: 20, birim: "°C", ondalik: 0 },
];
export const zamanli = true;
export const formuller = ["*P* = *Q* / *t*"];

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): eksik/sonlu olmayan varsayılanı alır, aralığa sıkıştırılır, madde sırası yuvarlanır. */
function kur(deger) {
  const al = (a) => { const ham = deger[a.id]; return Number.isFinite(ham) ? sinir(ham, a.min, a.max) : a.varsayilan; };
  const ham = Number.isFinite(deger.material) ? deger.material : 5;
  const sira = sinir(Math.round(sinir(ham, 0, 5)), 0, 5);
  const alan = al(ayarlar[1]), uzunluk = al(ayarlar[2]), fark = al(ayarlar[3]);
  const madde = MADDELER[sira];
  const guc = gucHesapla(madde.k, alan, uzunluk, fark);
  return { sira, madde, alan, uzunluk, fark, sicak: SOGUK_UC + fark, soguk: SOGUK_UC, guc, isi: guc * ISITMA_SURESI };
}

/** P = k·A·ΔT / d (cal/s); d cm'den m'ye çevrilir. */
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
  return { t, gelisme: gelisme(t), ilerleme, isi: s.isi * ilerleme, duzey: akisDuzeyi(s.guc), bitti: t >= CANLANDIRMA };
}

// ---- Biçim (TRFormat) ----
const DAR = " ", EKSI = "−";
function sayi(v, ond = 2) {
  if (!Number.isFinite(v)) return "—";
  const carpan = 10 ** Math.max(0, Math.min(ond, 9)), olcekli = Math.round(Math.abs(v) * carpan);
  const tam = Math.floor(olcekli / carpan), kes = olcekli % carpan, duz = String(tam);
  let r = duz.length > 4 ? duz.replace(/\B(?=(\d{3})+(?!\d))/g, DAR) : duz;
  if (ond > 0 && kes > 0) r += "," + String(kes).padStart(ond, "0").replace(/0+$/, "");
  return (v < 0 && olcekli > 0 ? EKSI : "") + r;
}
const nicelik = (v, birim, ond) => sayi(v, ond) + DAR + birim;

// ---- Döngü zamanı (ExperimentFreeMode.scene): ayar değişince tur baştan, turun sonunda 1,5 s bekleme ----
function turZamani(durum, toplamSure) {
  if (durum.azHareket) return toplamSure;   // Hareketi Azalt: son durum
  const y = durum.yerel, hiz = durum.hiz;
  if (y.surum !== durum.ayarSurumu) { y.surum = durum.ayarSurumu; y.turBasi = durum.t; y.hiz = hiz; }
  if (y.hiz !== hiz) {
    const eski = toplamSure + TUR_SONU_BEKLEME * y.hiz;
    y.turBasi = durum.t - (((durum.t - y.turBasi) % eski) + eski) % eski;
    y.hiz = hiz;
  }
  if (durum.t < y.turBasi) y.turBasi = durum.t;   // Sıfırla
  const tur = toplamSure + TUR_SONU_BEKLEME * hiz;
  return Math.min((((durum.t - y.turBasi) % tur) + tur) % tur, toplamSure);
}

// ---- Göstergeler (okumalar): serbest modda hatasız model değerleri ----
export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Isı iletim hızı *P*", deger: sayi(s.guc, 2), birim: "cal/s" },
    { ad: "60 s'de iletilen ısı *Q*", deger: sayi(s.isi, 0), birim: "cal" },
    { ad: `${s.madde.ad}: *k*`, deger: sayi(s.madde.k, 4), birim: "cal/(s·m·°C)" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Sıcak uç ile soğuk uç arasında bir çubuk; çubuk boyunca sıcaklık dağılımı ve ısı okları. Madde ${s.madde.ad.toLowerCase()}, kesit alanı ${nicelik(s.alan, "metrekare", 2)}, uzunluk ${nicelik(s.uzunluk, "santimetre", 0)}, sıcaklık farkı ${nicelik(s.fark, "santigrat derece", 0)}.`;
}

// ---- Çizim (ConductionRateDrawing): 500×360 tasarım uzayı, alana orantılı ölçeklenir ve ortalanır ----
export function ciz(ctx, W, H, durum) {
  const lab = durum.lab;
  model.zemin(ctx,W,H);
  const s = kur(durum.deger);
  const t = turZamani(durum, CANLANDIRMA);
  const d = durumHesapla(s, t);
  const olcek = Math.min(W / 500, H / 360);
  if (!(olcek > 0) || !Number.isFinite(olcek)) return;
  const w = 500;
  const ink = RENK.yazi, ikincil = RENK.ikincil, sicakRenk = RENK.isi, sogukRenk = RENK.vurgu;
  const okKalin = 2.5 + 4.5 * d.duzey;
  const calisiyor = !d.bitti;   // serbest modda ölçüm sürerken akış oynar; bitince son durum

  const gucMetni = nicelik(s.guc, "cal/s", 2);
  const isiMetni = d.bitti ? nicelik(s.isi, "cal", 0) : nicelik(d.isi, "cal", 0);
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

  if (!lab?.ciz(ctx, g => model.iletim(g,s,sicakBlok,sogukBlok,cubuk,u => bagilSicaklik(u, calisiyor ? d.gelisme : 1)))) {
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
      const u = (i + 0.5) / dilim, deg = bagilSicaklik(u, calisiyor ? d.gelisme : 1);
      ctx.fillStyle = alfaRenk(sicakRenk, 0.72 * deg);
      ctx.fillRect(cubuk.x + i * dilimW, cubuk.y, dilimW + 0.5, cubuk.h);
    }
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.strokeRect(cubuk.x, cubuk.y, cubuk.w, cubuk.h);
  }

  // Isı okları: sıcak uçtan soğuk uca; sayı ve kalınlık P ile nitel; akış kuruldukça belirir.
  const okY = 112, adet = Math.max(okSayisi(s.guc), 1), aralik = cubukUz + blokW, parca = aralik / adet;
  const akis = sinir(((calisiyor ? d.gelisme : 1) - 0.3) / 0.7, 0, 1);
  const sicakMerkez = sicakBlok.x + blokW / 2;
  for (let i = 0; i < adet; i++) {
    const evre = calisiyor ? Math.sin(2 * Math.PI * (d.t * 1.0 - i / adet)) : 1;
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
