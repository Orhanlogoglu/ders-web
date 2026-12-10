// Tek yarıkta kırınım: singleSlit deneyi (12.3.1.4; fen lisesinde 12.3.1.6–12.3.1.7).
// Birebir taşıma: FizikKit/Simulations/SingleSlit/SingleSlitExperiment.swift (model, tanım, sınıf soruları, state, sceneState) ve
// FizikDers/Simulations/SingleSlit/SingleSlitScene.swift (karanlık oda, yakından perde görüntüsü, cetvel, gösterge).
// Fizik (Fraunhofer, küçük açı): I(y) = (sin β / β)², β = π·w·y / (λ·L); karanlık saçaklar y = ±m·Δx, Δx = λ·L / w;
// merkezî aydınlık saçağın genişliği 2Δx = 2·λ·L / w. Ekranda formül yok.
// Birimler: dalga boyu nm, yarık genişliği mm, perde uzaklığı m, merkezî aydınlık saçağın genişliği mm (hesap SI'da).
// Ölçülen tek büyüklük cetvelden okunan 2Δx (%2 okuma hatası). Canlandırma 3 s: 0–1 s ışık perdeye ilerler,
// 1–1,6 s desen belirir, 1,8–2,6 s ölçüm oku uzar, 3 s'de ölçüm yazılır.
import { RENK, alfaRenk, sayiTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { gorunurRenk } from "./doubleSlit.js";

const NS = " ";            // dar bölünmez boşluk (değer ile birim arası)
const NM = 1e-9, MM = 1e-3;
const SURE = 3.0, DALGA_PERIYODU = 0.75, ISIK_YOLU = 1.0;
const DESEN_YUKSELISI = [1.0, 1.6], CETVEL_TARAMASI = [1.8, 2.6];
const MERCEK_ARALIKLARI = [2, 5, 10, 20, 50, 100, 200];
const MERCEK_PAYI = 2.4;
const ODA_DESEN_ARALIGI = 64;   // karanlık odada tezgah yüksekliğinin karşılık geldiği uzunluk (mm)

export const tanim = {
  id: "singleSlit",
  baslik: "Tek yarıkta kırınım",
  konular: ["g12-dalga-mekanigi-dalgalarda-kirinim-girisim", "g12-fen-dalga-mekanigi-dalgalarda-kirinim-girisim"],
  parametreler: [
    { id: "wavelength", ad: "Dalga boyu", simge: "*λ*", birim: "nm", aralik: [400, 700], adim: 10, varsayilan: 600 },
    { id: "slitWidth", ad: "Yarık genişliği", simge: "*w*", birim: "mm", aralik: [0.05, 0.5], adim: 0.05, varsayilan: 0.1 },
    { id: "screenDistance", ad: "Perde uzaklığı", simge: "*L*", birim: "m", aralik: [0.5, 2], adim: 0.1, varsayilan: 1 },
  ],
  // Doğrudan ölçülen tek büyüklük: cetvelden okunan merkezî aydınlık saçağın genişliği (%2 okuma hatası).
  olculen: [
    { id: "centralFringeWidth", ad: "Merkezî aydınlık saçağın genişliği", simge: "2Δ*x*", birim: "mm", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    // Başlangıçtan geçen doğrular: genişlik dalga boyuyla ve perde uzaklığıyla doğru, yarık genişliğiyle ters orantılı.
    { x: "wavelength", y: "centralFringeWidth", orijin: true },
    { x: "screenDistance", y: "centralFringeWidth", orijin: true },
    { x: "slitWidth", y: "centralFringeWidth", xDonusum: "ters", orijin: true },
  ],
  sorular: [
    {
      tahmin: `Yarığı daraltırsak perdedeki merkezî aydınlık saçak genişler mi, daralır mı?`,
      dene: `*λ* ve *L*'yi değiştirmeden *w* = 0,2${NS}mm ve *w* = 0,1${NS}mm için ölçüm alın. Sonra 0,05–0,5${NS}mm arasındaki başka genişliklerle de ölçüm alın; tabloyu inceleyip 2Δ*x*–1/*w* grafiğini çizin.`,
      acikla: `Yarık daraldıkça merkezî aydınlık saçak genişler: *w* yarıya inince saçağın genişliği iki katına çıkar. Işık dar yarıktan geçerken daha çok kırınıma uğrar ve perdede daha geniş bir bölgeye yayılır. Merkezî aydınlık saçağın genişliği yarık genişliğiyle ters orantılıdır; bu yüzden 2Δ*x*–1/*w* grafiği başlangıç noktasından geçen bir doğrudur.`,
    },
    {
      tahmin: `Kırmızı ışık yerine mavi ışık kullanırsak merkezî aydınlık saçak genişler mi, daralır mı?`,
      dene: `*w* ve *L*'yi değiştirmeden önce *λ* = 650${NS}nm (kırmızı), sonra *λ* = 450${NS}nm (mavi) ile ölçüm alın. Sonra 400–700${NS}nm arasındaki başka dalga boylarıyla da ölçüm alıp 2Δ*x*–*λ* grafiğini çizin.`,
      acikla: `Mavi ışıkta merkezî aydınlık saçak daha dardır: dalga boyu küçüldükçe kırınım azalır ve saçak daralır. 2Δ*x*–*λ* grafiği başlangıç noktasından geçen bir doğrudur: merkezî aydınlık saçağın genişliği dalga boyuyla doğru orantılıdır.`,
    },
    {
      tahmin: `Perdeyi yarıktan iki kat uzağa koyarsak merkezî aydınlık saçağın genişliği nasıl değişir?`,
      dene: `*λ* ve *w*'yi değiştirmeden *L* = 1${NS}m ve *L* = 2${NS}m için ölçüm alın. Sonra 0,5–2${NS}m arasındaki başka uzaklıklarla da ölçüm alıp 2Δ*x*–*L* grafiğini çizin.`,
      acikla: `*L* iki katına çıkınca merkezî aydınlık saçağın genişliği de iki katına çıkar. Yarıktan çıkan ışık perde nerede olursa olsun aynı açıyla yayılır; perde uzaklaştıkça bu yayılma perdede daha geniş bir bölgeye düşer. 2Δ*x*–*L* grafiği başlangıç noktasından geçen bir doğrudur: genişlik perde uzaklığıyla doğru orantılıdır.`,
    },
    {
      tahmin: `Tek yarığın deseninde bütün aydınlık saçaklar aynı genişlikte ve aynı parlaklıkta mı olur?`,
      dene: `Bir ölçüm alın. Perdedeki desende merkezî aydınlık saçağı yanındaki aydınlık saçaklarla karşılaştırın: genişliklerini cetvelden okuyun, parlaklıklarına bakın.`,
      acikla: `Hayır. Merkezî aydınlık saçak en parlak olandır ve yan saçakların yaklaşık iki katı genişliktedir; yan saçaklar merkezden uzaklaştıkça hızla sönükleşir. Çift yarıkta ise aydınlık saçaklar eşit aralıklı ve yaklaşık eşit genişliktedir.`,
    },
    {
      tahmin: `Işık yarıktan dümdüz geçseydi perdede ne görürdük? Perdedeki desen bununla uyuşuyor mu?`,
      dene: `*w* = 0,5${NS}mm (en geniş yarık) ile ölçüm alın; merkezî aydınlık saçağın genişliğini yarığın genişliğiyle karşılaştırın. Sonra yarığı daraltarak birkaç ölçüm daha alın.`,
      acikla: `Işık yarıktan dümdüz geçseydi perdede yarık kadar dar, tek bir aydınlık şerit görürdük. Oysa merkezî aydınlık saçak yarıktan daha geniştir, yanlarında karanlık ve aydınlık saçaklar vardır ve yarık daraldıkça desen genişler. Işık yarıktan geçerken kırınıma uğrar: bu, ışığın dalga gibi davrandığını gösterir.`,
    },
  ],
  formuller: [],
};

// ---- Model (SingleSlitExperiment) ----
const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);
const ilerleme = (t, bas, son) => (son > bas ? sinirla((t - bas) / (son - bas), 0, 1) : (t >= son ? 1 : 0));

/** Setup(settings): ayarlar nm, mm, m; eksik/sonlu olmayan varsayılanı alır, aralığa sıkıştırılır (SI'ya çevrilir). */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const dalga = a.wavelength * NM, genislik = a.slitWidth * MM, uzaklik = a.screenDistance;
  const yanSacak = dalga * uzaklik / genislik;   // Δx = λ·L / w (m)
  return {
    dalga, genislik, uzaklik, yanSacak,
    /** Merkezî aydınlık saçağın genişliği 2Δx (m). */
    merkezSacak: 2 * yanSacak,
    /** Perdede merkezden y (m) uzaklıktaki bağıl ışık şiddeti: (sin β / β)², β = π·y / Δx. */
    siddet(y) {
      if (!(Number.isFinite(y) && yanSacak > 0 && Number.isFinite(yanSacak))) return 0;
      const beta = Math.PI * y / yanSacak;
      if (Math.abs(beta) <= 1e-9) return 1;
      const oran = Math.sin(beta) / beta;
      return oran * oran;
    },
    /** Karanlık saçakların merkezleri (m), küçükten büyüğe: ±Δx, ±2Δx… (|y| ≤ yariGen). */
    karanlikSacaklar(yariGen) {
      if (!(yanSacak > 0 && Number.isFinite(yanSacak) && Number.isFinite(yariGen) && yariGen >= 0)) return [];
      const sayi = Math.floor(Math.min(yariGen / yanSacak, 10000) + 1e-9);
      if (sayi < 1) return [];
      const poz = Array.from({ length: sayi }, (_, i) => (i + 1) * yanSacak);
      return [...poz].reverse().map((v) => -v).concat(poz);
    },
  };
}

/** Merkezî aydınlık saçağın genişliği (mm). */
export function olc(ayar) {
  return { centralFringeWidth: kurulum(ayar).merkezSacak / MM };
}

/** Canlandırma süresi (s): ayarlardan bağımsız, 3 s. */
export function sure(_ayar) { return SURE; }

/** Dalga tepelerinin evresi (0 ≤ evre < 1). */
export function dalgaEvresi(t) {
  if (!(Number.isFinite(t) && t > 0)) return 0;
  const tur = t / DALGA_PERIYODU;
  const kesir = tur - Math.floor(tur);
  return kesir < 1 ? Math.max(kesir, 0) : 0;
}

/** `zaman` saniyedeki durum (Swift state(_:at:)). */
export function durum(ayar, zaman) {
  const t = zaman == null || Number.isNaN(zaman) ? 0 : sinirla(zaman, 0, SURE);
  return {
    zaman: t,
    isikOnu: ilerleme(t, 0, ISIK_YOLU),
    desenParlakligi: ilerleme(t, ...DESEN_YUKSELISI),
    cetvelIlerleme: ilerleme(t, ...CETVEL_TARAMASI),
    dalgaEvresi: dalgaEvresi(t),
    olculdu: t >= SURE,
  };
}

/** Sahnenin çizeceği durum (Swift sceneState): ölçüm yok ve süre yok → null (ışık kapalı); ölçüm yazılmışsa desen tam, zaman yalnızca tepeleri kaydırır. */
export function sahneDurumu(ayar, zaman, olcumVar) {
  if (!olcumVar) return zaman == null ? null : durum(ayar, zaman);
  const sonuc = durum(ayar, SURE);
  if (zaman != null) sonuc.dalgaEvresi = dalgaEvresi(Number.isNaN(zaman) ? SURE : sinirla(zaman, 0, SURE));
  return sonuc;
}

/** Yakından görüntünün yüksekliği (mm): merkezî saçağın en az 2,4 katı olan en küçük açıklık. */
export function mercekAraligi(merkezMM) {
  if (!(Number.isFinite(merkezMM) && merkezMM > 0)) return MERCEK_ARALIKLARI[0];
  return MERCEK_ARALIKLARI.find((a) => a >= MERCEK_PAYI * merkezMM) ?? MERCEK_ARALIKLARI[MERCEK_ARALIKLARI.length - 1];
}

/** Çizimde bir noktanın parlaklığı (0…1): bağıl şiddetin karekökü (yan saçaklar seçilsin). */
export function gorunenDuzey(siddet) {
  if (!(Number.isFinite(siddet) && siddet > 0)) return 0;
  return Math.sqrt(Math.min(siddet, 1));
}

// ---- Sahne (SingleSlitScene) ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
const fontu = (boyut, kalin, italik) => `${italik ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
const parcala = (metin) => metin.split(/(\*[^*]+\*)/).filter(Boolean);
function olcMetin(ctx, metin, boyut, kalin) {
  let toplam = 0;
  for (const p of parcala(metin)) {
    const i = p.startsWith("*") && p.length > 2;
    ctx.font = fontu(boyut, kalin, i); toplam += ctx.measureText(i ? p.slice(1, -1) : p).width;
  }
  return toplam;
}
/** *eğik* işaretli metin; hiza left|center|right, taban top|middle|bottom. */
function yaz(ctx, metin, x, y, renk, { boyut = 20, kalin = false, hiza = "center", taban = "middle" } = {}) {
  const g = olcMetin(ctx, metin, boyut, kalin);
  let px = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  ctx.textAlign = "left"; ctx.textBaseline = taban; ctx.fillStyle = renk;
  for (const p of parcala(metin)) {
    const i = p.startsWith("*") && p.length > 2, m = i ? p.slice(1, -1) : p;
    ctx.font = fontu(boyut, kalin, i); ctx.fillText(m, px, y); px += ctx.measureText(m).width;
  }
}
const yuvarlak = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
/** Swift ArrowPaths: başlık 4,5×, yarı genişlik 2,6×; halesiz. */
function ok(ctx, x0, y0, x1, y1, renk, kalinlik) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.max(Math.hypot(dx, dy), 0.0001), ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari);
  ctx.closePath(); ctx.fillStyle = renk; ctx.fill();
}
const kesr = (v, [a, b]) => sinirla((v - a) / (b - a), 0, 1);
const rgba = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
const nicelik = (v, birim, ond) => sayiTR(v, ond) + NS + birim;

const SATIR = 24;       // 20 px yazının satır yüksekliği
const OKUMA_YUK = 29;   // 24 px yazının satır yüksekliği
const ARALIK = { slitWidth: [0.05, 0.5], screenDistance: [0.5, 2] };

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const s = kurulum(ayar);
  const a = ayarSik(tanim, ayar);
  const d = sahneDurumu(ayar, zaman, okuma != null);
  const yanik = d != null;
  const olculdu = d?.olculdu === true;
  const goster = olculdu ? okuma : null;
  const evre = d?.dalgaEvresi ?? 0, cephe = d?.isikOnu ?? 0, parlaklik = d?.desenParlakligi ?? 0, cetvelIlerleme = d?.cetvelIlerleme ?? 0;

  const murekkep = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, kenar = RENK.cizgi, vurgu = RENK.vurgu;
  const oda = "#0B1424", odaParca = "#AEB8C8", odaYazi = "#EEF2F8", isaretci = "#FFFFFF";
  const nm = a.wavelength;
  const renk = gorunurRenk(nm);
  const isik = (al) => rgba(renk, al);

  const genMM = a.slitWidth;
  const uzaklikKesri = kesr(s.uzaklik, ARALIK.screenDistance), genKesri = kesr(genMM, ARALIK.slitWidth);
  const dalgaOrani = nm / 700;
  const merkezMM = s.merkezSacak / MM, aralikMercek = mercekAraligi(merkezMM);

  ctx.save();
  // ---- Yerleşim ----
  const dolgu = 10;
  const okumaGen = olcMetin(ctx, "2Δ*x* = " + nicelik(88.88, "mm", 2), 24, true);
  const sutunGen = Math.min(Math.max(okumaGen + 2 * dolgu, w * 0.3), w * 0.45);
  const sutun = { x: w - sutunGen, y: 0, g: sutunGen, y2: h };
  const solGen = Math.max(w - sutunGen - 16, 40);

  const yarikAd = "Tek yarık", wMetin = "*w* = " + nicelik(genMM, "mm", 2), perdeAd = "Perde";
  const yarikG = olcMetin(ctx, yarikAd, 20, false), wG = olcMetin(ctx, wMetin, 20, false), perdeG = olcMetin(ctx, perdeAd, 20, false);
  const satirYuk = Math.max(SATIR, 20), ustBant = 2 * satirYuk + 6, altBant = satirYuk + 6;
  const kutu = { x: 0, y: ustBant, g: solGen, y2: Math.max(h - ustBant - altBant, 60) };
  const kutuYolu = () => yuvarlak(ctx, kutu.x, kutu.y, kutu.g, kutu.y2, 12);

  const tezgahUst = kutu.y + 14, tezgahAlt = Math.max(kutu.y + kutu.y2 - satirYuk - 28, tezgahUst + 30);
  const tezgahYuk = tezgahAlt - tezgahUst, tezgahOrta = (tezgahUst + tezgahAlt) / 2;

  const kaynakG = Math.min(Math.max(kutu.g * 0.1, 26), 46), kaynakY = Math.min(Math.max(tezgahYuk * 0.22, 24), 44);
  const kaynak = { x: kutu.x + 10, y: tezgahOrta - kaynakY / 2, g: kaynakG, y2: kaynakY };
  const kaynakSag = kaynak.x + kaynak.g;
  const engelX = Math.max(kutu.x + kutu.g * 0.3, kaynakSag + 24);
  const perdeX = Math.min(engelX + kutu.g * (0.36 + 0.26 * uzaklikKesri), kutu.x + kutu.g - 16);
  const yol = Math.max(perdeX - engelX, 1);
  // Ölçekli değil: w, λ ve L çizimde ayrı ölçeklerle çizilir.
  const yarikAcik = Math.max(4, tezgahYuk * (0.025 + 0.05 * genKesri));
  const yarikUst = tezgahOrta - yarikAcik / 2, yarikAlt = tezgahOrta + yarikAcik / 2;
  const tepe = Math.max(tezgahYuk * 0.11 * dalgaOrani, 4);
  const desenOlcek = tezgahYuk / ODA_DESEN_ARALIGI;   // 1 mm → bu kadar nokta
  const parcaUst = tezgahUst - 6, parcaAlt = tezgahAlt + 6;
  const enBuyukYari = (parcaAlt - parcaUst) / 2;
  const merkezYari = Math.min(Math.max(merkezMM / 2 * desenOlcek, yarikAcik / 2), enBuyukYari);
  const disYari = Math.min(Math.max(merkezMM * desenOlcek, yarikAcik / 2 + 2), enBuyukYari);
  const yayAcisi = sinirla(Math.atan((disYari - yarikAcik / 2) / yol), 0.06, 1.3);
  // Işığın ulaştığı yer: yolun ilk yarısı kaynak → yarık, ikinci yarısı yarık → perde.
  const onX = cephe <= 0.5
    ? kaynakSag + (engelX - kaynakSag) * (cephe / 0.5)
    : engelX + (perdeX - engelX) * ((cephe - 0.5) / 0.5);

  // Sağ sütun: gösterge, (sığarsa) başlık, birim, yakından görüntü ve cetvel.
  const okumaKutu = { x: sutun.x, y: sutun.y + 2, g: sutunGen, y2: OKUMA_YUK + 2 * dolgu };
  const baslik = "Perdedeki desen", baslikG = olcMetin(ctx, baslik, 20, false), baslikGoster = baslikG <= sutunGen;
  const birimUst = okumaKutu.y + okumaKutu.y2 + 10 + (baslikGoster ? SATIR + 4 : 0);
  const seritUst = birimUst + 1.5 * satirYuk + 4;
  const seritAlt = Math.max(sutun.y + sutun.y2 - satirYuk / 2 - 2, seritUst + 40);
  const seritGen = Math.min(Math.max(sutunGen * 0.45, 56), 120);
  const serit = { x: sutun.x, y: seritUst, g: seritGen, y2: seritAlt - seritUst };
  const seritOrta = serit.y + serit.y2 / 2;
  const nmBasi = serit.y2 / aralikMercek;   // nokta / mm

  // ---- Üst etiketler ----
  const satir2Y = kutu.y - 4, satir1Y = satir2Y - satirYuk;
  const yarikEtiketX = Math.max(engelX, Math.max(wG, yarikG) / 2 + 2);
  yaz(ctx, yarikAd, yarikEtiketX, satir1Y, murekkep, { taban: "bottom" });
  yaz(ctx, wMetin, yarikEtiketX, satir2Y, murekkep, { taban: "bottom" });
  const perdeEtiketX = Math.min(perdeX + 3, kutu.x + kutu.g - perdeG / 2 - 2);
  const carpisma = perdeEtiketX - perdeG / 2 < yarikEtiketX + wG / 2 + 8;
  yaz(ctx, perdeAd, perdeEtiketX, carpisma ? satir1Y : satir2Y, murekkep, { taban: "bottom" });

  // ---- Karanlık oda ----
  kutuYolu(); ctx.fillStyle = oda; ctx.fill();
  // Kaynak: gövde ve ışığın renginde pencere (ışık kapalıyken soluk).
  yuvarlak(ctx, kaynak.x, kaynak.y, kaynak.g, kaynak.y2, 6); ctx.fillStyle = odaParca; ctx.fill();
  ctx.fillStyle = isik(yanik ? 1 : 0.35);
  ctx.fillRect(kaynakSag - 6, tezgahOrta - kaynak.y2 * 0.22, 6, kaynak.y2 * 0.44);

  if (yanik) {
    // Gelen ışık: kaynaktan yarığa düzlem dalga; yarığın çevresindeki levhaya da çarpar.
    const demetYari = yarikAcik / 2 + Math.max(10, tezgahYuk * 0.06);
    const demetSon = Math.min(onX, engelX);
    if (demetSon > kaynakSag) {
      ctx.fillStyle = isik(0.22);
      ctx.fillRect(kaynakSag, tezgahOrta - demetYari, demetSon - kaynakSag, 2 * demetYari);
      ctx.beginPath();
      for (let j = 1; ; j++) {
        const x = engelX - tepe * (j - evre);
        if (x <= kaynakSag) break;
        if (x <= demetSon) { ctx.moveTo(x, tezgahOrta - demetYari); ctx.lineTo(x, tezgahOrta + demetYari); }
      }
      ctx.strokeStyle = isik(0.9); ctx.lineWidth = 2; ctx.stroke();
    }

    // Yarıktan sonra: perdeye yayılan ışık (merkezî saçağa giden demet ve ilk yan saçaklara giden soluk demet) ve
    // dalga tepeleri: yarık boyunca düz, kenarlarda yay (kırınım); uzaklaştıkça soluklaşır.
    if (onX > engelX) {
      ctx.save();
      ctx.beginPath(); ctx.rect(engelX, parcaUst, Math.min(onX, perdeX) - engelX, parcaAlt - parcaUst); ctx.clip();
      for (const [yari, opak] of [[disYari, 0.06], [merkezYari, 0.14]]) {
        ctx.beginPath();
        ctx.moveTo(engelX, yarikUst); ctx.lineTo(perdeX, tezgahOrta - yari);
        ctx.lineTo(perdeX, tezgahOrta + yari); ctx.lineTo(engelX, yarikAlt); ctx.closePath();
        ctx.fillStyle = isik(opak); ctx.fill();
      }
      const solukluk = Math.max(yol * 0.9, tepe * 2), adim = 12;
      ctx.lineWidth = 2;
      for (let k = 0; ; k++) {
        const r = tepe * (k + evre);
        if (r >= solukluk) break;
        if (r > 1) {
          ctx.beginPath();
          // Üst kenarın yayı (açı −yay → 0), yarık boyunca düz çizgi, alt kenarın yayı.
          for (let i = 0; i <= adim; i++) {
            const aci = -yayAcisi * (adim - i) / adim;
            const x = engelX + r * Math.cos(aci), y = yarikUst + r * Math.sin(aci);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.lineTo(engelX + r, yarikAlt);
          for (let i = 1; i <= adim; i++) {
            const aci = yayAcisi * i / adim;
            ctx.lineTo(engelX + r * Math.cos(aci), yarikAlt + r * Math.sin(aci));
          }
          ctx.strokeStyle = isik(0.85 * (1 - r / solukluk)); ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Perdedeki desen (küçültülmüş): ortada geniş ve parlak, yanlarda dar ve sönük saçaklar.
    if (parlaklik > 0) {
      for (let y = tezgahUst; y < tezgahAlt; y += 0.5) {
        const mm = (tezgahOrta - (y + 0.25)) / desenOlcek;
        const duzey = gorunenDuzey(s.siddet(mm * MM)) * parlaklik;
        if (duzey > 0.02) { ctx.fillStyle = isik(duzey); ctx.fillRect(perdeX - 8, y, 8, 0.5); }
      }
    }
  }

  // Tek yarık: iki parçalı levha; solunda w ölçüsü.
  const engelGen = 6, engelSol = engelX - engelGen / 2;
  ctx.fillStyle = odaParca;
  ctx.fillRect(engelSol, parcaUst, engelGen, Math.max(yarikUst - parcaUst, 0));
  ctx.fillRect(engelSol, yarikAlt, engelGen, Math.max(parcaAlt - yarikAlt, 0));
  const parantezX = engelSol - 8;
  ctx.beginPath(); ctx.moveTo(parantezX, yarikUst); ctx.lineTo(parantezX, yarikAlt);
  for (const m of [yarikUst, yarikAlt]) { ctx.moveTo(parantezX - 4, m); ctx.lineTo(engelSol - 1, m); }
  ctx.strokeStyle = odaYazi; ctx.lineWidth = 1.5; ctx.stroke();
  yaz(ctx, "*w*", parantezX - 6, tezgahOrta, odaYazi, { boyut: 24, hiza: "right" });

  // Perde.
  yuvarlak(ctx, perdeX, parcaUst, 6, parcaAlt - parcaUst, 2); ctx.fillStyle = odaParca; ctx.fill();

  // L ölçüsü: yarıktan perdeye ok; ortada kırık işareti (uzaklık ölçekli çizilmedi).
  const olcuY = kutu.y + kutu.y2 - 12, olcuOrta = (engelX + perdeX) / 2, kirik = 6;
  ok(ctx, olcuOrta - kirik, olcuY, engelX, olcuY, odaYazi, 2);
  ok(ctx, olcuOrta + kirik, olcuY, perdeX, olcuY, odaYazi, 2);
  ctx.beginPath();
  for (const o of [-kirik, kirik]) { ctx.moveTo(olcuOrta + o - 4, olcuY + 7); ctx.lineTo(olcuOrta + o + 4, olcuY - 7); }
  ctx.strokeStyle = odaYazi; ctx.lineWidth = 2; ctx.stroke();
  yaz(ctx, "*L* = " + nicelik(s.uzaklik, "m", 1), olcuOrta, olcuY - 10, odaYazi, { taban: "bottom" });
  kutuYolu(); ctx.strokeStyle = kenar; ctx.lineWidth = 2; ctx.stroke();

  // ---- Alt etiketler ----
  const not = "Ölçekli değil", notG = olcMetin(ctx, not, 20, false);
  yaz(ctx, not, kutu.x + kutu.g, kutu.y + kutu.y2 + 4, ikincil, { hiza: "right", taban: "top" });
  const kaynakAd = "Işık kaynağı", kaynakAdG = olcMetin(ctx, kaynakAd, 20, false);
  if (kaynakAdG + notG + 12 <= kutu.g) yaz(ctx, kaynakAd, kutu.x + 2, kutu.y + kutu.y2 + 4, murekkep, { hiza: "left", taban: "top" });

  // ---- Perdedeki desenin yakından görüntüsü ----
  // Perdenin görüntüdeki bölümü çerçeveyle işaretli; sütuna kesik çizgiler.
  const cerceveYari = Math.min(Math.max(aralikMercek * desenOlcek / 2, 9), enBuyukYari);
  const mercek = { x: perdeX - 10, y: tezgahOrta - cerceveYari, g: 18, y2: 2 * cerceveYari };
  yuvarlak(ctx, mercek.x, mercek.y, mercek.g, mercek.y2, 3); ctx.strokeStyle = alfaRenk(isaretci, 0.9); ctx.lineWidth = 1.5; ctx.stroke();
  const baglar = () => {
    ctx.beginPath();
    ctx.moveTo(mercek.x + mercek.g, mercek.y); ctx.lineTo(serit.x, serit.y);
    ctx.moveTo(mercek.x + mercek.g, mercek.y + mercek.y2); ctx.lineTo(serit.x, serit.y + serit.y2);
  };
  ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
  ctx.save(); kutuYolu(); ctx.clip(); baglar(); ctx.strokeStyle = alfaRenk(odaParca, 0.8); ctx.stroke(); ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.rect(-10, -10, w + 20, h + 20); ctx.roundRect(kutu.x, kutu.y, kutu.g, kutu.y2, 12); ctx.clip("evenodd");
  baglar(); ctx.strokeStyle = alfaRenk(ikincil, 0.8); ctx.stroke(); ctx.restore();
  ctx.setLineDash([]);

  yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.fillStyle = oda; ctx.fill();
  if (yanik && parlaklik > 0) {
    ctx.save(); yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.clip();
    for (let y = serit.y; y < serit.y + serit.y2; y += 1) {
      const mm = (seritOrta - (y + 0.5)) / nmBasi;
      const duzey = gorunenDuzey(s.siddet(mm * MM)) * parlaklik;
      if (duzey > 0.02) { ctx.fillStyle = isik(duzey); ctx.fillRect(serit.x, y, serit.g, 1); }
    }
    ctx.restore();
  }
  yuvarlak(ctx, serit.x, serit.y, serit.g, serit.y2, 6); ctx.strokeStyle = kenar; ctx.lineWidth = 2; ctx.stroke();

  // Milimetrik cetvel: sıfırı merkezî aydınlık saçakta; etiketler en az 40, çentikler en az 6 nokta aralıklı.
  const cetvelX = serit.x + serit.g;
  const etiketAdimi = [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find((x) => x * nmBasi >= 40) ?? 100;
  const centikAdimi = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50].find((x) => { const o = etiketAdimi / x; return x * nmBasi >= 6 && Math.abs(o - Math.round(o)) < 1e-6; }) ?? etiketAdimi;
  const centikSayisi = Math.floor(aralikMercek / 2 / centikAdimi + 1e-9);
  ctx.beginPath(); ctx.moveTo(cetvelX, serit.y); ctx.lineTo(cetvelX, serit.y + serit.y2);
  const etiketler = [];
  for (let k = -centikSayisi; k <= centikSayisi; k++) {
    const deger = k * centikAdimi, y = seritOrta - deger * nmBasi, o = deger / etiketAdimi;
    const buyuk = Math.abs(o - Math.round(o)) < 1e-6;
    ctx.moveTo(cetvelX, y); ctx.lineTo(cetvelX + (buyuk ? 14 : 7), y);
    if (buyuk) etiketler.push([sayiTR(Math.abs(deger), 1), y]);
  }
  ctx.strokeStyle = ikincil; ctx.lineWidth = 1.5; ctx.stroke();
  for (const [m, y] of etiketler) yaz(ctx, m, cetvelX + 18, y, ikincil, { hiza: "left" });
  yaz(ctx, "mm", cetvelX + 18, birimUst, ikincil, { hiza: "left", taban: "top" });

  // Ölçüm: alttaki ilk karanlık saçaktan üsttekine ok; karanlık saçaklardan cetvele çizgi.
  if (yanik && cetvelIlerleme > 0) {
    const yari = merkezMM / 2 * nmBasi;
    const y0 = seritOrta + yari, y1 = seritOrta - yari, yBitis = y0 + (y1 - y0) * cetvelIlerleme;
    const seviyeler = cetvelIlerleme >= 1 ? [y0, y1] : [y0];
    ctx.beginPath();
    for (const lv of seviyeler) { ctx.moveTo(serit.x + 4, lv); ctx.lineTo(serit.x + serit.g, lv); }
    ctx.strokeStyle = alfaRenk(isaretci, 0.8); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath();
    for (const lv of seviyeler) { ctx.moveTo(serit.x + serit.g, lv); ctx.lineTo(cetvelX + 14, lv); }
    ctx.strokeStyle = vurgu; ctx.lineWidth = 2.5; ctx.stroke();
    // Ok parlak merkezî saçağın üstünden geçer: altında koyu bir kenar var, seçilsin.
    const okX = serit.x + serit.g / 2 + serit.g * 0.18;
    const kenarOk = (x0, y0_, x1, y1_) => {
      const dx = x1 - x0, dy = y1_ - y0_, uz = Math.max(Math.hypot(dx, dy), 0.0001), ux = dx / uz, uy = dy / uz;
      const bas = Math.min(4.5 * 3, uz * 0.6), yr = 2.6 * 3 * bas / (4.5 * 3);
      const bx = x1 - ux * bas, by = y1_ - uy * bas;
      ctx.beginPath(); ctx.moveTo(x0, y0_); ctx.lineTo(bx, by);
      ctx.strokeStyle = alfaRenk(oda, 0.7); ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.stroke(); ctx.lineCap = "butt";
      ctx.beginPath(); ctx.moveTo(x1, y1_); ctx.lineTo(bx - uy * yr, by + ux * yr); ctx.lineTo(bx + uy * yr, by - ux * yr); ctx.closePath();
      ctx.lineWidth = 3; ctx.stroke();
    };
    if (cetvelIlerleme >= 1) {
      const orta = seritOrta;
      kenarOk(okX, orta, okX, y0); kenarOk(okX, orta, okX, y1);
      ok(ctx, okX, orta, okX, y0, isaretci, 3);
      ok(ctx, okX, orta, okX, y1, isaretci, 3);
      // Simge koyu bir zemin üstünde (merkezî saçak parlak).
      const sg = olcMetin(ctx, "2Δ*x*", 24, false), kutuG = sg + 8, kutuY = 24 + 4;
      ctx.fillStyle = alfaRenk(oda, 0.75);
      yuvarlak(ctx, okX - 8 - sg - 4 - 0, orta - kutuY / 2, kutuG, kutuY, 6); ctx.fill();
      yaz(ctx, "2Δ*x*", okX - 8 - sg - 4 + kutuG / 2, orta, isaretci, { boyut: 24 });
    } else if (Math.abs(yBitis - y0) > 2) {
      kenarOk(okX, y0, okX, yBitis);
      ok(ctx, okX, y0, okX, yBitis, isaretci, 3);
    }
  }

  // Gösterge: cetvelden okunan merkezî aydınlık saçağın genişliği (tablodaki değer). Ölçüm bitmeden "—", bitti ama yazılmadıysa "…".
  const okunan = goster?.centralFringeWidth;
  const degerMetni = !olculdu ? "—" : (Number.isFinite(okunan) ? nicelik(okunan, "mm", tanim.olculen[0].ondalik) : "…");
  yuvarlak(ctx, okumaKutu.x, okumaKutu.y, okumaKutu.g, okumaKutu.y2, 10); ctx.fillStyle = yuzey; ctx.fill();
  ctx.strokeStyle = olculdu ? vurgu : kenar; ctx.lineWidth = olculdu ? 3 : 2; ctx.stroke();
  yaz(ctx, "2Δ*x* = " + degerMetni, okumaKutu.x + okumaKutu.g / 2, okumaKutu.y + okumaKutu.y2 / 2, Number.isFinite(okunan) ? vurgu : ikincil, { boyut: 24, kalin: true });
  if (baslikGoster) yaz(ctx, baslik, sutun.x, okumaKutu.y + okumaKutu.y2 + 10, ikincil, { hiza: "left", taban: "top" });
  ctx.restore();
}
