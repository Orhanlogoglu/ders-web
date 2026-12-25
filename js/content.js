// İçerik yükleme: iPad uygulamasıyla aynı JSON dosyaları (FizikDers/Content) okunur.
// İçerik klasörü sayfadaki <meta name="icerik"> ile verilir (geliştirmede depodaki Content, yayında icerik/).
import { DERS_RENKLERI } from "./giris/tema.js";

const meta = document.querySelector('meta[name="icerik"]')?.content ?? "../FizikDers/Content/";
export const ICERIK = new URL(meta, document.baseURI);

const onbellek = new Map();
async function getir(yol) {
  if (!onbellek.has(yol)) {
    onbellek.set(
      yol,
      fetch(new URL(yol, ICERIK)).then((r) => {
        if (!r.ok) throw new Error(`${yol}: ${r.status}`);
        return r.json();
      })
    );
  }
  return onbellek.get(yol);
}

// Dersler ekranındaki sıra: Matematik, Fizik, Kimya, Biyoloji (SubjectStyle.homeOrder); renkler iPad'deki ders renkleri.
export const DERSLER = [
  { id: "matematik", ad: "Matematik", onek: "m", renk: DERS_RENKLERI.matematik },
  { id: "fizik", ad: "Fizik", onek: "g", renk: DERS_RENKLERI.fizik },
  { id: "kimya", ad: "Kimya", onek: "k", renk: DERS_RENKLERI.kimya },
  { id: "biyoloji", ad: "Biyoloji", onek: "b", renk: DERS_RENKLERI.biyoloji },
];

export const ders = (id) => DERSLER.find((d) => d.id === id);
export const dersOfSinif = (sinifId) => DERSLER.find((d) => d.onek === sinifId[0]);

// 12. sınıf: önce Maarif üniteleri (g12-maarif), altında 2018 üniteleri (`eski`). İki programda da olan konu (sharedTopicId)
// yeniden yazılmaz; 2018 konusunun dosyası, ilerlemesi ve soruları kullanılır.
const BIRLESIK = { "g12-dalga-mekanigi-dalgalarda-kirinim-girisim": "Su Dalgalarında ve Işıkta Kırınım, Girişim" };
let _mufredat = null;
export const mufredat = () => (_mufredat ??= getir("curriculum.json").then((m) => {
  const yeni = m.grades.find((g) => g.id === "g12-maarif"), eski = m.grades.find((g) => g.id === "g12");
  if (!yeni || !eski) return m;
  // Aynı ders listede bir kez görünür (kullanıcı, 2026-12-25): aynı dosyayı açan Maarif konuları tek satır olur,
  // 2018 ünitelerinde yalnızca Maarif'te karşılığı olmayan konular kalır; konusu kalmayan ünite gösterilmez.
  const ortak = new Set(yeni.units.flatMap((u) => u.topics.map((t) => t.sharedTopicId).filter(Boolean)));
  const birlestir = (konular) => {
    const g = new Map();
    for (const t of konular) {
      const id = t.sharedTopicId ?? t.id, var_ = g.get(id);
      if (var_) { var_.title = BIRLESIK[id] ?? var_.title; delete var_.sharedSlide; var_.outcomeIds = [...new Set([...(var_.outcomeIds ?? []), ...(t.outcomeIds ?? [])])]; }
      else g.set(id, { ...t, id });
    }
    return [...g.values()];
  };
  const units = [
    ...yeni.units.map((u) => ({ ...u, topics: birlestir(u.topics) })),
    ...eski.units.map((u) => ({ ...u, eski: true, topics: u.topics.filter((t) => !ortak.has(t.id)) })).filter((u) => u.topics.length),
  ];
  return { ...m, grades: m.grades.filter((g) => g !== yeni).map((g) => (g === eski ? { ...eski, program: "maarif", units } : g)) };
}));
/** Sınıf kartında sayılan üniteler (2018 programının üniteleri hariç). */
export const anaUniteler = (sinif) => sinif.units.filter((u) => !u.eski);
// Alt başlıklar (yalnız web): web/altkonular.json, konu → [{ alt, ad, ilkSlayt, sonSlayt }]; sorularda `alt:<kimlik>` etiketi.
let _alt = null;
export const altkonular = () => (_alt ??= fetch(new URL("../altkonular.json", import.meta.url)).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
/** Slaytın alt başlığı ({alt, ad}) ya da null. */
export const slaytAlti = (altlar, indeks) => (altlar ?? []).find((x) => indeks >= x.ilkSlayt && indeks <= x.sonSlayt) ?? null;
/** Konunun alt başlıkları, sırayla, tekrarsız: [{alt, ad}]. */
export const altListesi = (altlar) => { const g = new Set(); return (altlar ?? []).filter((x) => !g.has(x.alt) && g.add(x.alt)).map(({ alt, ad }) => ({ alt, ad })); };
export const altEtiketi = (q) => (q.tags ?? []).find((t) => t.startsWith("alt:"))?.slice(4);
// Ortak konuların soru dosyası 2018 ünitesinin klasöründedir: banka adı → klasör.
const ORTAK_KLASOR = new Map();
export const bankaKlasoru = (bankaUnitesi, ad) => ORTAK_KLASOR.get(`${bankaUnitesi}/${ad}`) ?? bankaUnitesi;
export const dizin = async () => {
  const [d, m] = await Promise.all([fetch(new URL("../dizin.json", import.meta.url)).then((r) => r.json()), mufredat()]);
  for (const g of m.grades) for (const u of g.units) for (const t of u.topics ?? []) {
    if (!t.sharedTopicId) continue;
    const klasor = Object.keys(d.banka).find((k) => k !== u.id && !ORTAK_KLASOR.has(`${k}/${t.id}`) && d.banka[k][t.id]);
    if (!klasor) continue;
    ORTAK_KLASOR.set(`${u.id}/${t.id}`, klasor);
    (d.banka[u.id] ??= {})[t.id] = d.banka[klasor][t.id];
    delete d.banka[klasor][t.id]; // 2018 ünitesinin bankasında yalnız kendi konuları kalır
  }
  return d;
};
// Yalnızca web'de olan ek slaytlar (iPad henüz bilmeyen sahneler): web/ek/<konuKimliği>.json, { ek: [{ sonra: "slayt başlığı", slayt }] }.
// iPad bu sahneyi alınca slayt ortak içeriğe taşınır ve ek dosyası silinir.
const konuOnbellek = new Map();
export const konu = (id) => {
  if (!konuOnbellek.has(id)) {
    konuOnbellek.set(id, (async () => {
      const [t, ek] = await Promise.all([
        getir(`topics/${id}.json`),
        fetch(new URL(`../ek/${id}.json`, import.meta.url)).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      if (!ek?.ek?.length) return t;
      const slides = [...t.slides];
      for (const { sonra, slayt } of ek.ek) {
        const i = slides.findIndex((s) => s.title === sonra);
        slides.splice(i < 0 ? slides.length : i + 1, 0, slayt);
      }
      return { ...t, slides };
    })());
  }
  return konuOnbellek.get(id);
};
/** Soru bankası dosyası: konu kimliği ya da "karma" (ünite karma testi). */
// Yalnız web'de olan ek soru biçimleri (doğru-yanlış, açık uçlu): web/sorular-ek/<konu>.json → { konu, sorular: [...] }.
// `ifadeler` taşıyan doğru-yanlış grubu, ortak `story` ile tek tek ifadelere açılır (kimlik: <grup>.<n>).
const _ek = new Map();
export function ekSorular(ad) {
  if (!_ek.has(ad)) {
    _ek.set(ad, (async () => {
      let d;
      try { const r = await fetch(new URL(`../sorular-ek/${ad}.json`, import.meta.url)); if (!r.ok) return []; d = await r.json(); } catch { return []; }
      const out = [];
      for (const x of d.sorular ?? []) {
        if (x.bicim === "dogruYanlis" && Array.isArray(x.ifadeler)) x.ifadeler.forEach((e, k) => out.push({ ...x, id: `${x.id}.${k + 1}`, ifade: e.ifade, dogru: e.dogru, gerekce: e.gerekce, ifadeler: undefined, grup: x.id }));
        else out.push(x);
      }
      return out;
    })());
  }
  return _ek.get(ad);
}
export const soruDosyasi = (bankaUnitesi, ad) => getir(`questions/${bankaKlasoru(bankaUnitesi, ad)}/${ad}.json`);
/** Ekranda görünen banka soruları: doğrulanmış, zenginleştirme ve program dışı olmayanlar (QuestionBankBrowse.isVisible). */
export const gorunur = (q) => q.verified && !q.enrichment && !q.beyondProgram;
/** Müfredat ünitesinin banka klasörü; 12. sınıf fen lisesi üniteleri Anadolu bankasını kullanır (bankUnitId). */
export function bankaUnitesi(uniteId, mevcut) {
  if (mevcut[uniteId]) return uniteId;
  if (uniteId.startsWith("g12-fen-")) { const o = "g12-" + uniteId.slice(8); if (mevcut[o]) return o; }
  return null;
}
export const gorsel = (ad) => new URL(`assets/${ad}`, ICERIK).href;

export async function siniflar(dersId) {
  const m = await mufredat();
  const d = ders(dersId);
  // Okul türü varsayılanı Anadolu lisesi (iPad: SchoolType.default): fen lisesi sınıfı (g12-fen) listelenmez.
  return m.grades.filter((g) => g.id[0] === d.onek && (!g.schoolType || g.schoolType === "anadolu-lisesi"));
}

/** Konunun sınıfı, ünitesi ve müfredattaki kaydı (alan rengi ve simgesi ünitedendir). */
let _sonUnite = null;
export const sonUniteYaz = (id) => { _sonUnite = id; };
export async function konuKonumu(konuId) {
  const m = await mufredat();
  // Ortak konu iki ünitede birden bulunur: son açılan ünite önceliklidir (geri düğmesi oraya döner).
  for (const sinif of m.grades) for (const unite of sinif.units) {
    const giris = unite.id === _sonUnite && (unite.topics ?? []).find((t) => t.id === konuId);
    if (giris) return { sinif, unite, giris };
  }
  for (const sinif of m.grades) for (const unite of sinif.units) {
    const giris = (unite.topics ?? []).find((t) => t.id === konuId);
    if (giris) return { sinif, unite, giris };
  }
  return null;
}

// Görsel kaynak satırı (Credits.swift attributionLine): "Yazar · Lisans · Site · değiştirildi"; kendi çizimimizde yok.
const LISANS = {
  "public-domain": "Kamu malı", "CC0-1.0": "CC0", unsplash: "Unsplash Lisansı", pexels: "Pexels Lisansı", pixabay: "Pixabay Lisansı",
};
const SITELER = [["commons.wikimedia.org", "Wikimedia Commons"], ["wikipedia.org", "Wikipedia"], ["nasa.gov", "NASA"], ["esa.int", "ESA"],
  ["noaa.gov", "NOAA"], ["usgs.gov", "USGS"], ["cern.ch", "CERN"], ["unsplash.com", "Unsplash"], ["pexels.com", "Pexels"],
  ["pixabay.com", "Pixabay"], ["flickr.com", "Flickr"]];
const lisansAdi = (l) => LISANS[l] ?? l.replace(/^CC-BY-SA-/, "CC BY-SA ").replace(/^CC-BY-/, "CC BY ").replace("-DE", " DE").replace("-IGO", " IGO");
function siteAdi(adres) {
  try {
    const h = new URL(adres).hostname.toLowerCase().replace(/^www\./, "");
    return SITELER.find(([k]) => h === k || h.endsWith("." + k))?.[1] ?? h;
  } catch { return null; }
}
let _kaynaklar;
export async function kaynakSatiri(ad) {
  _kaynaklar ??= getir("credits.json").then((d) => new Map(d.images.map((i) => [i.file, i]))).catch(() => new Map());
  const k = (await _kaynaklar).get(ad);
  if (!k || k.license === "own") return null;
  const parcalar = [];
  if (k.author) parcalar.push(k.author);
  parcalar.push(lisansAdi(k.license));
  if (!["unsplash", "pexels", "pixabay"].includes(k.license) && k.source && siteAdi(k.source)) parcalar.push(siteAdi(k.source));
  if (k.changes) parcalar.push("değiştirildi");
  return parcalar.join(" · ");
}
