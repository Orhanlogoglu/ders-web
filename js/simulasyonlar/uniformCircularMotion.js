// Düzgün çembersel hareket ve merkezcil kuvvet (12.1.1.2; FİZ.11.1.9–10): sürtünmesiz hava masasında, ortadaki kuvvet ölçere iple bağlı
// disk düzgün çembersel hareket yapar (üstten görünüş). Yarıçap *r*, periyot *T* ve kütle *m* ayarlanır.
// Birebir taşıma: FizikKit/Simulations/UniformCircularMotion/UniformCircularMotionExperiment.swift (model, serbest mod) ve
// FizikDers/Simulations/UniformCircularMotion/UniformCircularMotionScene.swift (panel: hava masası, düzenek, oklar ve yazıları,
// sağda kuvvet ölçer/kronometre/tur sütunu, açıklama, varsayım notu). Serbest mod: canlandırma döngüyle oynar (ExperimentFreeView);
// kuvvet ölçer hatasız modeli yazar. Yan paneldeki üç ölçülen değer kartı `okumalar`dır. Deney modu web'de yok.
import { RENK, ok, sayiTR, nicelikTR, yuvarlakDikdortgen } from "../anim/cizim.js";

// ---- Model (UniformCircularMotionExperiment) ----
const YARICAP = { min: 0.2, max: 1, varsayilan: 0.5 };
const PERIYOT = { min: 0.5, max: 3, varsayilan: 1 };
const KUTLE = { min: 0.1, max: 1, varsayilan: 0.5 };
const EN_AZ_TUR = 2, EN_KISA_SURE = 3;
const TUR_SONU_BEKLEME = 1.5;   // ExperimentFreeView.pauseAtEnd (s)

export const ayarlar = [
  { id: "radius", ad: "Yarıçap *r*", min: YARICAP.min, max: YARICAP.max, adim: 0.1, varsayilan: YARICAP.varsayilan, birim: "m", ondalik: 1 },
  { id: "period", ad: "Periyot *T*", min: PERIYOT.min, max: PERIYOT.max, adim: 0.1, varsayilan: PERIYOT.varsayilan, birim: "s", ondalik: 1 },
  { id: "mass", ad: "Kütle *m*", min: KUTLE.min, max: KUTLE.max, adim: 0.1, varsayilan: KUTLE.varsayilan, birim: "kg", ondalik: 1 },
];
export const zamanli = true;

const sinirla = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
const hizOlc = (r, T) => 2 * Math.PI * r / T;
const merkezcilIvme = (v, r) => v * v / r;
const HIZ_ARALIGI = [hizOlc(YARICAP.min, PERIYOT.max), hizOlc(YARICAP.max, PERIYOT.min)];
const IVME_ARALIGI = [merkezcilIvme(HIZ_ARALIGI[0], YARICAP.min), merkezcilIvme(HIZ_ARALIGI[1], YARICAP.max)];
const KUVVET_ARALIGI = [KUTLE.min * IVME_ARALIGI[0], KUTLE.max * IVME_ARALIGI[1]];

/** Setup: ayarlar aralığa sıkıştırılır; türetilen alanlar. */
function kur(deger) {
  const r = sinirla(deger.radius, YARICAP.min, YARICAP.max, YARICAP.varsayilan);
  const T = sinirla(deger.period, PERIYOT.min, PERIYOT.max, PERIYOT.varsayilan);
  const m = sinirla(deger.mass, KUTLE.min, KUTLE.max, KUTLE.varsayilan);
  const hiz = hizOlc(r, T), ivme = merkezcilIvme(hiz, r), kuvvet = m * ivme;
  const tur = Math.max(EN_AZ_TUR, Math.min(Math.ceil(EN_KISA_SURE / T - 1e-9), 1000));
  return { r, T, m, hiz, ivme, kuvvet, tur, sure: tur * T };
}

/** state(setup, at:): açı, tamamlanan tur, bitti mi. */
function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), s.sure) : 0;
  const tamam = Number.isFinite(t) && t > 0 ? Math.min(Math.max(Math.floor(t / s.T + 1e-9), 0), s.tur) : 0;
  const kesir = Math.min(Math.max(t / s.T - tamam, 0), 1);
  const aci = tamam === s.tur ? 0 : 2 * Math.PI * kesir;
  return { t, tamam, aci };
}

// ---- Tur zamanı: bir ayar değişince tur baştan başlar; tur sonunda 1,5 s beklenir ----
let basi = 0, sonImza = null;
function turZamani(durum, s) {
  if (durum.azHareket) return s.sure;   // Hareketi Azalt: son durum
  const imza = ayarlar.map((a) => durum.deger[a.id]).join("|");
  if (imza !== sonImza) { sonImza = imza; basi = durum.t; }
  if (durum.t < basi) basi = durum.t;   // Sıfırla
  const dongu = s.sure + TUR_SONU_BEKLEME * (durum.hiz || 1);
  return Math.min((durum.t - basi) % dongu, s.sure);
}
export function sifirla() { basi = 0; sonImza = null; }

export function okumalar(deger) {
  const s = kur(deger);
  return [
    { ad: "Merkezcil kuvvet *F*", deger: sayiTR(s.kuvvet, 2), birim: "N" },
    { ad: "Çizgisel sürat *v*", deger: sayiTR(s.hiz, 2), birim: "m/s" },
    { ad: "Merkezcil ivme *a*ₘ", deger: sayiTR(s.ivme, 2), birim: "m/s²" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Üstten görünüş: hava masasında, ortadaki kuvvet ölçere iple bağlı dönen disk; yarıçap ${nicelikTR(s.r, "metre", 1)}, periyot ${nicelikTR(s.T, "saniye", 1)}, kütle ${nicelikTR(s.m, "kilogram", 1)}`;
}

// ---- Renkler ----
const C = {
  labUst: "#F5F6F7", labAlt: "#E7E9EC", ink: "#2A313B", ikincil: "#5B6470", hale: "#FFFFFF", hub: "#8D959E",
  cartUst: "#4C545E", cartAlt: "#262B31", cartKenar: "#15181C", celikUst: "#E3E6E9", celikAlt: "#9AA2AB", railKenar: "#7D858F",
  masaUst: "#F1F3F5", masaAlt: "#E3E7EB", delik: "#B9C1C9", kenar: "#D9DDE2", diskIsik: "#5A636E", topuzKenar: "#5C646E",
  halka: "#4A525C", ip: "#5B5248",
};
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";

// ---- Ölçüler (UniformCircularMotionDrawing) ----
const SUTUN_ARALIK = 8, SUTUN_PAYI = 0.3, SUTUN_MIN = 180, SUTUN_MAKS = 240, SUTUN_ALT = 12;
const MASA_IC = 8, KENAR = 6, MASA_KOSE = 12, DELIK_ARALIK = 30, DELIK_R = 1.3, HALKA_ADIM = 0.2;
const YUZEY_PAYI = 4, YAZI_YERI = 34, OLCEK_IC = 16, OLCEK_CENTIK = 5;
const DISK_MIN = 8, DISK_MAKS = 14, SENSOR_R = 9, GOZ_R = 2.8;
const YORUNGE_G = 1.4, IP_G = 1.6, BASLANGIC = 10;
const IVME_KAYMA = 24, HIZ_UZ = [0.26, 0.46], ICE_UZ = [0.26, 0.70], SENSOR_BOSLUK = 4, EN_KISA_OK = 12;
const HALE_PAY = 2.5, YAZI_BOSLUK = 4, OK_KALINLIK = 4;
const GOVDE_YARI = OK_KALINLIK / 2 + HALE_PAY;
const LEJANT_SEMBOL_G = 30;

const diskYaricapi = (kutle) => {
  const pay = Math.min(Math.max((kutle - KUTLE.min) / (KUTLE.max - KUTLE.min), 0), 1);
  return DISK_MIN + (DISK_MAKS - DISK_MIN) * pay;
};
/** Değerin aralıktaki yeri, logaritmik (0…1). */
const pay = (v, [alt, ust]) => (Number.isFinite(v) && v > 0 ? Math.min(Math.max(Math.log(v / alt) / Math.log(ust / alt), 0), 1) : 0);

/** TableLayout: masa, yüzey, merkez, yörünge yarıçapı ve 1 m'nin ekran boyu. */
function yerlesim(w, h, radius) {
  const masa = { x: MASA_IC, y: MASA_IC, w: Math.max(w - 2 * MASA_IC, 1), h: Math.max(h - 2 * MASA_IC, 1) };
  const kx = Math.min(KENAR, masa.w / 2), ky = Math.min(KENAR, masa.h / 2);
  const yuzey = { x: masa.x + kx, y: masa.y + ky, w: masa.w - 2 * kx, h: masa.h - 2 * ky };
  const merkez = [yuzey.x + yuzey.w / 2, yuzey.y + yuzey.h / 2];
  const yari = Math.min(yuzey.w, yuzey.h) / 2;
  const enUzun = HIZ_UZ[1];
  const sigdir = Math.min((yari - YUZEY_PAYI - YAZI_YERI) / Math.sqrt(1 + enUzun * enUzun), yari - YUZEY_PAYI - DISK_MAKS);
  const yorunge = Math.max(sigdir, 12);
  const gosterilen = Number.isFinite(radius) ? Math.min(Math.max(radius, YARICAP.min), YARICAP.max) : YARICAP.max;
  return { masa, yuzey, merkez, yorunge, metre: yorunge / gosterilen };
}

// ---- Yazı yardımcıları ----
function yaz(ctx, metin, x, y, renk, { boyut = 20, agirlik = "normal", hiza = "left", taban = "middle", rakam = false } = {}) {
  ctx.font = `${agirlik === "normal" ? "" : agirlik + " "}${boyut}px ${YAZI}`;
  ctx.fontVariantNumeric = rakam ? "tabular-nums" : "normal";
  ctx.textAlign = hiza; ctx.textBaseline = taban; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}
const olc = (ctx, metin, boyut, agirlik = "normal") => { ctx.font = `${agirlik === "normal" ? "" : agirlik + " "}${boyut}px ${YAZI}`; return ctx.measureText(metin).width; };

/** "*v*", "*a*ₘ", "*F*": harf italik, "ₘ" küçük ve aşağı kaydırılmış düz "m" (uniformCircularMotionSymbol). Genişliği döndürür.
 *  hiza: "left" | "center"; çizmeden yalnızca ölçmek için renk = null. */
function sembol(ctx, ad, x, y, renk, boyut, hiza = "left") {
  const alt = ad.endsWith("ₘ"), harf = alt ? ad.slice(0, -1) : ad;
  const ana = `italic bold ${boyut}px ${YAZI}`, kucukBoyut = Math.round(boyut * 0.68), kucuk = `bold ${kucukBoyut}px ${YAZI}`;
  ctx.font = ana; const g1 = ctx.measureText(harf).width;
  let g2 = 0;
  if (alt) { ctx.font = kucuk; g2 = ctx.measureText("m").width; }
  const toplam = g1 + g2;
  if (renk) {
    let px = hiza === "center" ? x - toplam / 2 : x;
    ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
    ctx.font = ana; ctx.fillText(harf, px, y);
    if (alt) { ctx.font = kucuk; ctx.fillText("m", px + g1, y + Math.round(boyut * 0.16)); }
  }
  return toplam;
}

// ---- Geometri yardımcıları ----
const mesafe = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const oteleme = (p, d, uz) => [p[0] + d[0] * uz, p[1] + d[1] * uz];
function dogruMesafesi(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], k = dx * dx + dy * dy;
  if (k <= 1e-12) return mesafe(p, a);
  const t = Math.min(Math.max(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / k, 0), 1);
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
function ucgenMesafesi(p, u) {
  const [a, b, c] = u;
  const cap = (o, x, y) => (x[0] - o[0]) * (y[1] - o[1]) - (x[1] - o[1]) * (y[0] - o[0]);
  const d1 = cap(a, b, p), d2 = cap(b, c, p), d3 = cap(c, a, p);
  const eksi = d1 < 0 || d2 < 0 || d3 < 0, arti = d1 > 0 || d2 > 0 || d3 > 0;
  if (!(eksi && arti)) return 0;
  return Math.min(dogruMesafesi(p, a, b), dogruMesafesi(p, b, c), dogruMesafesi(p, c, a));
}

/** Kit okunun geometrisi (ArrowGeometry): kuyruk, uç, gövde sonu, baş üçgeni. */
function okKur(bas, son) {
  const uz = Math.hypot(son[0] - bas[0], son[1] - bas[1]), guvenli = Math.max(uz, 0.0001);
  const yon = [(son[0] - bas[0]) / guvenli, (son[1] - bas[1]) / guvenli];
  const baslikUz = Math.min(4.5 * OK_KALINLIK, Math.max(uz, 0.0001) * 0.6);
  const yariG = 2.6 * OK_KALINLIK * baslikUz / (4.5 * OK_KALINLIK);
  const taban = [son[0] - yon[0] * baslikUz, son[1] - yon[1] * baslikUz];
  const bas3 = [son, [taban[0] - yon[1] * yariG, taban[1] + yon[0] * yariG], [taban[0] + yon[1] * yariG, taban[1] - yon[0] * yariG]];
  const ok = {
    bas, son, uz, yon, taban, bas3, baslikUz, baslikYari: yariG,
    cizilir: uz >= EN_KISA_OK,
    nokta: (t) => [bas[0] + yon[0] * uz * t, bas[1] + yon[1] * uz * t],
    aciklik: (p) => Math.min(dogruMesafesi(p, bas, taban) - GOVDE_YARI, ucgenMesafesi(p, bas3) - HALE_PAY),
    yanAciklik(t, erisim) {
      const govdeSonu = uz - baslikUz;
      const dusuk = Math.max(t * uz - erisim, 0), yuksek = Math.min(t * uz + erisim, uz);
      if (!(yuksek > govdeSonu) || !(baslikUz > 0)) return GOVDE_YARI;
      const boyunca = Math.max(dusuk, govdeSonu);
      return Math.max(GOVDE_YARI, yariG * (1 - (boyunca - govdeSonu) / baslikUz) + HALE_PAY);
    },
  };
  return ok;
}

/** Yazıların yerleri (placeLabels): önce en az binme, sonra aday sırası toplamı. */
function yaziYerleri(istekler, engel, sinir) {
  const etiketler = [];
  istekler.forEach((e, indeks) => {
    if (!e.ok.cizilir) return;
    const r = 0.5 * Math.hypot(e.boyut[0], 0.75 * e.boyut[1]);
    const yg = e.boyut[0] / 2, yy = e.boyut[1] / 2;
    const secenekler = adaylar(e, r).map((c) => {
      const disarda = Math.max(0, sinir.x - (c[0] - yg)) + Math.max(0, c[0] + yg - (sinir.x + sinir.w))
        + Math.max(0, sinir.y - (c[1] - yy)) + Math.max(0, c[1] + yy - (sinir.y + sinir.h));
      return { merkez: c, bedel: engel.binme(c, r) + 10 * disarda };
    });
    etiketler.push({ indeks, r, secenekler });
  });
  let secili = etiketler.map(() => 0), en = [...secili], enBedel = Infinity, enSira = Infinity;
  const ara = (k, bedel, sira) => {
    if (k === etiketler.length) {
      const yuv = Math.round(bedel * 1000) / 1000;
      if (yuv < enBedel || (yuv === enBedel && sira < enSira)) { enBedel = yuv; enSira = sira; en = [...secili]; }
      return;
    }
    const e = etiketler[k];
    e.secenekler.forEach((s, i) => {
      let toplam = bedel + s.bedel;
      for (let j = 0; j < k; j++) {
        const konan = etiketler[j].secenekler[secili[j]].merkez;
        toplam += Math.max(0, e.r + etiketler[j].r + YAZI_BOSLUK - mesafe(s.merkez, konan));
      }
      if (Math.round(toplam * 1000) / 1000 > enBedel) return;
      secili[k] = i;
      ara(k + 1, toplam, sira + i);
    });
  };
  ara(0, 0, 0);
  const sonuc = istekler.map(() => null);
  etiketler.forEach((e, k) => { sonuc[e.indeks] = e.secenekler[en[k]].merkez; });
  return sonuc;
}

/** LabelRequest.candidates. */
function adaylar(e, r) {
  const ok = e.ok, d = ok.yon, diger = [-e.yan[0], -e.yan[1]], uz = Math.max(ok.uz, 0.0001);
  const yanda = (t, n) => oteleme(ok.nokta(t), n, ok.yanAciklik(t, r + YAZI_BOSLUK) + YAZI_BOSLUK + r);
  const ucOtesi = oteleme(ok.son, d, HALE_PAY + YAZI_BOSLUK + r);
  if (e.teget) {
    const basOrta = 1 - ok.baslikUz / 2 / uz, govdeOrta = (1 - ok.baslikUz / uz) / 2;
    return [yanda(basOrta, e.yan), yanda(govdeOrta, e.yan), ucOtesi, yanda(basOrta, diger), yanda(govdeOrta, diger)];
  }
  const sonuc = [0.5, 0.75, 0.3, 1.0].map((t) => yanda(t, e.yan));
  sonuc.push(ucOtesi);
  const geri = [-d[0], -d[1]], arka = e.kuyrukAcikligi + YAZI_BOSLUK + r;
  sonuc.push(oteleme(ok.bas, geri, arka));
  for (const n of [e.yan, diger]) {
    const kose = [geri[0] + n[0], geri[1] + n[1]], norm = Math.max(Math.hypot(kose[0], kose[1]), 0.0001);
    sonuc.push(oteleme(ok.bas, [kose[0] / norm, kose[1] / norm], arka));
  }
  return sonuc;
}

// ---- Çizim ----
export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const zaman = turZamani(durum, s);
  const d = durumHesapla(s, zaman);

  // Panel: yuvarlak köşeli, laboratuvar zemini, ince kenar.
  ctx.save();
  yuvarlakDikdortgen(ctx, 0, 0, w, h, 20);
  ctx.save(); ctx.clip();
  const zemin = ctx.createLinearGradient(0, 0, 0, h); zemin.addColorStop(0, C.labUst); zemin.addColorStop(1, C.labAlt);
  ctx.fillStyle = zemin; ctx.fillRect(0, 0, w, h);

  const sutunG = Math.min(Math.max(w * SUTUN_PAYI, SUTUN_MIN), SUTUN_MAKS);
  const sagPay = 16;
  const tuvalG = w - SUTUN_ARALIK - sutunG - sagPay;
  masaCiz(ctx, tuvalG, h, s.r);
  duzenekCiz(ctx, tuvalG, h, s, d);
  ctx.save(); ctx.translate(tuvalG + SUTUN_ARALIK, 16);
  gostergeler(ctx, sutunG, h - 16 - SUTUN_ALT, s, d);
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5;
  yuvarlakDikdortgen(ctx, 0.75, 0.75, w - 1.5, h - 1.5, 20); ctx.stroke();
  ctx.restore();
}

const daire = (ctx, c, r) => { ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); };
function celik(ctx, c, r) {
  const g = ctx.createRadialGradient(c[0] - 0.2 * r, c[1] - 0.3 * r, 0, c[0] - 0.2 * r, c[1] - 0.3 * r, 1.4 * r);
  g.addColorStop(0, C.celikUst); g.addColorStop(1, C.celikAlt);
  return g;
}
/** Bulanık gölge (Swift addFilter(.blur)); filtre yoksa keskin gölge çizilir. */
function bulanik(ctx, yar, cizici) { ctx.save(); try { ctx.filter = `blur(${yar}px)`; } catch (e) { /* filtre desteklenmiyor */ } cizici(); ctx.restore(); }

/** drawTable: hava masası, delikler, 0,2 m halkaları, ölçek çubuğu, kuvvet ölçer. */
function masaCiz(ctx, w, h, radius) {
  const L = yerlesim(w, h, radius), { masa, yuzey, merkez } = L;
  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";
  for (const [dy, a] of [[1.5, 0.07], [3, 0.04]]) {
    yuvarlakDikdortgen(ctx, masa.x, masa.y + dy, masa.w, masa.h, MASA_KOSE); ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fill();
  }
  yuvarlakDikdortgen(ctx, masa.x, masa.y, masa.w, masa.h, MASA_KOSE);
  ctx.fillStyle = C.kenar; ctx.fill(); ctx.strokeStyle = rgba(C.railKenar, 0.55); ctx.lineWidth = 1; ctx.stroke();
  const yuzeyKose = Math.max(MASA_KOSE - KENAR, 2);
  yuvarlakDikdortgen(ctx, yuzey.x, yuzey.y, yuzey.w, yuzey.h, yuzeyKose);
  const yg = ctx.createLinearGradient(0, yuzey.y, 0, yuzey.y + yuzey.h); yg.addColorStop(0, C.masaUst); yg.addColorStop(1, C.masaAlt);
  ctx.fillStyle = yg; ctx.fill(); ctx.strokeStyle = C.railKenar; ctx.lineWidth = 1; ctx.stroke();

  // Hava delikleri.
  const ic = { x: yuzey.x + 4, y: yuzey.y + 4, w: yuzey.w - 8, h: yuzey.h - 8 };
  if (ic.w > 0 && ic.h > 0) {
    const i0 = Math.floor((ic.x - merkez[0]) / DELIK_ARALIK) - 1, i1 = Math.max(Math.ceil((ic.x + ic.w - merkez[0]) / DELIK_ARALIK), i0);
    const j0 = Math.floor((ic.y - merkez[1]) / DELIK_ARALIK) - 1, j1 = Math.max(Math.ceil((ic.y + ic.h - merkez[1]) / DELIK_ARALIK), j0);
    ctx.fillStyle = rgba(C.delik, 0.8); ctx.beginPath();
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const x = merkez[0] + (i + 0.5) * DELIK_ARALIK, y = merkez[1] + (j + 0.5) * DELIK_ARALIK;
      if (x < ic.x || x > ic.x + ic.w || y < ic.y || y > ic.y + ic.h) continue;
      ctx.moveTo(x + DELIK_R, y); ctx.arc(x, y, DELIK_R, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  // 0,2 m arayla halkalar ve ölçek çubuğu.
  const aralik = HALKA_ADIM * L.metre;
  if (aralik > 1) {
    const erisim = Math.hypot(yuzey.w, yuzey.h) / 2, sayi = Math.min(Math.floor(erisim / aralik), 60);
    ctx.save();
    yuvarlakDikdortgen(ctx, yuzey.x, yuzey.y, yuzey.w, yuzey.h, yuzeyKose); ctx.clip();
    ctx.strokeStyle = rgba(C.railKenar, 0.22); ctx.lineWidth = 1; ctx.beginPath();
    for (let k = 1; k <= Math.max(sayi, 1); k++) { ctx.moveTo(merkez[0] + k * aralik, merkez[1]); ctx.arc(merkez[0], merkez[1], k * aralik, 0, Math.PI * 2); }
    ctx.stroke(); ctx.restore();
    const barY = yuzey.y + yuzey.h - OLCEK_IC, barSol = yuzey.x + OLCEK_IC, barG = Math.min(aralik, yuzey.w / 2 - 2 * OLCEK_IC);
    ctx.strokeStyle = C.ikincil; ctx.lineWidth = 2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(barSol, barY); ctx.lineTo(barSol + barG, barY);
    for (const x of [barSol, barSol + barG]) { ctx.moveTo(x, barY - OLCEK_CENTIK); ctx.lineTo(x, barY + OLCEK_CENTIK); }
    ctx.stroke(); ctx.lineCap = "butt";
    yaz(ctx, `${sayiTR(HALKA_ADIM, 1)} m`, barSol, barY - OLCEK_CENTIK - 2, C.ikincil, { taban: "bottom", rakam: true });
  }

  // Kuvvet ölçer.
  bulanik(ctx, 2, () => { daire(ctx, [merkez[0] + 1.5, merkez[1] + 2], SENSOR_R); ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fill(); });
  daire(ctx, merkez, SENSOR_R); ctx.fillStyle = celik(ctx, merkez, SENSOR_R); ctx.fill();
  ctx.strokeStyle = C.topuzKenar; ctx.lineWidth = 1; ctx.stroke();
  daire(ctx, merkez, SENSOR_R * 0.62); ctx.strokeStyle = "rgba(0,0,0,0.18)"; ctx.stroke();
  ctx.restore();
}

/** Düzenek: yörünge, ip, disk, oklar, yazılar. */
function duzenekCiz(ctx, w, h, s, d) {
  const L = yerlesim(w, h, s.r), merkez = L.merkez, yol = L.yorunge;
  ctx.save();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";

  // Yörünge (kesik) ve başlangıç çizgisi.
  ctx.strokeStyle = rgba(C.hub, 0.85); ctx.lineWidth = YORUNGE_G; ctx.setLineDash([5, 5]);
  daire(ctx, merkez, yol); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = C.ikincil; ctx.lineWidth = 2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(merkez[0] + yol - BASLANGIC, merkez[1]); ctx.lineTo(merkez[0] + yol + BASLANGIC, merkez[1]); ctx.stroke();
  ctx.lineCap = "butt";

  const c = Math.cos(d.aci), sn = Math.sin(d.aci);
  const konum = [merkez[0] + yol * c, merkez[1] - yol * sn];
  const ice = [-c, sn], ileri = [-sn, -c], disari = [c, -sn], geri = [sn, c];

  // İp ve halka.
  ctx.strokeStyle = C.ip; ctx.lineWidth = IP_G;
  const ipBas = oteleme(merkez, disari, GOZ_R);
  ctx.beginPath(); ctx.moveTo(ipBas[0], ipBas[1]); ctx.lineTo(konum[0], konum[1]); ctx.stroke();
  daire(ctx, merkez, GOZ_R); ctx.strokeStyle = C.halka; ctx.lineWidth = 1.6; ctx.stroke();

  const rho = diskYaricapi(s.m);
  const iceYer = Math.max(yol - SENSOR_R - SENSOR_BOSLUK, 0);
  const hizUz = yol * (HIZ_UZ[0] + (HIZ_UZ[1] - HIZ_UZ[0]) * pay(s.hiz, HIZ_ARALIGI));
  const iceUz = (p) => Math.min(iceYer, yol * (ICE_UZ[0] + (ICE_UZ[1] - ICE_UZ[0]) * p));
  const hizOku = okKur(konum, oteleme(konum, ileri, hizUz));
  const kuvvetOku = okKur(konum, oteleme(konum, ice, iceUz(pay(s.kuvvet, KUVVET_ARALIGI))));
  const ivmeBas = oteleme(konum, geri, IVME_KAYMA);
  const ivmeOku = okKur(ivmeBas, oteleme(ivmeBas, ice, iceUz(pay(s.ivme, IVME_ARALIGI))));

  // Disk, üstünde oklar.
  diskCiz(ctx, konum, rho);
  for (const [o, renk] of [[ivmeOku, RENK.uyari], [kuvvetOku, RENK.kuvvet], [hizOku, RENK.hiz]]) {
    if (o.cizilir) ok(ctx, o.bas[0], o.bas[1], o.son[0], o.son[1], { renk, kalinlik: OK_KALINLIK });
  }

  // Yazılar: okun yönüne göre aday yerler.
  const boyutOlc = (ad) => [sembol(ctx, ad, 0, 0, null, 20), 24];
  const istekler = [
    { ok: hizOku, yan: disari, teget: true, boyut: boyutOlc("v"), kuyrukAcikligi: 0 },
    { ok: kuvvetOku, yan: ileri, teget: false, boyut: boyutOlc("F"), kuyrukAcikligi: rho + 1 },
    { ok: ivmeOku, yan: geri, teget: false, boyut: boyutOlc("aₘ"), kuyrukAcikligi: GOVDE_YARI },
  ];
  const cizilenOklar = [hizOku, kuvvetOku, ivmeOku].filter((o) => o.cizilir);
  const engel = {
    binme(p, r) {
      const gerek = r + YAZI_BOSLUK, merkezden = mesafe(p, merkez);
      let toplam = Math.max(0, gerek - (Math.abs(merkezden - yol) - YORUNGE_G / 2));
      toplam += Math.max(0, gerek - (dogruMesafesi(p, merkez, konum) - IP_G / 2));
      toplam += Math.max(0, gerek - (merkezden - (SENSOR_R + 1)));
      toplam += Math.max(0, gerek - (mesafe(p, konum) - (rho + 1)));
      for (const o of cizilenOklar) toplam += Math.max(0, gerek - o.aciklik(p));
      return toplam;
    },
  };
  const yuzey = L.yuzey, sinir = { x: yuzey.x + 2, y: yuzey.y + 2, w: yuzey.w - 4, h: yuzey.h - 4 };
  const yerler = yaziYerleri(istekler, engel, sinir);
  [["v", RENK.hiz], ["F", RENK.kuvvet], ["aₘ", RENK.uyari]].forEach(([ad, renk], i) => {
    if (yerler[i]) sembol(ctx, ad, yerler[i][0], yerler[i][1], renk, 20, "center");
  });
  ctx.restore();
}

/** drawPuck: mat koyu silindir, ince kenar, iç halka, metal topuz, yumuşak gölge. */
function diskCiz(ctx, c, r) {
  bulanik(ctx, 2.2, () => { daire(ctx, [c[0] + 2.5, c[1] + 3], r * 1.08); ctx.fillStyle = "rgba(0,0,0,0.24)"; ctx.fill(); });
  const g = ctx.createRadialGradient(c[0] - 0.16 * r, c[1] - 0.24 * r, 0, c[0] - 0.16 * r, c[1] - 0.24 * r, 1.4 * r);
  g.addColorStop(0, C.diskIsik); g.addColorStop(0.7, C.cartUst); g.addColorStop(1, C.cartAlt);
  daire(ctx, c, r); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = C.cartKenar; ctx.lineWidth = 1; ctx.stroke();
  daire(ctx, c, r * 0.78); ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 1.2; ctx.stroke();
  const topuz = Math.max(r * 0.2, 2.4);
  daire(ctx, c, topuz); ctx.fillStyle = celik(ctx, c, topuz); ctx.fill();
  ctx.strokeStyle = C.topuzKenar; ctx.lineWidth = 0.6; ctx.stroke();
}

/** Sağdaki sütun (kartsız): kuvvet ölçer, kronometre ve tur, okların açıklaması, varsayım notu. */
function gostergeler(ctx, g, yuk, s, d) {
  const kuvvetMetin = `F = ${sayiTR(s.kuvvet, 2)} N`;
  const sureMetin = `t = ${sayiTR(d.t, 1)} s`;
  const okuma = (baslik, deger, x, y, renk) => {
    yaz(ctx, baslik, x, y, C.ikincil, { agirlik: "500", taban: "top" });
    // "F = 1,97 N": harf italik; yer yetmezse 28 pt'den 20 pt'ye küçülür (shrinkable).
    return degerYaz(ctx, deger, x, y + 24, renk, g - 0);
  };
  const degerYaz = (c, metin, x, y, renk, enGenis) => {
    const parca = metin.startsWith("F = ") || metin.startsWith("t = ") ? [metin.slice(0, 1), metin.slice(1)] : [null, metin];
    let boyut = 28;
    const olc2 = (b) => (parca[0] ? sembolGenisligi(c, parca[0], b) + olc(c, parca[1], b, "600") : olc(c, parca[1], b, "600"));
    while (boyut > 20 && olc2(boyut) > enGenis) boyut -= 1;
    let px = x;
    if (parca[0]) {
      c.font = `italic 600 ${boyut}px ${YAZI}`; c.textAlign = "left"; c.textBaseline = "top"; c.fillStyle = renk; c.fillText(parca[0], px, y);
      px += c.measureText(parca[0]).width;
    }
    yaz(c, parca[1], px, y, renk, { boyut, agirlik: "600", taban: "top", rakam: true });
    return olc2(boyut);
  };

  // Kısa ya da uzun başlıklar: yan yana sığmıyorsa kısalır.
  const sutunG = g;
  const genis = (baslik, metin) => Math.max(olc(ctx, baslik, 20, "500"), sembolGenisligi(ctx, metin.slice(0, 1), 28) + olc(ctx, metin.slice(1), 28, "600"));
  const turG = Math.max(olc(ctx, "Tur", 20, "500"), olc(ctx, String(d.tamam), 28, "600"));
  const uzunSatir = genis("Kronometre", sureMetin) + 16 + turG <= sutunG;
  const kuvvetBaslik = olc(ctx, "Kuvvet ölçer", 20, "500") <= sutunG ? "Kuvvet ölçer" : "Ölçer";
  let y = 0;
  okuma(kuvvetBaslik, kuvvetMetin, 0, y, RENK.kuvvet);
  y += 58 + 8;
  const sureBaslik = uzunSatir ? "Kronometre" : "Süre";
  const sureG = okuma(sureBaslik, sureMetin, 0, y, C.ink);
  const turX = Math.max(sureG, olc(ctx, sureBaslik, 20, "500")) + 16;
  yaz(ctx, "Tur", turX, y, C.ikincil, { agirlik: "500", taban: "top" });
  yaz(ctx, String(d.tamam), turX, y + 24, C.ink, { boyut: 28, agirlik: "600", taban: "top", rakam: true });
  y += 58 + 8 + 8;

  // Okların açıklaması.
  const satirlar = (kisa) => [
    ["v", "hız", RENK.hiz],
    ["aₘ", kisa ? "ivme" : "merkezcil ivme", RENK.uyari],
    ["F", kisa ? "kuvvet" : "ipin kuvveti", RENK.kuvvet],
  ];
  const sigiyor = (kisa) => Math.max(...satirlar(kisa).map(([, ad]) => LEJANT_SEMBOL_G + olc(ctx, ad, 20, "500"))) <= sutunG;
  const kisa = !sigiyor(false);
  satirlar(kisa).forEach(([sem, ad, renk], i) => {
    const sy = y + i * 28 + 12;
    sembol(ctx, sem, 0, sy, renk, 20, "left");
    yaz(ctx, ad, LEJANT_SEMBOL_G, sy, C.ink, { agirlik: "500" });
  });

  // Varsayım notu: en altta, satırlara bölünmüş.
  const not = "Sürtünme ve ipin kütlesi önemsenmiyor.";
  const kelimeler = not.split(" "), satirMetin = [];
  let su = "";
  for (const k of kelimeler) {
    const dene = su ? `${su} ${k}` : k;
    if (olc(ctx, dene, 20, "500") > sutunG && su) { satirMetin.push(su); su = k; } else su = dene;
  }
  if (su) satirMetin.push(su);
  const ustSinir = y + 3 * 28 + 4;
  satirMetin.forEach((t, i) => {
    const ny = yuk - (satirMetin.length - i) * 24;
    if (ny >= ustSinir - 4) yaz(ctx, t, 0, ny, C.ikincil, { agirlik: "500", taban: "top" });
  });
}
function sembolGenisligi(ctx, harf, boyut) { ctx.font = `italic 600 ${boyut}px ${YAZI}`; return ctx.measureText(harf).width; }
