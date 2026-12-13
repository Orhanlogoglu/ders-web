// Mekanik enerjinin korunumu: energyConservation deneyi (FİZ.10.2.4).
// Birebir taşıma: FizikKit/Simulations/EnergyConservation/EnergyConservationExperiment.swift (model, tanım, sınıf soruları, state(at:), iniş süresi tümlemesi)
// ve FizikDers/Simulations/EnergyConservation/EnergyConservationScene.swift (çanak pist, yükseklik cetveli, fotokapı ve göstergesi, kızak, hız oku, enerji çubukları).
// Fizik serbest moddaki EnergyTrack'tir: h(x) = H·(x/L)², H = 20 m, L = 25 m, g = 10 m/s²; sürtünme varsa f = 0,05·m·g (sabit büyüklük).
// Kızak sol yanda x₀ = −L·√(h₀/H) noktasından durgun bırakılır; alt noktadaki fotokapı hızı ölçer (hata yalnızca ona eklenir).
// Canlandırma gerçek zamanlıdır; süre iniş süresidir (≈ 2,0–3,0 s). Yalnızca açık tema.
import { RENK, yazi, zenginYazi, alfaRenk, sayiTR, nicelikTR, yuvarlakDikdortgen, ok } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { R3 } from "../../anim/elektrik3d.js";
import { arkaPlan, pistGovde, kizak3, kapi3 } from "../../anim/pist3d.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";

const NS = " ";            // dar bölünmez boşluk (değer ile birim arası)
const G = 10;                   // m/s²
const PIST_YUKSEKLIGI = 20;     // H (m)
const PIST_YARI_GENISLIK = 25;  // L (m)
const SURTUNME_ORANI = 0.05;    // f / (m·g)
const EN_UZUN_SURE = 8;         // canlandırmanın en uzun süresi (s)
const TUMLEV_ADIMI = 256;       // iniş süresinin sayısal tümlemesindeki aralık sayısı

export const tanim = {
  id: "energyConservation",
  baslik: "Mekanik enerjinin korunumu",
  konular: ["g10-enerji-mekanik-enerji"],
  parametreler: [
    { id: "releaseHeight", ad: "Bırakma yüksekliği", simge: "*h*₀", birim: "m", aralik: [1, 20], adim: 1, varsayilan: 5 },
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "kg", aralik: [10, 80], adim: 10, varsayilan: 40 },
    // Simgesi yok: tablo başlığında adı görünür.
    { id: "friction", ad: "Sürtünme", simge: "", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: ["Yok", "Var"] },
  ],
  // Ölçüm hatası yalnızca doğrudan ölçülen büyüklükte: fotokapının hızı. Eₚ = m·g·h₀ seçilen m ve h₀'dan hesaplanır (hata 0);
  // Eₖ ve Q öğrencinin hesaplayacağı türetilmiş büyüklüklerdir (hata 0, turet tablodaki hızdan yeniden hesaplar).
  olculen: [
    { id: "speed", ad: "Alt noktadaki hız", simge: "*v*", birim: "m/s", ondalik: 2, bagilHata: 0.01 },
    { id: "kineticEnergy", ad: "Alt noktadaki kinetik enerji", simge: "*E*ₖ", birim: "J", ondalik: 0, bagilHata: 0 },
    { id: "potentialEnergy", ad: "Bırakma anındaki potansiyel enerji", simge: "*E*ₚ", birim: "J", ondalik: 0, bagilHata: 0 },
    { id: "heat", ad: "Isıya dönüşen enerji", simge: "*Q*", birim: "J", ondalik: 0, bagilHata: 0 },
  ],
  grafikler: [
    // Başlangıçtan geçen doğru; eğim 2·g = 20 m/s² (sürtünmesiz).
    { x: "releaseHeight", y: "speed", yDonusum: "kare", orijin: true },
    // Eğim 1 (sürtünmesiz), sürtünmeyle 1'den küçük.
    { x: "potentialEnergy", y: "kineticEnergy", orijin: true },
    // Yatay doğru: hız kütleden bağımsız.
    { x: "mass", y: "speed" },
  ],
  sorular: [
    {
      tahmin: "Bırakma yüksekliğini 4 katına çıkarırsak alt noktadaki hız kaç katına çıkar?",
      dene: `Sürtünme yokken *h*₀ = 5${NS}m ve *h*₀ = 20${NS}m için ölçüm alın. Sonra başka yüksekliklerle de ölçüm alıp *v*²–*h*₀ grafiğini çizin.`,
      acikla: "Hız 4 katına değil, 2 katına çıkar. *v*²–*h*₀ grafiği başlangıçtan geçen bir doğrudur: hızın karesi bırakma yüksekliğiyle doğru orantılıdır.",
    },
    {
      tahmin: "Alt noktadaki hız ağır kızakta mı, hafif kızakta mı daha büyük olur?",
      dene: `Yüksekliği ve sürtünmeyi değiştirmeden kütleyi 10${NS}kg'dan 80${NS}kg'a kadar değiştirerek ölçüm alın; *v*–*m* grafiğini çizin.`,
      acikla: "Grafik yatay bir doğrudur: hız kütleye bağlı değildir. Kütle büyüdükçe *E*ₚ de *E*ₖ de aynı oranda büyür.",
    },
    {
      tahmin: "Sürtünme yokken alt noktadaki kinetik enerji, bırakma anındaki potansiyel enerjiden büyük mü, küçük mü, ona eşit mi olur?",
      dene: "Sürtünme yokken farklı yükseklik ve kütlelerle ölçüm alın; *E*ₖ–*E*ₚ grafiğini çizin.",
      acikla: "Noktalar eğimi 1 olan bir doğru üzerindedir: *E*ₖ = *E*ₚ. Potansiyel enerjinin tamamı kinetik enerjiye dönüşür; mekanik enerji korunur.",
    },
    {
      tahmin: "Sürtünme açılınca alt noktadaki kinetik enerji ve hız nasıl değişir?",
      dene: "Aynı yükseklik ve kütleyle önce sürtünme yokken, sonra varken ölçüm alın; *E*ₚ, *E*ₖ ve *Q* sütunlarını karşılaştırın.",
      acikla: "Sürtünme varken *E*ₖ, *E*ₚ'den küçüktür; aradaki fark (*Q* = *E*ₚ − *E*ₖ) ısıya dönüşür. Mekanik enerji azalır, toplam enerji korunur; *E*ₖ–*E*ₚ grafiğinin eğimi 1'den küçük olur.",
    },
  ],
};

// ---- Model (EnergyTrack + EnergyConservationExperiment) ----

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Ayarlardan düzenek (Setup + makeTrack): aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const h0 = a.releaseHeight, m = a.mass, surtunmeVar = a.friction >= 0.5;
  const f = surtunmeVar ? SURTUNME_ORANI * m * G : 0;
  const H = PIST_YUKSEKLIGI, L = PIST_YARI_GENISLIK;
  const toplam = m * G * h0;
  const birakX = -L * Math.sqrt(h0 / H);
  const c = H / (L * L);
  const ilkel = (x) => { const u = 2 * c * x; return (u * Math.sqrt(1 + u * u) + Math.asinh(u)) / (4 * c); };
  return {
    h0, m, surtunmeVar, f, toplam, birakX, H, L,
    yuk: (x) => { const r = x / L; return H * r * r; },
    egim: (x) => 2 * H * x / (L * L),
    yay: (x0, x1) => Math.abs(ilkel(x1) - ilkel(x0)),
  };
}

/** snapshot: ilk inişte x konumundaki durum; enerjiler korunumdan: Q = f·s, Eₖ = E − Eₚ − Q, v = √(2·Eₖ/m). */
function anlik(p, hedef, zaman, kapida) {
  const x = sinir(hedef, p.birakX, 0);
  const yukseklik = p.yuk(x);
  const potansiyel = p.m * G * yukseklik;
  const isi = Math.min(p.f * p.yay(p.birakX, x), p.toplam);
  const kinetik = Math.max(p.toplam - potansiyel - isi, 0);
  return { zaman, x, yukseklik, egim: p.egim(x), hiz: Math.sqrt(2 * kinetik / p.m), potansiyel, kinetik, isi, toplam: p.toplam, kapida };
}

/** Descent: x(w) = x₀·(1 − w²), w ∈ [0, 1]; zamanlar[k] = w = k/N noktasına varış süresi (orta nokta kuralı). */
function inis(p) {
  const bas = p.birakX, aralik = -bas, n = TUMLEV_ADIMI, dw = 1 / n;
  const zamanlar = [0];
  let t = 0;
  for (let j = 0; j < n; j++) {
    const w = (j + 0.5) * dw, x = bas + aralik * w * w;
    const hiz = anlik(p, x, 0, false).hiz, egim = p.egim(x);
    const ds = Math.sqrt(1 + egim * egim) * 2 * aralik * w * dw;
    t += hiz > 0 ? ds / hiz : Infinity;
    zamanlar.push(t);
  }
  const sure = zamanlar[zamanlar.length - 1];
  const parametre = (zaman) => {
    if (!(zaman > 0)) return 0;
    if (!(zaman < sure)) return 1;
    let lo = 0, hi = zamanlar.length - 1;
    while (hi - lo > 1) { const orta = (lo + hi) >> 1; if (zamanlar[orta] <= zaman) lo = orta; else hi = orta; }
    const aralikZ = zamanlar[hi] - zamanlar[lo];
    const kesir = aralikZ > 0 && Number.isFinite(aralikZ) ? (zaman - zamanlar[lo]) / aralikZ : 0;
    return (lo + kesir) / (zamanlar.length - 1);
  };
  return { zamanlar, sure, parametre };
}

const canlandirmaSuresi = (d) => (Number.isFinite(d.sure) && d.sure > 0 ? Math.min(d.sure, EN_UZUN_SURE) : EN_UZUN_SURE);

// Ayarlar çizim karesinde tekrar tekrar sorulur: iniş çizelgesi son ayar için saklanır.
let onbellek = { anahtar: "", p: null, d: null };
function hazirla(ayar) {
  const p = kurulum(ayar), anahtar = `${p.h0}|${p.m}|${p.f}`;
  if (onbellek.anahtar !== anahtar) onbellek = { anahtar, p, d: inis(p) };
  return onbellek;
}

export function olc(ayar) {
  const p = kurulum(ayar), alt = anlik(p, 0, 0, true);
  return { speed: alt.hiz, kineticEnergy: alt.kinetik, potentialEnergy: p.toplam, heat: alt.isi };
}

/** Türetilmiş büyüklükler, tablodaki (hatalı, yuvarlanmış) hızdan öğrencinin hesabıyla: Eₚ = m·g·h₀ (hatasız), Eₖ = ½·m·v², Q = Eₚ − Eₖ (sürtünme varken; yoksa 0). */
export function turet(degerler, ayar) {
  const p = kurulum(ayar), r = { ...degerler };
  const potansiyel = p.m * G * p.h0;
  r.potentialEnergy = potansiyel;
  const v = degerler.speed;
  if (!Number.isFinite(v)) return r;
  const kinetik = 0.5 * p.m * v * v;
  r.kineticEnergy = kinetik;
  r.heat = p.surtunmeVar ? potansiyel - kinetik : 0;
  return r;
}

/** Canlandırma süresi (s): iniş süresi, en çok 8 s. */
export function sure(ayar) { return canlandirmaSuresi(hazirla(ayar).d); }

/** Alt noktaya varış süresi (s, fiziksel). */
export function inisSuresi(ayar) { return hazirla(ayar).d.sure; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0 (ya da daha az, null) bırakma anı, sure ve sonrası alt nokta. */
export function durum(ayar, zaman) {
  const { p, d } = hazirla(ayar);
  if (!(Number.isFinite(zaman) && zaman > 0)) {
    return { zaman: 0, x: p.birakX, yukseklik: p.h0, egim: p.egim(p.birakX), hiz: 0, potansiyel: p.toplam, kinetik: 0, isi: 0, toplam: p.toplam, kapida: false };
  }
  const sureA = canlandirmaSuresi(d);
  if (zaman >= sureA) return anlik(p, 0, sureA, true);
  const fiziksel = Number.isFinite(d.sure) ? zaman * d.sure / sureA : zaman;
  const w = d.parametre(fiziksel);
  return anlik(p, p.birakX * (1 - w * w), zaman, false);
}

// ---- Sahne (EnergyConservationScene) ----
// ctx 640×420 mantıksal: üstte düzenek (pist, cetvel, fotokapı, kızak), altta dört enerji çubuğu.

const SATIR = 24;                  // 20 px yazının satır yüksekliği
const CUBUK_SATIRI = 28, CUBUK_YUKSEKLIGI = 22, ETIKET_GEN = 78, DEGER_GEN = 104, CUBUK_BOSLUK = 8;
const SOL_PAY = 76;                // cetvel etiketleri için
const IZGARA_ARALIGI = 5, CETVEL_CENTIGI = 1;

/** drawSled: pistin teğetine göre döndürülmüş gövde ve kızak ayağı. (tx, ty) pistle değme noktası; aci ekrandaki teğet açısı. */
function kizak(ctx, tx, ty, aci, gen, yuk, renk) {
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(aci);
  yuvarlakDikdortgen(ctx, -gen / 2, -yuk - 4, gen, yuk, yuk * 0.3); ctx.fillStyle = renk; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-gen / 2 - 6, -2); ctx.lineTo(gen / 2, -2); ctx.quadraticCurveTo(gen / 2 + 12, -2, gen / 2 + 10, -yuk * 0.6);
  ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
  ctx.restore();
}

function duzenek(ctx, W, H, p, d, okunanHiz, lab) {
  const yaziRenk = RENK.yazi, ikincil = RENK.ikincil, izgara = RENK.izgara, potansiyelRenk = RENK.uyari, hizRenk = RENK.hiz;
  const L = p.L, yuk = PIST_YUKSEKLIGI;
  // Dünya (m) → ekran, eşit ölçekli ve ortalanmış (PlotMapping.uniform).
  const cetvelX = -L - 2.5, xAlt = cetvelX - 0.5, xUst = L + 1, yAlt = -1, yUst = yuk + 2;
  const kx = SOL_PAY, ky = 4, kw = Math.max(W - SOL_PAY - 4, 10), kh = Math.max(H - 8, 10);
  const olcek = Math.min(kw / (xUst - xAlt), kh / (yUst - yAlt));
  const rw = (xUst - xAlt) * olcek, rh = (yUst - yAlt) * olcek;
  const rx = kx + kw / 2 - rw / 2, ry = ky + kh / 2 - rh / 2;
  const sx = (x) => rx + (x - xAlt) * olcek, sy = (y) => ry + (yUst - y) * olcek;
  const zeminY = sy(0), cetvelSX = sx(cetvelX), kapiX = sx(0);

  // Kılavuz çizgileri (5 m'de bir).
  ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = alfaRenk(izgara, 0.6); ctx.lineWidth = 1; ctx.beginPath();
  for (let k = 1; k <= yuk / IZGARA_ARALIGI; k++) { const y = sy(k * IZGARA_ARALIGI); ctx.moveTo(cetvelSX, y); ctx.lineTo(sx(L), y); }
  ctx.stroke(); ctx.restore();

  // Kızak ölçüleri (boyu kütleyle, küp kökü, biraz büyür) ve pist/kızak/kapı: 3B blok (lab yoksa 2B yedek).
  const kutleOlcegi = Math.cbrt(p.m / 40);
  const kizakGen = Math.max(3.4 * olcek * kutleOlcegi, 16), kizakYuk = Math.max(1.7 * olcek * kutleOlcegi, 8);
  const birakY = sy(p.h0);
  const kapiYari = 1.2, kapiTepe = 4.5, kapiTepeY = sy(kapiTepe);
  const tx = sx(d.x), ty = sy(d.yukseklik), aci = -Math.atan(d.egim);
  const izVar = d.x > p.birakX + 0.01;
  const boyutlu = lab?.ciz(ctx, (g) => {
    pistGovde(g, L, sx, sy, (u) => p.yuk(u), -1);
    kapi3(g, sx(-kapiYari), sx(kapiYari), sy(p.yuk(kapiYari)), kapiTepeY, d.kapida);
    if (izVar) kizak3(g, sx(p.birakX), birakY, -Math.atan(p.egim(p.birakX)), kizakGen, kizakYuk, R3.koyu, .22);
    kizak3(g, tx, ty, aci, kizakGen, kizakYuk, R3.koyu);
  });
  if (!boyutlu) {
    const egri = new Path2D(), N = 120;
    for (let i = 0; i <= N; i++) {
      const x = -L + 2 * L * i / N, px = sx(x), py = sy(p.yuk(x));
      if (i === 0) egri.moveTo(px, py); else egri.lineTo(px, py);
    }
    const zemin = new Path2D(egri);
    zemin.lineTo(sx(L), sy(-1)); zemin.lineTo(sx(-L), sy(-1)); zemin.closePath();
    ctx.fillStyle = alfaRenk(ikincil, 0.12); ctx.fill(zemin);
    ctx.strokeStyle = yaziRenk; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(egri);
  }

  // Yükseklik cetveli: 1 m'de bir çentik, 5 m'de bir etiket; sıfır düzeyi pistin en alt noktası.
  ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(cetvelSX, zeminY); ctx.lineTo(cetvelSX, sy(yuk)); ctx.stroke();
  for (let k = 0; k <= yuk; k += CETVEL_CENTIGI) {
    const y = sy(k), buyuk = k % IZGARA_ARALIGI === 0;
    ctx.lineWidth = buyuk ? 2 : 1;
    ctx.beginPath(); ctx.moveTo(cetvelSX - (buyuk ? 12 : 6), y); ctx.lineTo(cetvelSX, y); ctx.stroke();
    if (buyuk) yazi(ctx, nicelikTR(k, "m", 0), cetvelSX - 16, y, { boyut: 20, renk: ikincil, hiza: "right", taban: "middle" });
  }

  // Bırakma yüksekliği: cetvelde renkli şerit, bırakma noktasına kesik çizgi, h₀ etiketi.
  ctx.strokeStyle = potansiyelRenk; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cetvelSX + 5, zeminY); ctx.lineTo(cetvelSX + 5, birakY); ctx.stroke();
  ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = alfaRenk(potansiyelRenk, 0.8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cetvelSX + 5, birakY); ctx.lineTo(sx(p.birakX), birakY); ctx.stroke(); ctx.restore();
  const birakEtiketY = zeminY - birakY >= 44 ? (zeminY + birakY) / 2 : birakY - 18;
  zenginYazi(ctx, "*h*₀", cetvelSX + 14, birakEtiketY, { boyut: 20, renk: potansiyelRenk, taban: "middle" });

  // Fotokapı: pistin en alt noktasının üstünde kemer (3B ya da 2B yedek); ışın üst koldan en alt noktaya iner.
  if (!boyutlu) {
    ctx.beginPath();
    ctx.moveTo(sx(-kapiYari), sy(p.yuk(-kapiYari))); ctx.lineTo(sx(-kapiYari), kapiTepeY);
    ctx.lineTo(sx(kapiYari), kapiTepeY); ctx.lineTo(sx(kapiYari), sy(p.yuk(kapiYari)));
    ctx.strokeStyle = ikincil; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  }
  ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = d.kapida ? hizRenk : alfaRenk(ikincil, 0.7); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(kapiX, kapiTepeY); ctx.lineTo(kapiX, zeminY); ctx.stroke(); ctx.restore();
  if (!boyutlu) { yuvarlakDikdortgen(ctx, kapiX - 10, kapiTepeY - 8, 20, 16, 4); ctx.fillStyle = d.kapida ? hizRenk : yaziRenk; ctx.fill(); }

  // 2B yedek kızak (izi ve kızağın kendisi).
  if (!boyutlu) {
    if (izVar) kizak(ctx, sx(p.birakX), birakY, -Math.atan(p.egim(p.birakX)), kizakGen, kizakYuk, alfaRenk(yaziRenk, 0.22));
    kizak(ctx, tx, ty, aci, kizakGen, kizakYuk, yaziRenk);
  }

  // Hız oku: pistin teğeti boyunca, boyu hızla orantılı (20 m/s → 10 m).
  if (d.hiz > 0.3) {
    const kayma = kizakYuk / 2 + 4, mx = tx + Math.sin(aci) * kayma, my = ty - Math.cos(aci) * kayma;
    const uz = d.hiz / 20 * 10 * olcek;
    ok(ctx, mx, my, mx + Math.cos(aci) * uz, my + Math.sin(aci) * uz, { renk: hizRenk, kalinlik: 4, hale: false });
  }

  // Fotokapının göstergesi: üstte ortada, kabloyla algılayıcıya bağlı. Yer darsa yalnızca değer.
  const hizOndalik = tanim.olculen[0].ondalik;
  const deger = !d.kapida ? "—" : okunanHiz === null ? "…" : nicelikTR(okunanHiz, "m/s", hizOndalik);
  const metin = `*v* = ${deger}`, ornek = `*v* = ${nicelikTR(88.88, "m/s", 2)}`;
  const degerBoyu = 24, baslikBoyu = 20, bosluk = 10;
  const olc2 = (m, boyut, kalin) => { ctx.font = `${kalin ? "bold " : ""}${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; return ctx.measureText(m.replace(/\*/g, "")).width; };
  const degerG = olc2(ornek, degerBoyu, true), baslikG = olc2("Fotokapı", baslikBoyu, false);
  const ust = ry + 2, degerYuk = 28, baslikYuk = 24;
  const baslikVar = ust + 2 * bosluk + baslikYuk + 2 + degerYuk < kapiTepeY - 16;
  const kutuG = Math.max(degerG, baslikVar ? baslikG : 0) + 2 * bosluk, kutuY = (baslikVar ? baslikYuk + 2 : 0) + degerYuk + 2 * bosluk;
  const kutuX = kapiX - kutuG / 2;
  ctx.strokeStyle = ikincil; ctx.lineWidth = 2; ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(kapiX, kapiTepeY - 8); ctx.lineTo(kapiX, ust + kutuY); ctx.stroke();
  yuvarlakDikdortgen(ctx, kutuX, ust, kutuG, kutuY, 10); ctx.fillStyle = RENK.yuzey; ctx.fill();
  ctx.strokeStyle = d.kapida ? hizRenk : RENK.cizgi; ctx.lineWidth = d.kapida ? 3 : 2; ctx.stroke();
  if (baslikVar) yazi(ctx, "Fotokapı", kapiX, ust + bosluk, { boyut: baslikBoyu, renk: ikincil, hiza: "center", taban: "top" });
  zenginYazi(ctx, metin, kapiX, ust + kutuY - bosluk, { boyut: degerBoyu, kalin: true, renk: okunanHiz !== null ? hizRenk : ikincil, hiza: "center", taban: "bottom" });
}

/** EnergyConservationBars: Eₚ, Eₖ, Q ve üst üste konmuş "Toplam"; ölçek toplam enerji. Okuma varsa Eₖ, Q ve Toplam sayıları tablodaki değerlerdir. */
function cubuklar(ctx, x, y, genislik, d, okuma) {
  const potansiyel = { deger: d.potansiyel, renk: RENK.uyari };
  const kinetik = { deger: d.kinetik, renk: RENK.vurgu };
  const isi = { deger: d.isi, renk: RENK.kuvvet };
  const kinetikDeger = okuma?.kineticEnergy ?? kinetik.deger;
  const isiDeger = okuma?.heat ?? isi.deger;
  const toplamDeger = okuma?.potentialEnergy ?? d.toplam;
  const satirlar = [
    ["*E*ₚ", [potansiyel], potansiyel.deger],
    ["*E*ₖ", [kinetik], kinetikDeger],
    ["*Q*", [isi], isiDeger],
    ["Toplam", [potansiyel, kinetik, isi], toplamDeger],
  ];
  const toplam = Math.max(d.toplam, 1e-9);
  const cubukX = x + ETIKET_GEN + CUBUK_BOSLUK, cubukG = Math.max(genislik - ETIKET_GEN - DEGER_GEN - 2 * CUBUK_BOSLUK, 10);
  satirlar.forEach(([etiket, parcalar, deger], i) => {
    const cy = y + i * CUBUK_SATIRI + CUBUK_YUKSEKLIGI / 2, ust = cy - CUBUK_YUKSEKLIGI / 2;
    zenginYazi(ctx, etiket, x, cy, { boyut: 20, renk: RENK.yazi, taban: "middle" });
    ctx.save();
    yuvarlakDikdortgen(ctx, cubukX, ust, cubukG, CUBUK_YUKSEKLIGI, CUBUK_YUKSEKLIGI / 2);
    ctx.fillStyle = alfaRenk(RENK.cizgi, 0.4); ctx.fill(); ctx.clip();
    let px = cubukX;
    for (const s of parcalar) { const gen = cubukG * sinir(s.deger / toplam, 0, 1); ctx.fillStyle = s.renk; ctx.fillRect(px, ust, gen, CUBUK_YUKSEKLIGI); px += gen; }
    ctx.restore();
    yazi(ctx, nicelikTR(deger, "J", 0), x + genislik, cy, { boyut: 20, renk: RENK.yazi, hiza: "right", taban: "middle" });
  });
}

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (kızak bırakma noktasında durgun). `okuma` yalnızca kızak kapıdayken kullanılır. */
export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const { p } = hazirla(ayar), d = durum(ayar, zaman ?? 0);
  const gosterilen = d.kapida ? okuma : null;
  const cubukYuk = 4 * CUBUK_SATIRI, bos = 8;
  arkaPlan(ctx, w, h);
  duzenek(ctx, w, h - cubukYuk - bos, p, d, gosterilen?.speed ?? null, lab);
  cubuklar(ctx, 4, h - cubukYuk, w - 8, d, gosterilen);
}
