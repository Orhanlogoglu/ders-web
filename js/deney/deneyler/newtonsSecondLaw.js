// Net kuvvet, kütle ve ivme: newtonsSecondLaw deneyi (FİZ.11.1.4).
// Birebir taşıma: FizikKit/Simulations/NewtonsSecondLaw/NewtonsSecondLawExperiment.swift (model, tanım, sınıf soruları, state(at:))
// ve FizikDers/Simulations/NewtonsSecondLaw/NewtonsSecondLawScene.swift (ray, araba ve ağırlıklar, dinamometre, uzaklık cetveli, iz noktaları, oklar, göstergeler).
// Sürtünmesiz yatay rayda 1 kg'lık dinamik arabası; önündeki dinamometre hep aynı kuvveti (net kuvvet) gösterecek biçimde çekilir.
// Ölçüm süresi T = 2 s (canlandırma gerçek zamanlı). a = F/m, v = v₀ + a·t, x = v₀·t + ½·a·t². Hız göstergesi 2 s sonundaki hızı
// tabloya yazar (%2 hata); ivme öğrencinin hesabıdır: a = (v − v₀)/T (turet). Yalnızca açık tema.
import { RENK, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { R, labZemin, ray, araba, yaz, olc as olcMetin, haleliOk, cetvel, daire } from "../../sahneler/_kuvvet.js";

const NS = " ";   // dar bölünmez boşluk (değer ile birim arası)
const OLCUM_SURESI = 2;      // measurementTime (s)
const IZ_ARALIGI = 0.2;      // flashInterval (s)
const RAY_BOYU = 3;          // railLength (m)
const ARABA_KUTLESI = 1, EK_AGIRLIK = 0.5;
const KUVVET_ARALIK = [0, 1], KUTLE_ARALIK = [1, 4], ILK_HIZ_ARALIK = [0, 0.4];
const EN_BUYUK_IVME = KUVVET_ARALIK[1] / KUTLE_ARALIK[0];                              // 1
const EN_BUYUK_HIZ = ILK_HIZ_ARALIK[1] + EN_BUYUK_IVME * OLCUM_SURESI;                 // 2,4
const EN_UZUN_YOL = ILK_HIZ_ARALIK[1] * OLCUM_SURESI + 0.5 * EN_BUYUK_IVME * OLCUM_SURESI ** 2;   // 2,8

export const tanim = {
  id: "newtonsSecondLaw",
  baslik: "Net kuvvet, kütle ve ivme",
  konular: ["g11-kuvvet-ve-hareket-newton-in-hareket-yasalari"],
  parametreler: [
    // Dinamometrenin gösterdiği kuvvet: sürtünme yok, ağırlık ile tepki kuvveti dengede; bu kuvvet arabaya etki eden net kuvvettir.
    { id: "netForce", ad: "Net kuvvet", simge: "*F*ₙₑₜ", birim: "N", aralik: KUVVET_ARALIK, adim: 0.1, varsayilan: 0.5 },
    { id: "mass", ad: "Kütle", simge: "*m*", birim: "kg", aralik: KUTLE_ARALIK, adim: 0.5, varsayilan: 1 },
    { id: "initialVelocity", ad: "İlk hız", simge: "*v*₀", birim: "m/s", aralik: ILK_HIZ_ARALIK, adim: 0.1, varsayilan: 0 },
  ],
  // Ölçüm hatası yalnızca hız göstergesinde (%2). İvme son hızdan türetilir (hata 0).
  olculen: [
    { id: "finalSpeed", ad: "Son hız", simge: "*v*", birim: "m/s", ondalik: 3, bagilHata: 0.02 },
    { id: "acceleration", ad: "İvme", simge: "*a*", birim: "m/s²", ondalik: 3, bagilHata: 0 },
  ],
  grafikler: [
    // Kütle sabit: a = F/m, başlangıçtan geçen doğru; eğim 1/m.
    { x: "netForce", y: "acceleration", orijin: true },
    // Net kuvvet sabit: a = F·(1/m), başlangıçtan geçen doğru; eğim F.
    { x: "mass", y: "acceleration", xDonusum: "ters", orijin: true },
    // Net kuvvet ve kütle sabit: yatay doğru, ivme ilk hızdan bağımsız.
    { x: "initialVelocity", y: "acceleration" },
  ],
  sorular: [
    {
      tahmin: "Net kuvvet aynı kalırken arabanın kütlesini 2 katına çıkarırsak ivmesi nasıl değişir?",
      dene: `*F*ₙₑₜ = 0,6${NS}N ve *v*₀ = 0 olsun. Önce *m* = 1${NS}kg, sonra *m* = 2${NS}kg ile ölçüm alın; ardından kütleyi 4${NS}kg'a kadar 0,5${NS}kg adımlarla artırıp *a*–1/*m* grafiğini çizin.`,
      acikla: `İvme yarıya iner: 1${NS}kg'lık araba 0,6${NS}m/s², 2${NS}kg'lık araba 0,3${NS}m/s² ivmeyle hızlanır. Net kuvvet sabitken ivme kütleyle ters orantılıdır: *a*–1/*m* grafiği başlangıç noktasından geçen bir doğrudur ve eğimi net kuvvete eşittir.`,
    },
    {
      tahmin: "Kütle aynı kalırken arabaya etki eden net kuvveti 2 katına çıkarırsak ivmesi nasıl değişir?",
      dene: `*m* = 2${NS}kg ve *v*₀ = 0 olsun. Net kuvveti 0'dan 1${NS}N'a kadar 0,2${NS}N adımlarla değiştirerek ölçüm alın ve *a*–*F*ₙₑₜ grafiğini çizin.`,
      acikla: `Grafik başlangıç noktasından geçen bir doğrudur: kütle sabitken ivme net kuvvetle doğru orantılıdır; net kuvvet 2 katına çıkınca ivme de 2 katına çıkar. 2${NS}kg'lık arabaya 1${NS}N'luk net kuvvet 0,5${NS}m/s² ivme verir. Kütle ve net kuvvetle bulunan iki ilişki birlikte *F*ₙₑₜ = *m*·*a* bağıntısını verir.`,
    },
    {
      tahmin: "Net kuvvet sıfırken araba ne yapar? Önce durgun, sonra ilk hızı olan arabayı düşünün.",
      dene: `*F*ₙₑₜ = 0 olsun. Önce *v*₀ = 0, sonra *v*₀ = 0,3${NS}m/s ile ölçüm alın. Düzenekteki noktaların aralıklarına ve hız göstergesine bakın.`,
      acikla: `Durgun araba durgun kalır. İlk hızı olan araba aynı hızla, 0,3${NS}m/s ile gitmeyi sürdürür: noktalar eşit aralıklıdır, ivme sıfırdır. Net kuvvet sıfırken cisim hareket durumunu korur (eylemsizlik); hareketi sürdürmek için kuvvet gerekmez, kuvvet hızı değiştirmek için gerekir.`,
    },
    {
      tahmin: "Arabaya sabit bir net kuvvet etki ederken arabanın hızı sabit mi kalır, yoksa artar mı?",
      dene: `*F*ₙₑₜ = 0,5${NS}N, *m* = 1${NS}kg ve *v*₀ = 0 ile ölçüm alın. Ölçüm sürerken hız göstergesini izleyin; düzenekteki ardışık noktaların aralıklarını karşılaştırın.`,
      acikla: `Hız sürekli artar: her saniyede 0,5${NS}m/s artar ve 2${NS}s sonunda 1${NS}m/s olur. Ardışık noktaların arası gittikçe açılır; araba eşit sürelerde gittikçe daha çok yol alır. Sabit net kuvvet sabit hız değil, sabit ivme oluşturur.`,
    },
    {
      tahmin: "Net kuvvet ve kütle aynıyken ilk hızı olan araba, durgun hâlden harekete başlayan arabadan daha büyük ivmeyle mi hızlanır?",
      dene: `*F*ₙₑₜ = 0,4${NS}N ve *m* = 2${NS}kg olsun. *v*₀ = 0; 0,2${NS}m/s ve 0,4${NS}m/s ile ölçüm alın ve *a*–*v*₀ grafiğini çizin.`,
      acikla: `İvme değişmez, hep 0,2${NS}m/s²'dir: *a*–*v*₀ grafiği yatay bir doğrudur. İlk hız son hızı büyütür ama 2${NS}s'deki hız değişimi her ölçümde 0,4${NS}m/s'dir. İvmeyi arabanın o anki hızı değil, net kuvvet ve kütle belirler.`,
    },
  ],
};

// ---- Model (NewtonsSecondLawExperiment.Setup / State) ----

const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);
const kisitZaman = (t) => (Number.isFinite(t) ? sinirla(t, 0, OLCUM_SURESI) : 0);

/** Ayarlardan düzenek (Setup): aralığa sıkıştırılır, eksik ya da sonlu olmayan değer varsayılanı alır. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const F = a.netForce, m = a.mass, v0 = a.initialVelocity;
  const ivme = m > 0 ? F / m : 0;
  const s = { F, m, v0, ivme };
  s.konum = (t) => { const x = kisitZaman(t); return v0 * x + 0.5 * ivme * x * x; };
  s.hiz = (t) => v0 + ivme * kisitZaman(t);
  s.sonHiz = s.hiz(OLCUM_SURESI);
  s.yol = s.konum(OLCUM_SURESI);
  // Arabanın üstündeki 0,5 kg'lık ağırlıkların sayısı (0…6).
  const adet = (m - ARABA_KUTLESI) / EK_AGIRLIK;
  s.agirlikSayisi = Number.isFinite(adet) ? sinirla(Math.round(adet), 0, 6) : 0;
  // İz noktaları: 0; 0,2; … 2 s (11 nokta).
  const say = Math.floor(OLCUM_SURESI / IZ_ARALIGI + 1e-9);
  s.izZamanlari = Array.from({ length: say + 1 }, (_, i) => i * IZ_ARALIGI);
  s.izler = (zaman) => (Number.isFinite(zaman) && zaman >= 0 ? s.izZamanlari.filter((t) => t <= zaman + 1e-9).map((t) => ({ zaman: t, konum: s.konum(t) })) : []);
  return s;
}

export function olc(ayar) {
  const s = kurulum(ayar);
  return { finalSpeed: s.sonHiz, acceleration: s.ivme };
}

/** Türetilmiş büyüklük, öğrencinin hesabıyla: a = (v − v₀)/T, tablodaki (hatalı, yuvarlanmış) son hızdan ve ilk hızdan (ayar, hatasız). */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  const v = degerler.finalSpeed;
  if (!Number.isFinite(v)) return r;
  r.acceleration = (v - kurulum(ayar).v0) / OLCUM_SURESI;
  return r;
}

/** Bir ölçümün canlandırma süresi (s): ölçüm süresi, gerçek zamanlı. */
export function sure(_ayar) { return OLCUM_SURESI; }

/** `zaman` saniyedeki durum (Swift state(_:at:)): 0 (ya da sonlu değilse) başlangıç, 2 s ve sonrası ölçümün sonu. */
export function durum(ayar, zaman) {
  const s = kurulum(ayar), t = kisitZaman(zaman);
  return { zaman: t, konum: s.konum(t), hiz: s.hiz(t), ivme: s.ivme, bitti: t >= OLCUM_SURESI - 1e-9 };
}

// ---- Çizim ölçüleri (NewtonsSecondLawDrawing) ----
const D = {
  kenar: 16, ustKenar: 4, rayDurak: 11, baslangicAra: 3, rayAcikligi: 4, rayYuk: 15,
  izAra: 5, izCap: 7, cetvelAra: 3, cetvelYuk: 16, cetvelYaziAra: 2, cetvelTasma: 6, kucukCentik: 0.1, metreCentik: 0.8,
  agirlikGenligi: 54, agirlikAra: 1.5, satirdaAgirlik: 2, agirlikYuk: 9,
  arabaAra: 8, okumaAra: 6, tupYaricap: 5, bolme: 10, olcekEnCok: 0.12, gozUzaklik: 1.6, gozYaricap: 1.8, gozKalinlik: 1.1,
  satirAra: 28, enAzSatirAra: 20, okYariYuk: 2.6 * 4 + 2.5, yaziAra: 6, okumaBosluk: 6, enKisaOk: 14, ustPay: 0.6,
  arabaBoy: 74, govdeYuk: 15, arabaTaban: 6, arabaUst: 21, sayiAra: 8, sayiBosluk: 1,
};
const MAKS_AGIRLIK_SATIRI = Math.ceil(Math.round((KUTLE_ARALIK[1] - ARABA_KUTLESI) / EK_AGIRLIK) / D.satirdaAgirlik);
const CETVEL_RENGI = "#4A3208";
const DIN = {
  tup: "rgba(255,255,255,0.55)", tupKenar: "#7D858F", parlak: "rgba(255,255,255,0.7)", yay: "#6B737D", metal: "#59616B",
  olcek: "rgba(42,49,59,0.85)", ibre: R.arabaKapak, sayi: R.ikincilYazi,
};
const DEGER = { kalin: true }, ORTA = { kalin: false, agirlik: 500 };
const OLCEK_BOLME_SAYILARI = [0, D.bolme / 2, D.bolme];

const pay = (deger, enBuyuk) => (Number.isFinite(deger) && enBuyuk > 0 ? sinirla(deger / enBuyuk, 0, 1) : 0);

// Yaylı dinamometre ölçüleri (SpringScaleGeometry): birim d = tüp yarıçapı / 10.
function dinamometreOlcusu(goz, pay_, olcekBoyu, yaricap) {
  const d = yaricap / 10, acik = 10 * d, kapak = 7 * d;
  const f = Number.isFinite(pay_) ? sinirla(pay_, 0, 1) : 0;
  const cubuk = acik + kapak + 6 * d + olcekBoyu;
  const kanca = goz[0] + d;
  const sol = kanca + acik + olcekBoyu * f;
  const sag = sol + kapak + 6 * d + olcekBoyu + 4 * d + 22 * d + kapak;
  const halkaR = 4.5 * d, halkaX = sag + 6 * d;
  return {
    goz, yaricap, d, olcekBoyu, kanca, kapak, tupSol: sol, tupSag: sag, ibreX: kanca + cubuk, sifirX: sol + cubuk - acik,
    halkaR, halkaX, halkaSag: halkaX + halkaR,
    bolmeX: (n) => sol + cubuk - acik - olcekBoyu * n / D.bolme,
  };
}
const dinamometreErisimi = (olcekBoyu, yaricap) => dinamometreOlcusu([0, 0], 1, olcekBoyu, yaricap).halkaSag;

function dinamometreCiz(ctx, g, tumSayilar, sayiBoyutu) {
  const y = g.goz[1], r = g.yaricap, d = g.d;
  ctx.save();
  ctx.lineCap = "round";
  // Kanca (gözden geçer) ve çubuk.
  ctx.beginPath(); ctx.moveTo(g.kanca + 5 * d, y); ctx.lineTo(g.goz[0] + 2 * d, y);
  ctx.quadraticCurveTo(g.goz[0] - 3 * d, y, g.goz[0] - 3 * d, y + 4 * d);
  ctx.strokeStyle = DIN.metal; ctx.lineWidth = 2; ctx.stroke();
  ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(g.kanca + 4 * d, y); ctx.lineTo(g.ibreX, y); ctx.lineWidth = 2; ctx.stroke();
  // Saydam tüp.
  yuvarlakDikdortgen(ctx, g.tupSol, y - r, g.tupSag - g.tupSol, 2 * r, 3 * d);
  ctx.fillStyle = DIN.tup; ctx.fill(); ctx.strokeStyle = DIN.tupKenar; ctx.lineWidth = 1; ctx.stroke();
  // Yay: ibreden sağ kapağa, 9 sarım.
  const yayBas = g.ibreX, yaySon = g.tupSag - g.kapak, tur = 9, genlik = r - 3 * d;
  ctx.beginPath(); ctx.moveTo(yayBas, y);
  for (let i = 1; i <= 2 * tur; i++) {
    const x = yayBas + (yaySon - yayBas) * i / (2 * tur), dy = i === 2 * tur ? 0 : (i % 2 === 1 ? genlik : -genlik);
    ctx.lineTo(x, y + dy);
  }
  ctx.strokeStyle = DIN.yay; ctx.lineWidth = 1.4; ctx.lineJoin = "round"; ctx.stroke();
  // Ölçek (tüpün üst yarısı): uzun ve kısa çentikler.
  const kucuk = new Path2D(), buyuk = new Path2D(), her = D.bolme / 2;
  for (let n = 0; n <= D.bolme; n++) {
    const x = g.bolmeX(n);
    if (n % her === 0) { buyuk.moveTo(x, y - r + 0.5); buyuk.lineTo(x, y - r + 0.9 * r); } else { kucuk.moveTo(x, y - r + 0.5); kucuk.lineTo(x, y - r + 0.45 * r); }
  }
  ctx.strokeStyle = DIN.olcek; ctx.lineWidth = 0.6; ctx.stroke(kucuk); ctx.lineWidth = 0.9; ctx.stroke(buyuk);
  // Kırmızı ibre.
  yuvarlakDikdortgen(ctx, g.ibreX - 1.6 * d, y - r + 1, 3.2 * d, 2 * r - 2, 1); ctx.fillStyle = DIN.ibre; ctx.fill();
  // Çelik kapaklar ve parlaklık çizgisi.
  for (const x of [g.tupSol, g.tupSag - g.kapak]) {
    yuvarlakDikdortgen(ctx, x, y - r - 1, g.kapak, 2 * r + 2, 2);
    const gr = ctx.createLinearGradient(0, y - r - 1, 0, y + r + 1);
    gr.addColorStop(0, R.celikUst); gr.addColorStop(1, R.celikAlt);
    ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = R.celikAlt; ctx.lineWidth = 0.8; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(g.tupSol + g.kapak + 2, y - r + 2.5); ctx.lineTo(g.tupSag - g.kapak - 2, y - r + 2.5);
  ctx.strokeStyle = DIN.parlak; ctx.lineWidth = 1; ctx.stroke();
  // Halka.
  ctx.beginPath(); ctx.moveTo(g.tupSag, y); ctx.lineTo(g.halkaX - g.halkaR, y); ctx.strokeStyle = DIN.metal; ctx.lineWidth = 2; ctx.stroke();
  daire(ctx, g.halkaX, y, g.halkaR); ctx.stroke();
  ctx.restore();
  // Ölçeğin sayıları: tüpün üstünde, çentiklerinin hizasında, tüple birlikte kayar.
  const alt = y - r - 1 - D.sayiBosluk;
  const gosterilen = tumSayilar ? OLCEK_BOLME_SAYILARI : [OLCEK_BOLME_SAYILARI[0], OLCEK_BOLME_SAYILARI.at(-1)];
  for (const n of gosterilen) yaz(ctx, sayiTR(KUVVET_ARALIK[1] * n / D.bolme, 1), g.bolmeX(n), alt, { ...ORTA, renk: DIN.sayi, bag: [0.5, 1] });
}

/** Arabanın üstündeki 0,5 kg'lık çelik ağırlıklar: satır başına iki, alttan üste (drawCartWeights). */
function agirliklariCiz(ctx, adet, cx, ty, olcek) {
  if (adet <= 0) return;
  ctx.save();
  ctx.translate(cx, ty); ctx.scale(olcek, olcek);
  const ust = -D.arabaUst, genislik = (D.agirlikGenligi - D.agirlikAra) / 2;
  for (let k = 0; k < adet; k++) {
    const satir = Math.floor(k / D.satirdaAgirlik), sutun = k % D.satirdaAgirlik;
    const x = sutun === 0 ? -D.agirlikGenligi / 2 : D.agirlikAra / 2, y = ust - D.agirlikYuk * (satir + 1);
    yuvarlakDikdortgen(ctx, x, y, genislik, D.agirlikYuk, 1.5);
    const gr = ctx.createLinearGradient(0, y, 0, y + D.agirlikYuk);
    gr.addColorStop(0, R.celikUst); gr.addColorStop(1, R.celikAlt);
    ctx.fillStyle = gr; ctx.fill();
    ctx.strokeStyle = `${R.celikAlt}E6`; ctx.lineWidth = 0.8; ctx.stroke();
  }
  ctx.restore();
}

// ---- Sahne (NewtonsSecondLawScene) ----

/** ctx 640×420 mantıksal. `zaman` null: ölçüm yok (araba tutulur; kuvvet ve ivme oku, iz yok; ilk hız sıfır değilse v₀ oku). */
export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const k = kurulum(ayar), d = durum(ayar, zaman ?? 0), basladi = zaman !== null;
  // Ölçülen değer yalnızca ölçüm süresi dolmuşken geçerli.
  const okunan = basladi && d.bitti ? okuma : null;
  const yan = 12, bosluk = 6, ustSatir = 30, altSatir = 24;

  ctx.save();
  yuvarlakDikdortgen(ctx, 0, 0, w, h, 14); ctx.clip();
  labZemin(ctx, 0, 0, w, h);

  gostergeler(ctx, w, yan, yan, d, basladi, okunan);
  const bas = yan + ustSatir + bosluk, son = h - yan - altSatir - bosluk;
  ctx.save();
  ctx.translate(0, bas);
  ctx.beginPath(); ctx.rect(0, 0, w, son - bas); ctx.clip();
  duzenek(ctx, w, son - bas, k, d, basladi);
  ctx.restore();
  altSatiri(ctx, w, yan, h - yan - altSatir / 2);
  ctx.restore();

  yuvarlakDikdortgen(ctx, 0.75, 0.75, w - 1.5, h - 1.5, 14); ctx.strokeStyle = RENK.cizgi; ctx.lineWidth = 1.5; ctx.stroke();
}

/** Kronometre (solda) ve hız göstergesi (sağda); hız göstergesi süre dolunca tablodaki değeri yazar. */
function gostergeler(ctx, w, x, y, d, basladi, okunan) {
  const hizOkuma = okunan?.finalSpeed ?? null;
  const ondalikHiz = tanim.olculen[0].ondalik;
  const sureMetni = nicelikTR(basladi ? d.zaman : 0, "s", 2);
  const hizMetni = !basladi ? "—" : !d.bitti ? nicelikTR(d.hiz, "m/s", ondalikHiz) : (hizOkuma === null ? "…" : nicelikTR(hizOkuma, "m/s", ondalikHiz));
  const cy = y + 15;
  const okuma = (baslik, deger, vurgulu, x0, sagaYasli, yer) => {
    const bG = olcMetin(ctx, baslik, { ...ORTA }).g;
    let boyut = 24;
    while (boyut > 20 && olcMetin(ctx, deger, { agirlik: 600, kalin: false, boyut }).g > yer - bG - 6) boyut -= 1;
    const dG = olcMetin(ctx, deger, { agirlik: 600, kalin: false, boyut }).g, toplam = bG + 6 + dG;
    const bx = sagaYasli ? x0 - toplam : x0;
    yaz(ctx, baslik, bx, cy, { ...ORTA, renk: R.ikincilYazi, bag: [0, 0.5] });
    yaz(ctx, deger, bx + bG + 6, cy, { kalin: false, agirlik: 600, boyut, renk: vurgulu ? RENK.vurgu : R.ink, bag: [0, 0.5] });
  };
  const yer = (w - 2 * x - 16) / 2;
  okuma("Kronometre", "*t* = " + sureMetni, basladi && d.bitti, x, false, yer);
  okuma("Hız göstergesi", "*v* = " + hizMetni, hizOkuma !== null, w - x, true, yer);
}

/** Alt satır: iz noktalarının aralığı (çizimdeki noktayla) ve varsayım notu. */
function altSatiri(ctx, w, x, cy) {
  const renk = R.ikincilYazi;
  ctx.fillStyle = renk; daire(ctx, x + D.izCap / 2 + 0.5, cy, (D.izCap + 1) / 2); ctx.fill();
  yaz(ctx, nicelikTR(IZ_ARALIGI, "s", 2) + " arayla", x + D.izCap + 1 + 6, cy, { ...ORTA, renk, bag: [0, 0.5] });
  yaz(ctx, "Sürtünmesiz yatay ray", w - x, cy, { ...ORTA, renk, bag: [1, 0.5] });
}

/** Ray, iz noktaları, uzaklık cetveli, araba ve ağırlıklar, dinamometre, oklar (NewtonsSecondLawDrawing.draw). */
function duzenek(ctx, W, H, k, d, basladi) {
  const gen = (m, o = DEGER) => olcMetin(ctx, m, o).g, yuk = (m, o = DEGER) => olcMetin(ctx, m, o).y;
  const sol = D.kenar, sag = W - D.kenar;

  // Yatay ölçek: araba ve en uzun ok genişlikle büyür; dinamometrenin tüpü arabayla, ölçeği sayılarıyla.
  const arabaBoyu = Math.min(Math.max(W * 0.14, 64), 130), arabaOlcek = arabaBoyu / D.arabaBoy;
  const dinYaricap = D.tupYaricap * arabaOlcek;
  const sayiGen = OLCEK_BOLME_SAYILARI.map((n) => gen(sayiTR(KUVVET_ARALIK[1] * n / D.bolme, 1), ORTA));
  let tumSayiBoyu = 0;
  for (let i = 0; i < OLCEK_BOLME_SAYILARI.length - 1; i++) {
    const oda = (sayiGen[i] + sayiGen[i + 1]) / 2 + D.sayiAra;
    tumSayiBoyu = Math.max(tumSayiBoyu, oda * D.bolme / (OLCEK_BOLME_SAYILARI[i + 1] - OLCEK_BOLME_SAYILARI[i]));
  }
  const olcekBoyu = Math.min(tumSayiBoyu, W * D.olcekEnCok), tumSayilar = olcekBoyu >= tumSayiBoyu - 0.5;
  const sayiYuk = yuk("0", ORTA);
  const sayiYuksekligi = dinYaricap + 1 + D.sayiBosluk + sayiYuk;
  const dinUzunlugu = D.gozUzaklik * arabaOlcek + dinamometreErisimi(olcekBoyu, dinYaricap);
  const enUzunOk = Math.min(Math.max(W * 0.22, 60), 180);
  const enGenisKuvvet = nicelikTR(0.8, "N", 1);
  const okumaGen = gen(enGenisKuvvet);
  const etiketler = ["*F*ₙₑₜ", "*a*", "*v*", "*v*₀"];
  const etiketGen = Math.max(...etiketler.map((e) => gen(e)));
  const etiketYuk = yuk(enGenisKuvvet);
  const metreler = Array.from({ length: RAY_BOYU + 1 }, (_, i) => i);
  const metreYazilari = metreler.map((m) => nicelikTR(m, "m", 0));
  const cetvelYazi = { g: gen(metreYazilari.at(-1), ORTA), y: yuk(metreYazilari.at(-1), ORTA) };
  const kokX = sol + D.rayDurak + D.baslangicAra + arabaBoyu;
  const onOkuma = sag - D.rayDurak - D.rayAcikligi - okumaGen - D.okumaBosluk - dinUzunlugu;
  const onOk = sag - etiketGen - D.yaziAra - enUzunOk + arabaBoyu / 2;
  const cetvelSon = sag - Math.max(D.cetvelTasma, cetvelYazi.g / 2);
  const sigan = Math.min((onOkuma - kokX) / EN_UZUN_YOL, (onOk - kokX) / EN_UZUN_YOL, (cetvelSon - kokX) / RAY_BOYU);
  const olcek = Math.max(sigan, 1);
  const ekranX = (m) => kokX + m * olcek;

  // Düşey yerleşim: aşağıdan yukarı cetvel yazıları, cetvel, iz noktaları, ray; üstte araba, ağırlıklar, üç ok sırası.
  const alt = D.rayYuk + D.izAra + D.izCap + D.cetvelAra + D.cetvelYuk + D.cetvelYaziAra + cetvelYazi.y;
  const arabaYuksekligi = D.arabaUst * arabaOlcek;
  const govdeOrta = arabaYuksekligi - D.govdeYuk * arabaOlcek / 2;
  const agirlikYuk = D.agirlikYuk * arabaOlcek;
  const ustYari = Math.max(D.okYariYuk, etiketYuk / 2);
  const dinYuksek = Math.max(etiketYuk / 2, sayiYuksekligi);
  const ilkSatirYuk = Math.max(arabaYuksekligi + MAKS_AGIRLIK_SATIRI * agirlikYuk + D.arabaAra + D.okYariYuk, govdeOrta + dinYuksek + D.okumaBosluk + D.okYariYuk);
  const satirAra = Math.min(D.satirAra, Math.max((H - D.ustKenar - alt - ilkSatirYuk - ustYari) / 2, D.enAzSatirAra));
  const ust = ilkSatirYuk + 2 * satirAra + ustYari;
  const bos = H - ust - alt;
  const rayUst = Math.min(D.ustKenar + Math.max(bos - D.ustKenar, 0) * D.ustPay + ust, H - alt);
  const govdeY = rayUst - govdeOrta;
  const govdeAlt = rayUst - D.arabaTaban * arabaOlcek;

  // Ray ve pirinç cetvel (yatay): 10 cm'de kısa, 50 cm'de uzun, metrelerde daha uzun çentik; altında metre yazıları.
  ray(ctx, sol, sag, rayUst);
  const cetvelUst = rayUst + D.rayYuk + D.izAra + D.izCap + D.cetvelAra;
  const cSol = ekranX(0) - D.cetvelTasma, cSag = ekranX(RAY_BOYU) + D.cetvelTasma;
  const centik = Math.round(RAY_BOYU / D.kucukCentik);
  ctx.save();
  ctx.translate(0, cetvelUst); ctx.rotate(Math.PI / 2);
  cetvel(ctx, 0, -cSag, D.cetvelYuk, cSag - cSol, Array.from({ length: centik + 1 }, (_, i) => ({ y: -ekranX(i * D.kucukCentik), buyuk: i % 5 === 0 })));
  ctx.restore();
  ctx.beginPath();
  for (const m of metreler) { ctx.moveTo(ekranX(m), cetvelUst); ctx.lineTo(ekranX(m), cetvelUst + D.cetvelYuk * D.metreCentik); }
  ctx.strokeStyle = CETVEL_RENGI; ctx.lineWidth = 1.6; ctx.lineCap = "butt"; ctx.stroke();
  metreler.forEach((m, i) => yaz(ctx, metreYazilari[i], ekranX(m), cetvelUst + D.cetvelYuk + D.cetvelYaziAra, { ...ORTA, renk: R.ikincilYazi, bag: [0.5, 0] }));

  // İz noktaları: arabanın önünün eşit zaman aralıklarındaki yerleri, rayla cetvel arasında.
  const izY = rayUst + D.rayYuk + D.izAra + D.izCap / 2;
  ctx.fillStyle = R.ikincilYazi;
  if (basladi) for (const iz of k.izler(d.zaman)) { daire(ctx, ekranX(iz.konum), izY, D.izCap / 2); ctx.fill(); }

  // Başlangıç çizgisi: rayın 0 noktası (araba harekete başladıysa).
  const onX = ekranX(d.konum), merkezX = onX - arabaBoyu / 2;
  if (basladi && d.konum > 0.02) {
    ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = "rgba(91,100,112,0.7)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ekranX(0), rayUst - 4); ctx.lineTo(ekranX(0), cetvelUst); ctx.stroke(); ctx.restore();
  }
  // Arabanın önünü cetvele indiren kesik çizgi.
  ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(42,49,59,0.55)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(onX, govdeAlt); ctx.lineTo(onX, cetvelUst); ctx.stroke(); ctx.restore();

  // Araba, ağırlıklar, dinamometre.
  araba(ctx, merkezX, rayUst, { olcek: arabaOlcek });
  agirliklariCiz(ctx, k.agirlikSayisi, merkezX, rayUst, arabaOlcek);
  const goz = [onX + D.gozUzaklik * arabaOlcek, govdeY], gozR = D.gozYaricap * arabaOlcek;
  daire(ctx, goz[0], goz[1], gozR); ctx.strokeStyle = R.ikincilYazi; ctx.lineWidth = D.gozKalinlik * arabaOlcek; ctx.stroke();
  const kuvvetPayi = pay(k.F, KUVVET_ARALIK[1]);
  const din = dinamometreOlcusu(goz, kuvvetPayi, olcekBoyu, dinYaricap);
  dinamometreCiz(ctx, din, tumSayilar);
  // Dinamometrenin gösterdiği kuvvet, halkasının sağında.
  yaz(ctx, nicelikTR(k.F, "N", 1), din.halkaSag + D.okumaBosluk, govdeY, { renk: R.kuvvet, bag: [0, 0.5] });

  // Oklar: arabanın ortasından ileri; alttan üste hız, ivme, net kuvvet.
  const hiz = basladi ? d.hiz : k.v0;
  const oklar = [
    { pay: pay(hiz, EN_BUYUK_HIZ), renk: R.hiz, etiket: basladi ? "*v*" : "*v*₀", goster: hiz > 1e-9 },
    { pay: pay(k.ivme, EN_BUYUK_IVME), renk: R.ivme, etiket: "*a*", goster: basladi && k.ivme > 1e-9 },
    { pay: kuvvetPayi, renk: R.kuvvet, etiket: "*F*ₙₑₜ", goster: basladi && k.F > 1e-9 },
  ];
  const agirlikSatiri = Math.ceil(k.agirlikSayisi / D.satirdaAgirlik);
  const yukUst = rayUst - arabaYuksekligi - agirlikSatiri * agirlikYuk;
  const ilkSatirY = Math.min(yukUst - D.arabaAra - D.okYariYuk, govdeY - dinYuksek - D.okumaBosluk - D.okYariYuk);
  oklar.forEach((o, i) => {
    if (!o.goster) return;
    const y = ilkSatirY - i * satirAra;
    const oda = sag - gen(o.etiket) - D.yaziAra - merkezX;
    const uzunluk = Math.min(Math.max(enUzunOk * o.pay, D.enKisaOk), oda);
    if (!(uzunluk >= 8)) return;
    haleliOk(ctx, [merkezX, y], [merkezX + uzunluk, y], o.renk, R.hale, 4);
    yaz(ctx, o.etiket, merkezX + uzunluk + D.yaziAra, y, { renk: o.renk, bag: [0, 0.5] });
  });
}
