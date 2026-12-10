// Su dalgalarında kırınım: rippleDiffraction deneyi (12.3.1.1; fen lisesinde de 12.3.1.1).
// Birebir taşıma: FizikKit/Simulations/RippleDiffraction/RippleDiffractionExperiment.swift (model, tanım, sınıf soruları, state(at:), derive)
// ve FizikDers/Simulations/RippleDiffraction/RippleDiffractionScene.swift (dalga leğeni üstten, açı ölçer, w ölçüsü, alt şeritte λ ölçeği, gösterge, frekans).
// Fizik: sin θ = λ/w (λ ≥ w ise θ = 90°); sürat 0,20 m/s sabit, f = v/λ. Ekranda formül yok (program sınırı). Birimler cm.
// Canlandırma 4,5 s: 0–2 s dalgalar yayılır, 2–3,5 s açı ölçerin göstergesi 0°'den θ'ya döner, 3,5–4,5 s son durum.
import { RENK, yaziGenisligi, zenginYazi, alfaRenk, sayiTR, yuvarlakDikdortgen } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";

const NS = "\u202F";          // dar bölünmez boşluk (değer ile birim arası)
const HIZ = 0.20;             // dalgaların sürati (m/s)
const CM = 0.01;              // 1 cm (m)
const URETEC_UZAKLIK = 0.10;  // dalga üretecinin engellere uzaklığı (m)
const EN_BUYUK_ACI = 90;      // derece
const YAYILMA = 2.0, TARAMA = 1.5, BEKLEME = 1.0;
const SURE = YAYILMA + TARAMA + BEKLEME;   // 4,5 s

export const tanim = {
  id: "rippleDiffraction",
  baslik: "Su dalgalarında kırınım",
  konular: ["g12-dalga-mekanigi-dalgalarda-kirinim-girisim", "g12-fen-dalga-mekanigi-dalgalarda-kirinim-girisim"],
  parametreler: [
    { id: "gapWidth", ad: "Aralığın genişliği", simge: "*w*", birim: "cm", aralik: [1, 10], adim: 0.5, varsayilan: 4 },
    // Sürat sabit: dalga boyunu değiştirmek üretecin frekansını değiştirmektir.
    { id: "wavelength", ad: "Dalga boyu", simge: "*λ*", birim: "cm", aralik: [1, 4], adim: 0.5, varsayilan: 2 },
  ],
  // Açı ölçerden okunan açı (%3 okuma hatası); λ/w ayarlardan hesaplanır (türetilmiş, hata 0).
  olculen: [
    { id: "spreadAngle", ad: "Yayılma açısı", simge: "*θ*", birim: "°", ondalik: 0, bagilHata: 0.03 },
    { id: "wavelengthRatio", ad: "Dalga boyunun aralığın genişliğine oranı", simge: "*λ*/*w*", birim: "", ondalik: 2, bagilHata: 0 },
  ],
  // Dönüşümle doğrusallaşmaz (ilişki programda yok): grafikler yalnızca yönü ve 90°'deki doymayı gösterir.
  grafikler: [
    { x: "gapWidth", y: "spreadAngle" },
    { x: "wavelength", y: "spreadAngle" },
    { x: "wavelengthRatio", y: "spreadAngle" },
  ],
  sorular: [
    {
      tahmin: `Engeller arasındaki aralığı daraltırsak dalgalar aralıktan geçtikten sonra daha çok mu yayılır, daha az mı?`,
      dene: `Dalga boyunu *λ* = 2${NS}cm'de tutun. *w*'yi 10${NS}cm'den 1${NS}cm'ye kadar adım adım küçülterek ölçüm alın; açı ölçerden okunan yayılma açısını izleyin ve *θ*–*w* grafiğini çizin.`,
      acikla: `Aralık daraldıkça yayılma açısı büyür: kırınım belirginleşir. Aralık dalga boyuna yaklaştıkça açı hızla artar; aralık dalga boyu kadar (2${NS}cm) ya da daha dar olunca açı 90° olur: dalgalar aralıktan sonra yarım çember gibi yayılır ve engellerin arkasına kadar ulaşır. Noktalar bir doğru üzerinde değildir; en uygun doğru yalnızca azalma eğilimini gösterir.`,
    },
    {
      tahmin: `Aralığı değiştirmeden dalga boyunu büyütürsek dalgaların aralıktan sonra yayılması nasıl değişir?`,
      dene: `*w* = 5${NS}cm'de tutun; *λ*'yı 1${NS}cm'den 4${NS}cm'ye adım adım büyüterek ölçüm alın ve *θ*–*λ* grafiğini çizin. Düzenekteki *f* değerine de bakın.`,
      acikla: `Dalga boyu büyüdükçe yayılma açısı büyür: kırınım belirginleşir. Suyun derinliği değişmediği için dalgaların sürati aynıdır; dalga boyunu büyütmek, üretecin frekansını küçültmek demektir. Aynı aralıktan geçen uzun dalga boylu dalgalar daha çok yayılır.`,
    },
    {
      tahmin: `Dalgalar aralıktan geçince dalga boyları değişir mi?`,
      dene: `Bir ölçüm alın. Aralıktan önceki ve sonraki ardışık iki dalga tepesi arasındaki uzaklığı düzenekteki *λ* ölçeğiyle karşılaştırın. Aralığı daraltıp yeniden bakın.`,
      acikla: `Değişmez: aralıktan önce de sonra da ardışık iki dalga tepesi arası aynıdır. Kırınımda dalgaların yalnızca yayılma doğrultusu değişir. Suyun derinliği aynı kaldığı için dalgaların sürati ve frekansı, dolayısıyla dalga boyu da aynı kalır.`,
    },
    {
      tahmin: `Aralığın genişliğini ve dalga boyunu birlikte iki katına çıkarırsak yayılma açısı değişir mi?`,
      dene: `Önce *w* = 2${NS}cm, *λ* = 1${NS}cm; sonra *w* = 4${NS}cm, *λ* = 2${NS}cm; sonra *w* = 8${NS}cm, *λ* = 4${NS}cm ile ölçüm alın. Başka ayarlarla da ölçüm alıp *θ*–*λ*/*w* grafiğini çizin.`,
      acikla: `Üç ölçümde de açı aynıdır (yaklaşık 30°). Kırınımın belirginliği dalga boyunun aralığın genişliğine oranına bağlıdır: oran büyüdükçe açı büyür. Oran 1'e ulaşınca, yani aralık dalga boyu kadar ya da daha dar olunca açı 90° olur ve dalgalar yarım çember gibi yayılır. Bütün ölçümler *θ*–*λ*/*w* grafiğinde aynı eğrinin üzerine düşer.`,
    },
    {
      tahmin: `Aralık dalga boyundan çok genişse dalgalar aralıktan nasıl geçer? Engellerin arkasındaki su dalgalanır mı?`,
      dene: `*λ* = 1${NS}cm ve *w* = 10${NS}cm ile ölçüm alın; aralıktan sonraki dalga tepelerinin biçimine ve engellerin arkasındaki suya bakın. Sonra *w*'yi 1${NS}cm'ye indirip karşılaştırın.`,
      acikla: `Aralık dalga boyundan çok genişken dalgalar aralıktan neredeyse düz geçer: dalga tepeleri yalnızca uçlarında biraz bükülür, yayılma açısı küçüktür (yaklaşık 6°) ve engellerin arkası büyük ölçüde durgun kalır. Aralık dalga boyu kadar daralınca dalga tepeleri yarım çember biçimini alır ve dalgalar engellerin arkasına da ulaşır.`,
    },
  ],
  formuller: [],
};

// ---- Model (RippleDiffractionExperiment.Setup) ----
const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);

/** Setup(settings): ayar (cm) aralığa sıkıştırılır, eksik/sonlu olmayan varsayılanı alır; hesap SI'dadır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const w = a.gapWidth * CM, lambda = a.wavelength * CM;
  const oran = lambda / w, yarimCember = oran >= 1;
  const aci = Number.isNaN(oran) ? 0 : (yarimCember ? Math.PI / 2 : Math.asin(Math.max(oran, 0)));
  const s = { w, lambda, frekans: HIZ / lambda, oran, yarimCember, aci, aciDerece: yarimCember ? EN_BUYUK_ACI : aci * 180 / Math.PI };
  // |sin β / β| (β = π·w·sin φ / λ): tek aralığın uzak alan bağıl genliği; yayılmanın ötesinde 0.
  s.genlik = (a2) => {
    if (!Number.isFinite(a2) || !(s.w > 0) || !(s.lambda > 0)) return 0;
    const phi = Math.abs(a2);
    if (phi > s.aci) return 0;
    const beta = Math.PI * s.w * Math.sin(phi) / s.lambda;
    if (beta <= 1e-12) return 1;
    return Math.min(Math.abs(Math.sin(beta) / beta), 1);
  };
  return s;
}

export function olc(ayar) {
  const s = kurulum(ayar);
  return { spreadAngle: s.aciDerece, wavelengthRatio: s.oran };
}

/** Açı 0–90° aralığına sıkıştırılır (90° çizgisi engelin yüzü); λ/w tablodaki ayarlardan yeniden hesaplanır. */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  if (Number.isFinite(degerler.spreadAngle)) r.spreadAngle = sinirla(degerler.spreadAngle, 0, EN_BUYUK_ACI);
  r.wavelengthRatio = kurulum(ayar).oran;
  return r;
}

/** Canlandırma süresi (s): ayarlardan bağımsız, 4,5 s. */
export function sure(_ayar) { return SURE; }

/** Tepeler: üreteç t = 0'da başlar; k. tepe cephenin (k + ¼)·λ gerisindedir. gelen: engellere uzaklık; gecen: aralığa uzaklık. */
export function tepeler(onCephe, lambda) {
  const gelen = [], gecen = [];
  if (!(Number.isFinite(onCephe) && onCephe > 0) || !(Number.isFinite(lambda) && lambda > 0)) return { gelen, gecen };
  for (let k = 0; k < 10000; k++) {
    const yol = onCephe - (k + 0.25) * lambda;
    if (!(yol > 0)) break;
    if (yol > URETEC_UZAKLIK) gecen.push(yol - URETEC_UZAKLIK);
    else if (yol < URETEC_UZAKLIK) gelen.push(URETEC_UZAKLIK - yol);
  }
  return { gelen: gelen.sort((a, b) => a - b), gecen: gecen.sort((a, b) => a - b) };
}

/** `zaman` saniyedeki durum (Swift state(_:at:)). */
export function durum(ayar, zaman) {
  const s = kurulum(ayar);
  const t = Number.isNaN(zaman) || zaman == null ? 0 : sinirla(zaman, 0, SURE);
  const cephe = HIZ * t, r = tepeler(cephe, s.lambda);
  let gosterge = null;
  if (t >= YAYILMA) {
    const ilerleme = Math.min((t - YAYILMA) / TARAMA, 1);
    gosterge = s.aciDerece * ilerleme * ilerleme * (3 - 2 * ilerleme);
  }
  return { zaman: t, cephe, gelen: r.gelen, gecen: r.gecen, gosterge, olculdu: t >= YAYILMA + TARAMA };
}

// ---- Sahne (RippleDiffractionScene) ----
const KOK_SOL = -0.115, KOK_SAG = 0.17, KOK_YARI_YUK = 0.13, SERIT = 54, ACI_OLCER_YARICAP = 0.07, ENGEL_GEN = 8, SEVIYE = 6;
const frekansYazi = (v) => sayiTR(Math.round(v * 10) / 10, 1) + NS + "Hz";
const genislik = (ctx, metin, boyut, kalin) => yaziGenisligi(ctx, metin.replace(/\*/g, ""), boyut, kalin);
const yaz = (ctx, metin, x, y, renk, { boyut = 24, kalin = false, hiza = "left" } = {}) => zenginYazi(ctx, metin, x, y, { boyut, kalin, renk, hiza, taban: "middle" });
const yuvarlak = (ctx, x, y, w, h, r) => yuvarlakDikdortgen(ctx, x, y, w, h, r);

const derece = (v) => sayiTR(v, 0) + "°";

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const s = kurulum(ayar);
  const d = durum(ayar, zaman ?? 0);
  const mürekkep = RENK.yazi, ikincil = RENK.ikincil, su = RENK.dalgalar, vurgu = RENK.vurgu, aciRenk = RENK.uyari;
  const yuzey = RENK.yuzey, kenar = RENK.cizgi;
  const cizgiGen = 3;
  const olculdu = d.olculdu;
  // Gösterge kenara varınca tablodaki (hatalı) okumada durur; okuma yoksa hatasız açıdadır.
  const okunan = olculdu && okuma && Number.isFinite(okuma.spreadAngle) ? sinirla(okuma.spreadAngle, 0, EN_BUYUK_ACI) : null;
  const gosterilen = d.gosterge === null ? null : (okunan ?? d.gosterge);
  const sonuc = olculdu && okuma != null;

  const suDikdortgen = { x: 2, y: 2, g: Math.max(w - 4, 10), y2: Math.max(h - SERIT - 4, 10) };
  const sMaxX = suDikdortgen.x + suDikdortgen.g, sMaxY = suDikdortgen.y + suDikdortgen.y2;
  const olcek = Math.max(Math.min(suDikdortgen.g / (KOK_SAG - KOK_SOL), suDikdortgen.y2 / (2 * KOK_YARI_YUK)), 1);
  const orijin = { x: suDikdortgen.x - KOK_SOL * olcek, y: suDikdortgen.y + suDikdortgen.y2 / 2 };
  const P = (x, y) => [orijin.x + x * olcek, orijin.y - y * olcek];
  const yariAralik = s.w / 2, engelYari = ENGEL_GEN / 2;
  const sagErisim = Math.max(sMaxX - orijin.x, 0) / olcek;
  const dikeyErisim = suDikdortgen.y2 / 2 / olcek + yariAralik;
  const erisim = Math.hypot(sagErisim, dikeyErisim);
  const tepeGen = Math.min(cizgiGen, Math.max(1.5, s.lambda * olcek * 0.25));
  const uretecX = P(-URETEC_UZAKLIK, 0)[0];
  const suYolu = () => { ctx.beginPath(); ctx.rect(suDikdortgen.x, suDikdortgen.y, suDikdortgen.g, suDikdortgen.y2); };

  ctx.save();
  ctx.lineJoin = "miter"; ctx.lineCap = "butt";
  suYolu(); ctx.fillStyle = alfaRenk(su, 0.12); ctx.fill();

  ctx.save(); suYolu(); ctx.clip();
  // Aralığa varmamış dalga tepeleri: engellerin solunda düz çizgiler; aralıktan geçenlerin düz parçası.
  ctx.beginPath();
  for (const uz of d.gelen) {
    const x = P(-uz, 0)[0];
    if (!(x < orijin.x - engelYari)) continue;
    ctx.moveTo(x, suDikdortgen.y); ctx.lineTo(x, sMaxY);
  }
  // Aralıktan geçen dalga tepeleri: ortada aralık genişliğinde düz parça, iki ucunda kenar merkezli yaylar.
  // Yaylar genliğe göre basamaklı saydamlıkla çizilir; aynı basamaktaki ardışık parçalar tek çizgidir.
  const parca = Math.min(Math.max(Math.trunc(s.aci * erisim * olcek / 8), 6), 120);
  const kosular = [];
  for (let k = 0; k < parca; k++) {
    const orta = s.aci * (k + 0.5) / parca;
    const seviye = Math.round(s.genlik(orta) * SEVIYE);
    const son = kosular[kosular.length - 1];
    if (son && son.seviye === seviye) son.bit = k + 1; else kosular.push({ seviye, bas: k, bit: k + 1 });
  }
  const kos = [], sin = [];
  for (let i = 0; i <= parca; i++) { kos.push(Math.cos(s.aci * i / parca)); sin.push(Math.sin(s.aci * i / parca)); }
  const yaylar = Array.from({ length: SEVIYE + 1 }, () => []);   // seviye → [[x,y] kesimleri]
  for (const sg of d.gecen) {
    if (sg > erisim) continue;
    ctx.moveTo(...P(sg, -yariAralik)); ctx.lineTo(...P(sg, yariAralik));
    for (const k of kosular) {
      if (k.seviye <= 0) continue;
      for (const yan of [1, -1]) {
        const nk = [];
        for (let i = k.bas; i <= k.bit; i++) nk.push(P(sg * kos[i], yan * (yariAralik + sg * sin[i])));
        yaylar[k.seviye].push(nk);
      }
    }
  }
  ctx.strokeStyle = vurgu; ctx.lineWidth = tepeGen; ctx.stroke();
  for (let sv = 1; sv <= SEVIYE; sv++) {
    if (!yaylar[sv].length) continue;
    ctx.beginPath();
    for (const nk of yaylar[sv]) { ctx.moveTo(...nk[0]); for (let i = 1; i < nk.length; i++) ctx.lineTo(...nk[i]); }
    ctx.strokeStyle = alfaRenk(vurgu, sv / SEVIYE); ctx.lineWidth = tepeGen; ctx.stroke();
  }
  // Dalgaların ilerleme yönü: üretecin yanında ok.
  ok(ctx, uretecX + 14, suDikdortgen.y + 22, uretecX + 58, suDikdortgen.y + 22, vurgu);
  ctx.restore();

  // Engeller: aralığın üstünde ve altında, leğenin kenarlarına kadar.
  const aralikUst = P(0, yariAralik)[1], aralikAlt = P(0, -yariAralik)[1];
  for (const [ry, rh] of [[suDikdortgen.y, Math.max(aralikUst - suDikdortgen.y, 0)], [aralikAlt, Math.max(sMaxY - aralikAlt, 0)]]) {
    yuvarlak(ctx, orijin.x - engelYari, ry, ENGEL_GEN, rh, 2);
    ctx.fillStyle = yuzey; ctx.fill(); ctx.fillStyle = alfaRenk(ikincil, 0.5); ctx.fill();
    ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.stroke();
  }

  // Dalga üreteci: sol kenarda kalın çubuk.
  ctx.beginPath(); ctx.moveTo(uretecX, suDikdortgen.y + 8); ctx.lineTo(uretecX, sMaxY - 8);
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";

  // Açı ölçer: merkezi aralığın üst kenarı. 0° düz ilerleme doğrultusu (kesik), 90° engelin yüzü.
  const merkez = P(0, yariAralik);
  const yaricap = Math.max(Math.min(ACI_OLCER_YARICAP * olcek, merkez[1] - suDikdortgen.y - 6), 24);
  const Q = (der, r) => { const a = der * Math.PI / 180; return [merkez[0] + r * Math.cos(a), merkez[1] - r * Math.sin(a)]; };
  ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(sMaxX, merkez[1]);
  ctx.strokeStyle = alfaRenk(mürekkep, 0.6); ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(...Q(0, yaricap));
  for (let k = 1; k <= 45; k++) ctx.lineTo(...Q(k * 2, yaricap));
  for (let der = 0; der <= 90; der += 10) {
    const uz = der % 30 === 0 ? 14 : 8;
    ctx.moveTo(...Q(der, yaricap - uz)); ctx.lineTo(...Q(der, yaricap));
  }
  ctx.strokeStyle = alfaRenk(mürekkep, 0.85); ctx.lineWidth = 2; ctx.stroke();

  if (gosterilen !== null) {
    ctx.beginPath(); ctx.moveTo(...merkez);
    for (let k = 0; k <= 30; k++) ctx.lineTo(...Q(gosterilen * k / 30, yaricap));
    ctx.closePath(); ctx.fillStyle = alfaRenk(aciRenk, 0.2); ctx.fill();
    // Gösterge kenara varınca yayılmanın kenarı leğen boyunca kesik çizgiyle uzar.
    if (olculdu) {
      ctx.save(); suYolu(); ctx.clip();
      ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(...Q(gosterilen, erisim * olcek));
      ctx.strokeStyle = alfaRenk(aciRenk, 0.7); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.setLineDash([10, 7]); ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath(); ctx.moveTo(...merkez); ctx.lineTo(...Q(gosterilen, yaricap + 12));
    ctx.strokeStyle = aciRenk; ctx.lineWidth = cizgiGen; ctx.lineCap = "round"; ctx.setLineDash([]); ctx.stroke(); ctx.lineCap = "butt";
  }
  ctx.fillStyle = mürekkep; ctx.beginPath(); ctx.arc(merkez[0], merkez[1], 5, 0, Math.PI * 2); ctx.fill();

  // Aralığın genişliği w: engellerin solunda ölçü çizgisi.
  const olcuX = orijin.x - engelYari - 14;
  ctx.beginPath(); ctx.moveTo(olcuX, aralikUst); ctx.lineTo(olcuX, aralikAlt);
  for (const y of [aralikUst, aralikAlt]) { ctx.moveTo(olcuX - 6, y); ctx.lineTo(orijin.x - engelYari, y); }
  ctx.strokeStyle = mürekkep; ctx.lineWidth = 2; ctx.stroke();
  const wg = genislik(ctx, "*w*", 24, false), wMerkezX = olcuX - 12 - wg / 2;
  yuvarlak(ctx, wMerkezX - wg / 2 - 4, orijin.y - 14, wg + 8, 28, 6);
  ctx.fillStyle = alfaRenk(yuzey, 0.85); ctx.fill();
  yaz(ctx, "*w*", wMerkezX, orijin.y, mürekkep, { hiza: "center" });

  // Leğenin çerçevesi.
  suYolu(); ctx.strokeStyle = alfaRenk(mürekkep, 0.8); ctx.lineWidth = 2.5; ctx.stroke();

  // Alt şerit. Dalga boyu ölçeği (solda).
  const satirY = sMaxY + (h - sMaxY) / 2;
  const lamBas = suDikdortgen.x + 36, lamSon = lamBas + s.lambda * olcek;
  yaz(ctx, "*λ*", suDikdortgen.x + 10, satirY, vurgu, { hiza: "left" });
  ctx.beginPath(); ctx.moveTo(lamBas, satirY); ctx.lineTo(lamSon, satirY);
  for (const x of [lamBas, lamSon]) { ctx.moveTo(x, satirY - 6); ctx.lineTo(x, satirY + 6); }
  ctx.strokeStyle = vurgu; ctx.lineWidth = 3; ctx.stroke();

  // Açı ölçerin göstergesi ve frekans. Dar alanda önce gösterge adı kısalır, sonra frekans yazılmaz.
  const bosluk = 12, okumaX = lamSon + 24;
  const deg = d.gosterge === null ? "—" : (!olculdu ? derece(d.gosterge) : (okunan === null ? "…" : derece(okunan)));
  const uzun = "Yayılma açısı *θ* = " + deg, kisa = "*θ* = " + deg, frekansEtiket = "*f* = " + frekansYazi(s.frekans);
  const uzunG = genislik(ctx, uzun, 24, true), kisaG = genislik(ctx, kisa, 24, true), frekG = genislik(ctx, frekansEtiket, 24, false);
  const frekBas = sMaxX - 8 - frekG;
  const uzunSon = okumaX + uzunG + 2 * bosluk, kisaSon = okumaX + kisaG + 2 * bosluk;
  const uzunKullan = uzunSon + 16 <= frekBas || (kisaSon + 16 > frekBas && uzunSon <= sMaxX);
  const metin = uzunKullan ? uzun : kisa, mg = uzunKullan ? uzunG : kisaG;
  const kutu = { x: okumaX, y: satirY - 29 / 2 - 6, g: mg + 2 * bosluk, y2: 29 + 12 };
  yuvarlak(ctx, kutu.x, kutu.y, kutu.g, kutu.y2, 10);
  ctx.fillStyle = yuzey; ctx.fill();
  ctx.strokeStyle = sonuc ? vurgu : kenar; ctx.lineWidth = sonuc ? 3 : 1.5; ctx.stroke();
  yaz(ctx, metin, kutu.x + bosluk, satirY, mürekkep, { kalin: true });
  if (kutu.x + kutu.g + 16 <= frekBas) yaz(ctx, frekansEtiket, sMaxX - 8, satirY, ikincil, { hiza: "right" });
  ctx.restore();
}

/** Swift ArrowPaths (başlık 4,5×, yarı genişlik 2,6×; halesiz); uzunluk ne olursa çizilir. */
function ok(ctx, x0, y0, x1, y1, renk, kalinlik = 4) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001), ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari);
  ctx.closePath(); ctx.fillStyle = renk; ctx.fill();
}
