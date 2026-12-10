// Hidrolik kaldırma: hydraulicLift deneyi (9. sınıf Akışkanlar, FİZ.9.3.3 "STEM: hidrolik kaldırma yarışması").
// Birebir taşıma: FizikKit/Simulations/HydraulicLift/HydraulicLiftExperiment.swift (model, tanım, sınıf soruları, state(at:), derive)
// ve FizikDers/Simulations/HydraulicLift/HydraulicLiftScene.swift (500×360 tasarım uzayı: solda küçük, sağda büyük şırınga, altta hortum).
// Çizim serbest moddaki (simulasyonlar/hydraulicLift.js) çizimden alındı; fark: durum kabuğun `zaman`ından gelir; süre bitince
// göstergeler ve "Yük kalktı/kalkmadı" yazısı yalnızca `okuma`daki (tablodaki, ölçüm hatalı) değerleri yazar; yoksa "…"; ölçüm yokken "—".
// Birimler Swift'tekiyle aynı: çap mm, kuvvet N, yol mm. Ölçüm hatası yalnızca F₂ ve s₂'de (%2); "yük kalktı mı" turet ile tablodaki F₂'den.
import { RENK, zenginYazi } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = " ";   // dar bölünmez boşluk
const KUCUK_YOL = 10;   // s₁ (mm), ölçümde hep aynı
const BEKLEME = 0.5, ITME = 2.5, OTURMA = 1.0, SURE = BEKLEME + ITME + OTURMA;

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
  id: "hydraulicLift",
  baslik: "Hidrolik kaldırma",
  konular: ["g9-akiskanlar-sivilarda-basinc"],
  parametreler: [
    { id: "smallDiameter", ad: "Küçük şırınganın çapı", simge: "*d*₁", birim: "mm", aralik: [10, 30], adim: 5, varsayilan: 10 },
    { id: "largeDiameter", ad: "Büyük şırınganın çapı", simge: "*d*₂", birim: "mm", aralik: [20, 60], adim: 10, varsayilan: 40 },
    { id: "appliedForce", ad: "Uygulanan kuvvet", simge: "*F*₁", birim: "N", aralik: [5, 50], adim: 5, varsayilan: 10 },
    { id: "loadWeight", ad: "Yükün ağırlığı", simge: "*W*", birim: "N", aralik: [20, 400], adim: 20, varsayilan: 100 },
  ],
  // Ölçüm hatası yalnızca dinamometre ve cetvelde (%2); "kalktı mı" türetilir (hata 0).
  olculen: [
    { id: "outputForce", ad: "Büyük pistondaki kuvvet", simge: "*F*₂", birim: "N", ondalik: 1, bagilHata: 0.02 },
    { id: "lifted", ad: "Yük kalktı mı (1 evet, 0 hayır)", simge: "", birim: "", ondalik: 0, bagilHata: 0 },
    { id: "largeTravel", ad: "Büyük pistonun yolu", simge: "*s*₂", birim: "mm", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    // Aynı çaplarda başlangıçtan geçen doğru; eğim (d₂/d₁)² (d₁ = 10, d₂ = 40 için 16).
    { x: "appliedForce", y: "outputForce", orijin: true },
    // Aynı F₁ ve d₁'de başlangıçtan geçen doğru: F₂ ∝ d₂².
    { x: "largeDiameter", y: "outputForce", xDonusum: "kare", orijin: true },
    // Yol, alan oranıyla ters orantılı: s₂ ∝ 1/d₂².
    { x: "largeDiameter", y: "largeTravel", xDonusum: "tersKare", orijin: true },
  ],
  sorular: [
    {
      tahmin: "Büyük şırınganın çapı 2 katına çıkarsa büyük pistondaki kuvvet kaç katına çıkar?",
      dene: `*d*₁ = 10${NS}mm, *F*₁ = 10${NS}N olsun. *d*₂ = 20${NS}mm ve *d*₂ = 40${NS}mm için ölçüm alın.`,
      acikla: `4 katına çıkar: *d*₂ = 20${NS}mm iken *F*₂ = 40${NS}N, *d*₂ = 40${NS}mm iken 160${NS}N okunur. Alan çapın karesiyle orantılıdır; çap 2 katına çıkınca alan 4 katına çıkar, basınç aynı kaldığı için kuvvet de 4 katı olur.`,
    },
    {
      tahmin: `Aynı kuvvetle itince 200${NS}N'lık yük kalkar mı?`,
      dene: `*d*₁ = 10${NS}mm, *F*₁ = 10${NS}N, *W* = 200${NS}N olsun. *d*₂ = 30${NS}mm ve *d*₂ = 50${NS}mm için ölçüm alın.`,
      acikla: `*d*₂ = 30${NS}mm'de kalkmaz: *F*₂ = 90${NS}N, *W*'dan küçüktür; iki piston da yerinde kalır. *d*₂ = 50${NS}mm'de kalkar: *F*₂ = 250${NS}N ≥ 200${NS}N. Yarışmada aynı kuvvetle en ağır yükü büyük çaplı şırınga kaldırır.`,
    },
    {
      tahmin: "Küçük şırınganın çapını 2 katına çıkarırsak büyük pistondaki kuvvet nasıl değişir?",
      dene: `*d*₂ = 40${NS}mm, *F*₁ = 10${NS}N olsun. *d*₁ = 10${NS}mm ve *d*₁ = 20${NS}mm için ölçüm alın.`,
      acikla: `Dörtte birine düşer: *d*₁ = 10${NS}mm iken *F*₂ = 160${NS}N, *d*₁ = 20${NS}mm iken 40${NS}N. Alan oranı 16'dan 4'e iner; kuvvetten kazanç azalır. Aynı kuvvetle itildiğinde küçük şırınga ne kadar ince olursa kazanç o kadar büyük olur.`,
    },
    {
      tahmin: `Küçük piston 10${NS}mm itilince büyük piston da 10${NS}mm yükselir mi?`,
      dene: `*d*₁ = 10${NS}mm, *F*₁ = 20${NS}N, *W* = 20${NS}N olsun. *d*₂ = 20${NS}mm ve *d*₂ = 30${NS}mm için ölçüm alıp *s*₂ değerlerine bakın.`,
      acikla: `Yükselmez: *d*₂ = 20${NS}mm'de 2,5${NS}mm, *d*₂ = 30${NS}mm'de yaklaşık 1,11${NS}mm yükselir. Sıvı sıkıştırılamaz; küçük pistonun ittiği sıvı geniş pistonun altında ince bir tabaka olur. Kuvvetten kazanılır ama yoldan kaybedilir.`,
    },
  ],
  formuller: ["*F*₁/*A*₁ = *F*₂/*A*₂"],
};

// ---- Model (HydraulicLiftExperiment) ----
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır. */
function kur(ayar) {
  const a = ayarSik(tanim, ayar);
  const alanOrani = (a.largeDiameter / a.smallDiameter) ** 2;
  const cikis = a.appliedForce * alanOrani;
  const kalkar = cikis + 1e-9 >= a.loadWeight;
  const idealYol = KUCUK_YOL / alanOrani;
  return { d1: a.smallDiameter, d2: a.largeDiameter, f1: a.appliedForce, w: a.loadWeight, alanOrani, cikis, kalkar, idealYol, yol: kalkar ? idealYol : 0 };
}

function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? sinir(zaman, 0, SURE) : 0;
  const ham = sinir((t - BEKLEME) / ITME, 0, 1), ilerleme = ham * ham * (3 - 2 * ham);
  return { time: t, kucukYol: s.kalkar ? KUCUK_YOL * ilerleme : 0, buyukYol: s.kalkar ? s.idealYol * ilerleme : 0, kalkar: s.kalkar, bitti: t >= SURE };
}

export function olc(ayar) {
  const s = kur(ayar);
  // Yol, yük kalkmasa da hacim eşitliğinden beklenen yoldur (öğrenci karşılaştırır).
  return { outputForce: s.cikis, lifted: s.kalkar ? 1 : 0, largeTravel: s.idealYol };
}

/** "Yük kalktı mı": tablodaki (hatalı, yuvarlanmış) F₂ ile W'nin karşılaştırması. */
export function turet(degerler, ayar) {
  const f = degerler.outputForce;
  if (!Number.isFinite(f)) return degerler;
  return { ...degerler, lifted: f + 1e-9 >= kur(ayar).w ? 1 : 0 };
}

/** Her ölçümde 4 s: bekleme, itme, son durum. */
export function sure() { return SURE; }

export function durum(ayar, zaman) { return durumHesapla(kur(ayar), zaman); }

// ---- Çizim (HydraulicLiftScene + HydraulicLiftCanvas) ----
function gostergeler(s, d, basladi, okuma) {
  if (!basladi) return { kuvvet: "—", kucuk: "—", buyuk: "—", durum: "", okuma: false };
  if (!d.bitti) return { kuvvet: nicelik(s.cikis, "N", 1), kucuk: nicelik(d.kucukYol, "mm", 1), buyuk: nicelik(d.buyukYol, "mm", 2), durum: "", okuma: false };
  if (!okuma) return { kuvvet: "…", kucuk: "…", buyuk: "…", durum: "", okuma: false };
  const kuvvet = Number.isFinite(okuma.outputForce) ? nicelik(okuma.outputForce, "N", 1) : "…";
  const kalkti = (Number.isFinite(okuma.lifted) ? okuma.lifted : (s.kalkar ? 1 : 0)) >= 0.5;
  const kucuk = nicelik(kalkti ? KUCUK_YOL : 0, "mm", 1);
  const buyuk = kalkti ? (Number.isFinite(okuma.largeTravel) ? nicelik(okuma.largeTravel, "mm", 2) : "…") : nicelik(0, "mm", 2);
  return { kuvvet, kucuk, buyuk, durum: kalkti ? "Yük kalktı" : "Yük kalkmadı", okuma: true, kalkti };
}

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (başlangıç düzeyi, göstergeler "—"). `okuma` yalnızca süre bitince kullanılır. */
export function sahne(ctx, W, H, { ayar, zaman = null, okuma = null }) {
  const s = kur(ayar);
  const basladi = zaman !== null;
  const d = durumHesapla(s, basladi ? zaman : 0);
  const g = gostergeler(s, d, basladi, d.bitti ? okuma : null);

  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, kuvvetRenk = RENK.kuvvet, basincRenk = RENK.vurgu;
  const metal = RENK.genel, suRenk = "#B9D8F4", zeminRenk = "rgba(103,107,113,0.25)";
  const cizgi = 3;
  const okumaRenk = g.okuma ? RENK.vurgu : mürekkep;
  const basincUzunluk = 10 + 28 * Math.min(1, (s.f1 / (s.d1 * s.d1)) / 0.5);

  const u = Math.min(W / 500, H / 360);
  if (!(u > 0) || !Number.isFinite(u)) return;
  const ox = (W - 500 * u) / 2, oy = (H - 360 * u) / 2;
  const X = (x) => ox + x * u, Y = (y) => oy + y * u;
  const dik = (x1, y1, x2, y2) => [X(x1), Y(y1), (x2 - x1) * u, (y2 - y1) * u];
  const ok = (ax, ay, bx, by, renk, kalin) => {
    ctx.save();
    ctx.strokeStyle = renk; ctx.lineWidth = kalin; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    const aci = Math.atan2(by - ay, bx - ax), bas = 9 * u;
    ctx.fillStyle = renk; ctx.beginPath(); ctx.moveTo(bx, by);
    ctx.lineTo(bx - bas * Math.cos(aci - 0.45), by - bas * Math.sin(aci - 0.45));
    ctx.lineTo(bx - bas * Math.cos(aci + 0.45), by - bas * Math.sin(aci + 0.45));
    ctx.closePath(); ctx.fill(); ctx.restore();
  };

  // Ölçü: şırınga genişliği 3 pt/mm; piston yolu 4 pt/mm.
  const w1 = s.d1 * 3, w2 = s.d2 * 3;
  const cx1 = 85, cx2 = 365, kenar = 125, dip = 300, baslangicYuz = 165, hortum = 322;
  const yuz1 = baslangicYuz + d.kucukYol * 4, yuz2 = baslangicYuz - d.buyukYol * 4;

  ctx.save();
  ctx.lineJoin = "miter"; ctx.lineCap = "butt";

  // Zemin.
  ctx.fillStyle = zeminRenk; ctx.fillRect(...dik(0, 338, 500, 360));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7;
  ctx.beginPath(); ctx.moveTo(X(0), Y(338)); ctx.lineTo(X(500), Y(338)); ctx.stroke();

  // Sıvı: iki şırınga, boyunlar ve hortum.
  ctx.fillStyle = suRenk;
  ctx.fillRect(...dik(cx1 - w1 / 2, yuz1, cx1 + w1 / 2, dip));
  ctx.fillRect(...dik(cx2 - w2 / 2, yuz2, cx2 + w2 / 2, dip));
  ctx.fillRect(...dik(cx1 - 7, dip, cx1 + 7, hortum + 7));
  ctx.fillRect(...dik(cx2 - 7, dip, cx2 + 7, hortum + 7));
  ctx.fillRect(...dik(cx1 - 7, hortum - 7, cx2 + 7, hortum + 7));

  // Duvarlar.
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi; ctx.lineJoin = "round";
  ctx.beginPath();
  for (const [cx, ww] of [[cx1, w1], [cx2, w2]]) {
    ctx.moveTo(X(cx - ww / 2), Y(kenar));
    ctx.lineTo(X(cx - ww / 2), Y(dip));
    ctx.lineTo(X(cx - 7), Y(dip));
    ctx.lineTo(X(cx - 7), Y(hortum - 7 + (cx === cx1 ? 14 : 0)));
    ctx.moveTo(X(cx + ww / 2), Y(kenar));
    ctx.lineTo(X(cx + ww / 2), Y(dip));
    ctx.lineTo(X(cx + 7), Y(dip));
    ctx.lineTo(X(cx + 7), Y(hortum - 7 + (cx === cx2 ? 14 : 0)));
  }
  ctx.moveTo(X(cx1 - 7), Y(hortum + 7)); ctx.lineTo(X(cx2 + 7), Y(hortum + 7));
  ctx.moveTo(X(cx1 + 7), Y(hortum - 7)); ctx.lineTo(X(cx2 - 7), Y(hortum - 7));
  ctx.stroke();

  // Basınç okları: her pistonun altında yukarı, aynı uzunlukta (basınç aynı).
  for (const [cx, ww, yuz] of [[cx1, w1, yuz1], [cx2, w2, yuz2]]) {
    const adet = Math.max(Math.floor(ww / 24), 1), aralik = ww / adet;
    for (let k = 0; k < adet; k++) {
      const x = cx - ww / 2 + aralik * (k + 0.5);
      const uc = yuz + 6, kuyruk = Math.min(uc + basincUzunluk, dip - 4);
      ok(X(x), Y(kuyruk), X(x), Y(uc), basincRenk, 2.5 * u);
    }
  }

  // Pistonlar: gövde, çubuk.
  const levha1 = yuz1 - 70, levha2 = yuz2 - 58;
  ctx.fillStyle = metal;
  ctx.fillRect(...dik(cx1 - w1 / 2 + 1, yuz1 - 10, cx1 + w1 / 2 - 1, yuz1));
  ctx.fillRect(...dik(cx2 - w2 / 2 + 1, yuz2 - 10, cx2 + w2 / 2 - 1, yuz2));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi + 2; ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(X(cx1), Y(yuz1 - 10)); ctx.lineTo(X(cx1), Y(levha1));
  ctx.moveTo(X(cx2), Y(yuz2 - 10)); ctx.lineTo(X(cx2), Y(levha2));
  ctx.stroke();
  ctx.lineWidth = cizgi * 0.7;
  ctx.strokeRect(...dik(cx1 - w1 / 2 + 1, yuz1 - 10, cx1 + w1 / 2 - 1, yuz1));
  ctx.strokeRect(...dik(cx2 - w2 / 2 + 1, yuz2 - 10, cx2 + w2 / 2 - 1, yuz2));

  // Küçük pistonun tutacağı ve elle uygulanan kuvvet oku (uzunluk ∝ F₁).
  ctx.fillStyle = metal; ctx.fillRect(...dik(cx1 - 26, levha1 - 8, cx1 + 26, levha1));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7;
  ctx.strokeRect(...dik(cx1 - 26, levha1 - 8, cx1 + 26, levha1));
  const okBoyu = 8 + s.f1 * 0.7;
  ok(X(cx1), Y(levha1 - 8 - okBoyu), X(cx1), Y(levha1 - 9), kuvvetRenk, 4 * u);
  zenginYazi(ctx, `*F*₁ = ${sayi(s.f1, 0)}${NS}N`, X(cx1), Y(levha1 - 8 - okBoyu - 14), { boyut: 20, kalin: true, renk: kuvvetRenk, hiza: "center", taban: "middle" });

  // Büyük pistonun levhası ve yük: yüksekliği ağırlıkla orantılı.
  const tepsiYari = Math.max(w2 / 2 + 4, 60);
  ctx.fillStyle = metal; ctx.fillRect(...dik(cx2 - tepsiYari, levha2 - 8, cx2 + tepsiYari, levha2));
  ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7;
  ctx.strokeRect(...dik(cx2 - tepsiYari, levha2 - 8, cx2 + tepsiYari, levha2));
  const yukYuksekligi = 24 + s.w / 400 * 46;
  const [yx, yy, yw, yh] = dik(cx2 - 52, levha2 - 8 - yukYuksekligi, cx2 + 52, levha2 - 8);
  const r = 4 * u;
  const yol = () => {
    ctx.beginPath(); ctx.moveTo(yx + r, yy); ctx.arcTo(yx + yw, yy, yx + yw, yy + yh, r);
    ctx.arcTo(yx + yw, yy + yh, yx, yy + yh, r); ctx.arcTo(yx, yy + yh, yx, yy, r);
    ctx.arcTo(yx, yy, yx + yw, yy, r); ctx.closePath();
  };
  yol(); ctx.fillStyle = alfa(ikincil, 0.35); ctx.fill();
  yol(); ctx.strokeStyle = mürekkep; ctx.lineWidth = cizgi * 0.7; ctx.stroke();
  zenginYazi(ctx, `*W* = ${sayi(s.w, 0)}${NS}N`, yx + yw / 2, yy + yh / 2, { boyut: 20, kalin: true, renk: mürekkep, hiza: "center", taban: "middle" });
  if (g.durum) {
    zenginYazi(ctx, g.durum, X(cx2), Y(levha2 - 8 - yukYuksekligi - 16), { boyut: 20, kalin: true, renk: s.kalkar ? okumaRenk : kuvvetRenk, hiza: "center", taban: "middle" });
  }

  // Göstergeler (üst orta): F₂ ve iki pistonun yolu.
  zenginYazi(ctx, `*F*₂ = ${g.kuvvet}`, X(140), Y(24), { boyut: 20, kalin: true, renk: okumaRenk, taban: "middle" });
  zenginYazi(ctx, `*s*₁ = ${g.kucuk}`, X(140), Y(52), { boyut: 20, kalin: true, renk: okumaRenk, taban: "middle" });
  zenginYazi(ctx, `*s*₂ = ${g.buyuk}`, X(140), Y(80), { boyut: 20, kalin: true, renk: okumaRenk, taban: "middle" });
  ctx.restore();
}

/** "#RRGGBB" → rgba. */
function alfa(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
