// Isıl denge (FİZ.9.4.4): yalıtılmış kapta (köpük bardak) soğuk sıvı; sıcak madde kabın üstünden sıvıya iner. İki termometre,
// ısı okları ve iki sıcaklığın zamanla değişimi (iki eğri aynı değere yaklaşır).
// Birebir taşıma: FizikKit/Simulations/ThermalEquilibrium/ThermalEquilibriumExperiment.swift (model, serbest mod)
// ve FizikDers/Simulations/ThermalEquilibrium/ThermalEquilibriumScene.swift (çizim). Serbest mod: 6 s'lik canlandırma
// döngüyle oynar, göstergeler hatasız modeli yazar (ölçüm hatası yalnızca deney modundadır, web'de yok).
import * as model from "../anim/isiSim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
const { RENK } = model;
import { alfaRenk, yazi, yaziGenisligi, zenginYazi, yuvarlakDikdortgen, kesikli, ok } from "../anim/cizim.js";

// ---- Model (ThermalEquilibriumExperiment) ----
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
const TUR_SONU_BEKLEME = 1.5;

export const ayarlar = [
  { id: "hotMaterial", ad: "Sıcak madde", tur: "secim", secenekler: SICAK_MADDELER.map((m) => m.ad), varsayilan: 0 },
  { id: "hotMass", ad: "Kütle *m*₁", min: 50, max: 500, adim: 50, varsayilan: 100, birim: "g", ondalik: 0 },
  { id: "hotTemperature", ad: "İlk sıcaklık *T*₁", min: 40, max: 100, adim: 5, varsayilan: 80, birim: "°C", ondalik: 0 },
  { id: "coldLiquid", ad: "Soğuk sıvı", tur: "secim", secenekler: SOGUK_SIVILAR.map((m) => m.ad), varsayilan: 0 },
  { id: "coldMass", ad: "Kütle *m*₂", min: 50, max: 500, adim: 50, varsayilan: 100, birim: "g", ondalik: 0 },
  { id: "coldTemperature", ad: "İlk sıcaklık *T*₂", min: 10, max: 30, adim: 5, varsayilan: 20, birim: "°C", ondalik: 0 },
];
export const zamanli = true;
export const formuller = ["*Q*_{verilen} = *Q*_{alınan}", "*Q* = *m*·*c*·Δ*T*"];

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): eksik/sonlu olmayan varsayılanı alır, aralığa sıkıştırılır, seçenek sırası yuvarlanır. */
function kur(deger) {
  const sayisal = (id) => { const a = ayarlar.find((x) => x.id === id); const ham = deger[id]; return Number.isFinite(ham) ? (a.tur ? ham : sinir(ham, a.min, a.max)) : a.varsayilan; };
  const sira = (id, n) => sinir(Math.round(sayisal(id)), 0, n - 1);
  const sicakSira = sira("hotMaterial", SICAK_MADDELER.length), soguk = sira("coldLiquid", SOGUK_SIVILAR.length);
  const s = {
    sicakSira, sicakMadde: SICAK_MADDELER[sicakSira], sicakKutle: sayisal("hotMass"), sicakT: sayisal("hotTemperature"),
    sogukSira: soguk, sogukSivi: SOGUK_SIVILAR[soguk], sogukKutle: sayisal("coldMass"), sogukT: sayisal("coldTemperature"),
  };
  s.sicakSigasi = Math.max(s.sicakKutle, 0) * s.sicakMadde.ozIsi;
  s.sogukSigasi = Math.max(s.sogukKutle, 0) * s.sogukSivi.ozIsi;
  s.denge = dengeSicakligi(s.sicakSigasi, s.sicakT, s.sogukSigasi, s.sogukT);
  s.aktarilan = s.sicakSigasi * (s.sicakT - s.denge);
  return s;
}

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
const kucukHarf = (m) => m.toLocaleLowerCase("tr");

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
    { ad: "Denge sıcaklığı *T*", deger: sayi(s.denge, 1), birim: "°C" },
    { ad: "Sıcak maddenin verdiği ısı *Q*_{verilen}", deger: sayi(s.sicakSigasi * (s.sicakT - s.denge), 0), birim: "cal" },
    { ad: "Soğuk sıvının aldığı ısı *Q*_{alınan}", deger: sayi(s.sogukSigasi * (s.denge - s.sogukT), 0), birim: "cal" },
    { ad: `${s.sicakMadde.ad}: *c*`, deger: sayi(s.sicakMadde.ozIsi, 2), birim: "" },
    { ad: `${s.sogukSivi.ad}: *c*`, deger: sayi(s.sogukSivi.ozIsi, 2), birim: "" },
  ];
}

export function aciklama(deger) {
  const s = kur(deger);
  return `Yalıtılmış kapta soğuk sıvı ve içine konan sıcak madde; iki termometre ve sıcaklık–zaman grafiği. Sıcak madde ${kucukHarf(s.sicakMadde.ad)}, ${nicelik(s.sicakKutle, "gram", 0)}, ilk sıcaklık ${nicelik(s.sicakT, "santigrat derece", 1)}; soğuk sıvı ${kucukHarf(s.sogukSivi.ad)}, ${nicelik(s.sogukKutle, "gram", 0)}, ilk sıcaklık ${nicelik(s.sogukT, "santigrat derece", 1)}.`;
}

// ---- Çizim ----
const satirY = (boyut) => Math.round(boyut * 1.2);

export function ciz(ctx, W, H, durum) {
  const lab = durum.lab;
  model.zemin(ctx,W,H);
  const s = kur(durum.deger);
  const t = turZamani(durum, CANLANDIRMA);
  const d = durumHesapla(s, t);
  const gostergeAdlari = {
    sicak: s.sicakMadde.sivi ? `Sıcak ${kucukHarf(s.sicakMadde.ad)}` : s.sicakMadde.ad,
    soguk: s.sogukSivi.ad === "Su" ? "Soğuk su" : s.sogukSivi.ad,
  };
  const okunan = d.dengede;   // dengede tablodaki (hatasız) denge sıcaklığı: vurgulu
  const sicakMetni = nicelik(d.dengede ? s.denge : d.sicak, "°C", 1), sogukMetni = nicelik(d.dengede ? s.denge : d.soguk, "°C", 1);

  const kurW = Math.min(Math.max(W * 0.42, 180), 420), aralik = 16;
  // Soldaki düzenek.
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, kurW, H); ctx.clip();
  duzenek(ctx, kurW, H, s, d, lab);
  ctx.restore();

  // Sağda: iki gösterge ve grafik.
  const sx = kurW + aralik, sw = W - sx;
  const gosterge1 = gostergeCiz(ctx, sx, 0, sw, gostergeAdlari.sicak, sicakMetni, RENK.isi, okunan);
  const gosterge2 = gostergeCiz(ctx, sx, gosterge1 + 8, sw, gostergeAdlari.soguk, sogukMetni, RENK.vurgu, okunan);
  const gy = gosterge1 + 8 + gosterge2 + 8;
  ctx.save(); ctx.translate(sx, gy); ctx.beginPath(); ctx.rect(0, 0, sw, H - gy); ctx.clip();
  grafik(ctx, sw, H - gy, s, d);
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
function grafik(ctx, W, H, s, d) {
  const ink = RENK.yazi, ikincil = RENK.ikincil, izgara = RENK.izgara, sicakRenk = RENK.isi, sogukRenk = RENK.vurgu;
  const sureNokta = 90, ornekler = [];
  for (let k = 0; k <= sureNokta; k++) { const st = durumHesapla(s, d.t * k / sureNokta); ornekler.push({ t: st.t, sicak: st.sicak, soguk: st.soguk }); }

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
