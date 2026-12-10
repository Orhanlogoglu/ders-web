// Deney modunun saf mantığı (DOM yok). Swift karşılığı: FizikKit/Simulations/Experiment.swift
// (ExperimentParameter, MeasuredQuantity, AxisTransform, GraphSuggestion, ExperimentDescriptor, ExperimentSession,
// LinearFit, SeededGenerator, UnitExpression, etiket/birim yardımcıları) ve ExperimentRegistry.problems.
//
// Tanım (deneyler/<kimlik>.js içinde `export const tanim`):
//   { id, baslik, konular:[], parametreler:[{id, ad, simge:"*L*", birim:"m", aralik:[min,max], adim, varsayilan, secenekler:[], secenekNotlari:[]}],
//     olculen:[{id, ad, simge, birim, ondalik, bagilHata=0.02}],
//     grafikler:[{x, y, xDonusum="kimlik", yDonusum="kimlik", orijin=false}],   // dönüşüm: kimlik|kare|karekok|ters|tersKare
//     sorular:[{tahmin, dene, acikla}], formuller:[] }

// ---- Parametre ----

/** Aralığa sıkıştırılmış ve adıma oturtulmuş değer (Swift ExperimentParameter.snapped). */
export function oturt(p, deger) {
  const [alt, ust] = p.aralik;
  const sik = Math.min(Math.max(deger, alt), ust);
  if (!(p.adim > 0)) return sik;
  const adim = yuvarla((sik - alt) / p.adim);
  return Math.min(alt + adim * p.adim, ust);
}

/** Swift `.rounded()` (sıfırdan uzağa). */
export const yuvarla = (x) => Math.sign(x) * Math.round(Math.abs(x));

/** Gösterilecek ondalık basamak: adımdan (0,5 → 1; 0,05 → 2; 1 → 0). */
export function parametreOndalik(p) {
  if (!(p.adim > 0 && p.adim < 1)) return 0;
  let basamak = 0, s = p.adim;
  while (basamak < 4 && Math.abs(s - yuvarla(s)) > 1e-9) { s *= 10; basamak++; }
  return basamak;
}

export const varsayilanAyar = (tanim) => Object.fromEntries(tanim.parametreler.map((p) => [p.id, p.varsayilan]));

/** Ayar sözlüğü → aralığa sıkıştırılmış, eksik ya da sonlu olmayan değer varsayılan (deneylerin Setup(_:) başlatıcısı). */
export function ayarSik(tanim, ayar = {}) {
  const r = {};
  for (const p of tanim.parametreler) {
    const ham = ayar[p.id];
    r[p.id] = Number.isFinite(ham) ? Math.min(Math.max(ham, p.aralik[0]), p.aralik[1]) : p.varsayilan;
  }
  return r;
}

// ---- Eksen dönüşümleri ----

export const DONUSUMLER = ["kimlik", "kare", "karekok", "ters", "tersKare"];

/** Dönüşümü uygular; tanımsız ya da sonsuzsa null. */
export function donustur(donusum, v) {
  let r;
  switch (donusum) {
    case "kare": r = v * v; break;
    case "karekok": if (!(v >= 0)) return null; r = Math.sqrt(v); break;
    case "ters": if (v === 0) return null; r = 1 / v; break;
    case "tersKare": if (v === 0) return null; r = 1 / (v * v); break;
    default: r = v;
  }
  return Number.isFinite(r) ? r : null;
}

/** Eksen etiketinde simgenin dönüşmüş biçimi: "*v*" → "*v*²". */
export function donusumEtiketi(donusum, simge) {
  switch (donusum) {
    case "kare": return `${simge}²`;
    case "karekok": return `√${simge}`;
    case "ters": return `1/${simge}`;
    case "tersKare": return `1/${simge}²`;
    default: return simge;
  }
}

// ---- Birim cebiri (Swift UnitExpression) ----

const ALT_UST = { "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6 };
const UST_RAKAM = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶" };
const TUREMIS = [
  ["N", { kg: 1, m: 1, s: -2 }],
  ["cd", { lx: 1, m: 2 }],
  ["Ω", { V: 1, A: -1 }],
  ["Pa", { N: 1, m: -2 }],
];
const SIRA = ["N", "T", "mT", "μT", "V", "kg", "m", "s", "A", "K"];

export class Birim {
  constructor(us) {
    this.us = {};
    for (const [k, v] of Object.entries(us)) if (v !== 0) this.us[k] = v;
  }

  /** "m/s²" → m¹ s⁻². Boş metin birimsizdir. Anlaşılmayan biçimde null. */
  static ayristir(metin) {
    const kesik = String(metin).trim();
    if (!kesik) return new Birim({});
    const yarilar = kesik.split("/");
    if (yarilar.length > 2) return null;
    const us = {};
    for (let i = 0; i < yarilar.length; i++) {
      const isaret = i === 0 ? 1 : -1;
      for (const parca of yarilar[i].split("·").map((x) => x.trim()).filter((x) => x !== "")) {
        if (parca === "1" && i === 0) continue;
        let ad = parca, guc = 1;
        const son = [...ad].at(-1);
        if (son && ALT_UST[son]) { guc = ALT_UST[son]; ad = ad.slice(0, -son.length); }
        if (!ad || ![...ad].every((c) => /\p{L}/u.test(c) || c === "°" || c === "Ω")) return null;
        us[ad] = (us[ad] ?? 0) + isaret * guc;
      }
    }
    return new Birim(us);
  }

  /** Bölüm; türetilmiş birimler açılarak ya da toplanarak en sade yazılış seçilir. */
  bol(b) {
    const p = { ...this.us };
    for (const [k, v] of Object.entries(b.us)) p[k] = (p[k] ?? 0) - v;
    const ham = new Birim(p);
    const adaylar = [ham, ham.toplanmis(), ham.acilmis(), ham.acilmis().toplanmis()];
    return adaylar.reduce((en, a) => (a.karmasiklik() < en.karmasiklik() ? a : en));
  }

  karmasiklik() { return Object.values(this.us).reduce((t, v) => t + Math.abs(v), 0); }

  /** N → kg·m·s⁻², cd → lx·m². */
  acilmis() {
    const p = { ...this.us };
    for (const [ad, parcalar] of TUREMIS) {
      const n = p[ad];
      if (n === undefined) continue;
      delete p[ad];
      for (const [k, v] of Object.entries(parcalar)) p[k] = (p[k] ?? 0) + n * v;
    }
    return new Birim(p);
  }

  /** kg·m·s⁻² → N, lx·m² → cd. */
  toplanmis() {
    const p = { ...this.us };
    for (const [ad, parcalar] of TUREMIS) {
      const uyar = Object.entries(parcalar).every(([k, v]) => { const var_ = p[k] ?? 0; return v > 0 ? var_ >= v : var_ <= v; });
      if (!uyar) continue;
      for (const [k, v] of Object.entries(parcalar)) p[k] = (p[k] ?? 0) - v;
      p[ad] = (p[ad] ?? 0) + 1;
    }
    return new Birim(p);
  }

  uslu(n) { return new Birim(Object.fromEntries(Object.entries(this.us).map(([k, v]) => [k, v * n]))); }

  /** "m/s²"; birimsizse boş metin. Pay boşsa "1/s". */
  get metin() {
    const parca = (liste) => liste.map(([ad, p]) => (p === 1 ? ad : ad + (UST_RAKAM[p] ?? `^${p}`))).join("·");
    const sira = (ad) => { const i = SIRA.indexOf(ad); return i < 0 ? SIRA.length : i; };
    const sirali = Object.entries(this.us).sort((a, b) => (sira(a[0]) - sira(b[0])) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    const pay = sirali.filter(([, v]) => v > 0), payda = sirali.filter(([, v]) => v < 0).map(([k, v]) => [k, -v]);
    if (!payda.length) return parca(pay);
    return `${pay.length ? parca(pay) : "1"}/${parca(payda)}`;
  }
}

/** Dönüşmüş eksenin birimi: "m/s" karesi → "m²/s²"; "m" tersi → "1/m". */
export function donusumBirimi(donusum, birim) {
  if (!birim) return "";
  const a = Birim.ayristir(birim);
  if (!a) {
    switch (donusum) {
      case "kare": return `(${birim})²`;
      case "karekok": return `√(${birim})`;
      case "ters": return `1/(${birim})`;
      case "tersKare": return `1/(${birim})²`;
      default: return birim;
    }
  }
  switch (donusum) {
    case "kare": return a.uslu(2).metin;
    case "karekok": return Object.values(a.us).every((v) => v % 2 === 0) ? new Birim(Object.fromEntries(Object.entries(a.us).map(([k, v]) => [k, v / 2]))).metin : `√${birim}`;
    case "ters": return a.uslu(-1).metin;
    case "tersKare": return a.uslu(-2).metin;
    default: return a.metin;
  }
}

function donusumBirimIfadesi(donusum, birim) {
  const a = Birim.ayristir(birim);
  if (!a) return null;
  switch (donusum) {
    case "kare": return a.uslu(2);
    case "karekok":
      return Object.values(a.us).every((v) => v % 2 === 0) ? new Birim(Object.fromEntries(Object.entries(a.us).map(([k, v]) => [k, v / 2]))) : null;
    case "ters": return a.uslu(-1);
    case "tersKare": return a.uslu(-2);
    default: return a;
  }
}

// ---- Etiketler (ExperimentDescriptor eklentileri) ----

export const parametre = (tanim, id) => tanim.parametreler.find((p) => p.id === id);
export const olculen = (tanim, id) => tanim.olculen.find((q) => q.id === id);

/** Parametre ya da ölçülen büyüklüğün simgesi ve birimi. */
export function simgeVeBirim(tanim, anahtar) {
  const p = parametre(tanim, anahtar);
  if (p) return { simge: p.simge || p.ad, birim: p.birim };
  const q = olculen(tanim, anahtar);
  if (q) return { simge: q.simge || q.ad, birim: q.birim };
  return null;
}

/** Tablo sütunu ya da eksen başlığı: "*v*² (m²/s²)"; birimsizse yalnızca simge. */
export function eksenEtiketi(tanim, anahtar, donusum = "kimlik") {
  const sb = simgeVeBirim(tanim, anahtar);
  if (!sb) return anahtar;
  const u = donusumBirimi(donusum, sb.birim), s = donusumEtiketi(donusum, sb.simge);
  return u ? `${s} (${u})` : s;
}

/** Grafiğin kısa adı: "*T*²–*L*". */
export function grafikBasligi(tanim, g) {
  const y = simgeVeBirim(tanim, g.y), x = simgeVeBirim(tanim, g.x);
  return `${y ? donusumEtiketi(g.yDonusum ?? "kimlik", y.simge) : g.y}–${x ? donusumEtiketi(g.xDonusum ?? "kimlik", x.simge) : g.x}`;
}

/** En uygun doğrunun eğiminin birimi: y biriminin x birimine bölümü ("s²/m"). */
export function egimBirimi(tanim, g) {
  const yb = simgeVeBirim(tanim, g.y)?.birim ?? "", xb = simgeVeBirim(tanim, g.x)?.birim ?? "";
  const yd = g.yDonusum ?? "kimlik", xd = g.xDonusum ?? "kimlik";
  const y = donusumBirimIfadesi(yd, yb), x = donusumBirimIfadesi(xd, xb);
  if (y && x) return y.bol(x).metin;
  const ys = donusumBirimi(yd, yb), xs = donusumBirimi(xd, xb);
  return xs ? `(${ys || "1"})/(${xs})` : ys;
}

/** Tablo sütunları: değeri ölçümler arasında değişen parametreler (hiçbiri değişmiyorsa ilk parametre), sonra ölçülenler. */
export function tabloSutunlari(tanim, olcumler) {
  const degisen = tanim.parametreler.filter((p) => new Set(olcumler.map((o) => o.ayar[p.id]).filter((v) => v !== undefined)).size > 1).map((p) => p.id);
  const gosterilen = degisen.length ? degisen : tanim.parametreler.slice(0, 1).map((p) => p.id);
  return [...gosterilen, ...tanim.olculen.map((q) => q.id)];
}

/** Bir değerin tablodaki ondalık basamağı. */
export function ondalik(tanim, anahtar) {
  const p = parametre(tanim, anahtar);
  if (p) return parametreOndalik(p);
  return olculen(tanim, anahtar)?.ondalik ?? 2;
}

/** Tanımdaki yapısal sorunlar (boşsa tanım geçerli). */
export function tanimSorunlari(tanim) {
  const r = [];
  if (!tanim.id || !tanim.baslik) r.push("Kimlik ya da başlık boş.");
  if (!tanim.parametreler.length) r.push("Değiştirilebilir parametre yok.");
  if (!tanim.olculen.length) r.push("Ölçülen büyüklük yok.");
  const anahtarlar = [...tanim.parametreler.map((p) => p.id), ...tanim.olculen.map((q) => q.id)];
  if (new Set(anahtarlar).size !== anahtarlar.length) r.push("Parametre ve ölçülen büyüklük kimlikleri tekrarlanıyor.");
  for (const p of tanim.parametreler) {
    if (!(p.aralik[0] < p.aralik[1])) r.push(`‘${p.id}’: aralık boş.`);
    if (!(p.adim > 0)) r.push(`‘${p.id}’: adım sıfırdan büyük olmalı.`);
    if (!(p.varsayilan >= p.aralik[0] && p.varsayilan <= p.aralik[1])) r.push(`‘${p.id}’: varsayılan değer aralık dışında.`);
    const n = p.secenekler?.length ?? 0;
    if (n && (p.aralik[0] !== 0 || p.aralik[1] !== n - 1 || p.adim !== 1)) r.push(`‘${p.id}’: seçenekli parametrenin aralığı 0…${n - 1}, adımı 1 olmalı.`);
  }
  for (const q of tanim.olculen) if (q.ondalik < 0 || (q.bagilHata ?? 0.02) < 0 || (q.bagilHata ?? 0.02) > 0.2) r.push(`‘${q.id}’: ondalık basamak ya da bağıl hata geçersiz.`);
  const bilinen = new Set(anahtarlar);
  for (const g of tanim.grafikler) if (!bilinen.has(g.x) || !bilinen.has(g.y)) r.push(`Grafik ekseni tanımsız: ${g.x}–${g.y}.`);
  if (!tanim.grafikler.length) r.push("Önerilen grafik yok.");
  if (tanim.sorular.length < 3 || tanim.sorular.length > 5) r.push(`Sınıfta sorulacak soru sayısı 3–5 olmalı (şu an ${tanim.sorular.length}).`);
  return r;
}

/** Deney modülünün sorunları: tanım + her parametrenin alt/varsayılan/üst değerinde ölçüm sonlu mu, süre 0–8 s, türetme tutarlı mı. */
export function deneySorunlari(modul) {
  const { tanim } = modul;
  const r = tanimSorunlari(tanim);
  const durumlar = [varsayilanAyar(tanim)];
  for (const p of tanim.parametreler) for (const v of p.aralik) durumlar.push({ ...varsayilanAyar(tanim), [p.id]: v });
  for (const ayar of durumlar) {
    const sure = modul.sure?.(ayar) ?? 0;
    if (!(Number.isFinite(sure) && sure >= 0 && sure <= 8)) r.push(`Canlandırma süresi 0–8 s olmalı (${sure}).`);
    const degerler = modul.olc(ayar);
    const nerede = Object.entries(ayar).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${k}=${v}`).join(", ");
    for (const q of tanim.olculen) if (!Number.isFinite(degerler[q.id])) r.push(`‘${q.id}’ ölçülemedi (${nerede}).`);
    const turemis = modul.turet ? modul.turet(degerler, ayar) : degerler;
    for (const q of tanim.olculen) {
      const tam = degerler[q.id];
      if (!Number.isFinite(tam)) continue;
      const baska = turemis[q.id] ?? NaN;
      if (!(Math.abs(baska - tam) <= 1e-6 * Math.max(1, Math.abs(tam)))) r.push(`‘${q.id}’ türetilince değişiyor: ${tam} → ${baska} (${nerede}).`);
    }
  }
  return r;
}

// ---- En küçük kareler (Swift LinearFit) ----

/** y = eğim·x + kesişim. noktalar: [{x, y}]. En az iki farklı x gerekir; yoksa null. R²: belirtme katsayısı. */
export function enKucukKareler(noktalar, orijindenGecen = false) {
  const n = noktalar.length;
  if (n < 2 || new Set(noktalar.map((p) => p.x)).size < 2) return null;
  const sx = noktalar.reduce((t, p) => t + p.x, 0), sy = noktalar.reduce((t, p) => t + p.y, 0);
  const sxx = noktalar.reduce((t, p) => t + p.x * p.x, 0), sxy = noktalar.reduce((t, p) => t + p.x * p.y, 0);
  let egim, kesisim;
  if (orijindenGecen) {
    if (!(sxx > 0)) return null;
    egim = sxy / sxx; kesisim = 0;
  } else {
    const d = n * sxx - sx * sx;
    if (d === 0) return null;
    egim = (n * sxy - sx * sy) / d;
    kesisim = (sy - egim * sx) / n;
  }
  const ort = sy / n;
  const toplam = noktalar.reduce((t, p) => t + (p.y - ort) ** 2, 0);
  const artik = noktalar.reduce((t, p) => t + (p.y - (egim * p.x + kesisim)) ** 2, 0);
  const r2 = toplam === 0 ? (artik === 0 ? 1 : 0) : 1 - artik / toplam;
  return { egim, kesisim, r2, y: (x) => egim * x + kesisim };
}

// ---- Tekrarlanabilir rastgele sayılar (Swift SeededGenerator: SplitMix64 + Box–Muller) ----

const M64 = (1n << 64n) - 1n;

export class TohumluUretec {
  constructor(tohum) { this.durum = BigInt(tohum) & M64; }

  /** 64 bit işaretsiz sonraki sayı (BigInt). */
  sonraki() {
    this.durum = (this.durum + 0x9E3779B97F4A7C15n) & M64;
    let z = this.durum;
    z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & M64;
    z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & M64;
    return z ^ (z >> 31n);
  }

  /** Swift `Double.random(in: alt..<ust, using:)`: düşük 53 bit / 2⁵³. */
  rastgele(alt, ust) {
    const birim = Number(this.sonraki() & ((1n << 53n) - 1n)) / 9007199254740992;
    return (ust - alt) * birim + alt;
  }

  /** Standart normal dağılım (Box–Muller; Swift ile aynı sıra: önce u1, sonra u2). */
  gauss() {
    const u1 = this.rastgele(Number.EPSILON, 1);
    const u2 = this.rastgele(0, 1);
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  }
}

// ---- Oturum (Swift ExperimentSession) ----

export class Oturum {
  /** @param tanim deney tanımı; @param tohum ölçüm hatası dizisinin tohumu (verilmezse rastgele). */
  constructor(tanim, tohum = rastgeleTohum()) {
    this.tanim = tanim;
    this.ayar = varsayilanAyar(tanim);
    this.olcumler = [];
    this.olcumHatasi = false;
    this.uretec = new TohumluUretec(tohum);
    this.sonrakiNo = 1;
  }

  /** Parametreyi ayarlar (aralığa sıkıştırır, adıma oturtur). Bilinmeyen anahtar yok sayılır. */
  ata(id, deger) {
    const p = parametre(this.tanim, id);
    if (p) this.ayar[id] = oturt(p, deger);
  }

  /**
   * Ölçüm alır ve tabloya ekler. olc: ayar → hatasız değerler; turet(degerler, ayar): türetilmiş büyüklükler
   * (hatalı ve yuvarlanmış doğrudan ölçümlerden yeniden hesaplanır).
   */
  kaydet(olc, turet = null) {
    const tam = olc({ ...this.ayar });
    const degerler = {};
    for (const q of this.tanim.olculen) {
      let v = tam[q.id];
      if (!Number.isFinite(v)) continue;
      const bagil = q.bagilHata ?? 0.02;
      if (this.olcumHatasi && bagil > 0) v *= 1 + bagil * this.uretec.gauss();
      degerler[q.id] = yuvarlaBasamak(v, q.ondalik);
    }
    if (turet) {
      const t = turet({ ...degerler }, { ...this.ayar });
      for (const q of this.tanim.olculen) {
        const v = t[q.id];
        if (!Number.isFinite(v)) continue;
        degerler[q.id] = yuvarlaBasamak(v, q.ondalik);
      }
    }
    const satir = { id: this.sonrakiNo++, ayar: { ...this.ayar }, degerler };
    this.olcumler.push(satir);
    return satir;
  }

  /** Bir deney modülüyle ölçüm: olc, sonra turet. */
  kaydetModulle(modul) { return this.kaydet(modul.olc, modul.turet ?? null); }

  sil(id) { this.olcumler = this.olcumler.filter((o) => o.id !== id); }
  temizle() { this.olcumler = []; }

  /** Satırın değeri: ölçülen ya da parametre. */
  deger(satir, anahtar) { return satir.degerler[anahtar] ?? satir.ayar[anahtar]; }

  /** Grafiğin noktaları (dönüşümler uygulanmış). Değeri olmayan ya da dönüşmeyen satır atlanır. */
  noktalar(g) {
    const r = [];
    for (const s of this.olcumler) {
      const hx = this.deger(s, g.x), hy = this.deger(s, g.y);
      if (hx === undefined || hy === undefined) continue;
      const x = donustur(g.xDonusum ?? "kimlik", hx), y = donustur(g.yDonusum ?? "kimlik", hy);
      if (x === null || y === null) continue;
      r.push({ x, y });
    }
    return r;
  }

  enUygun(g) { return enKucukKareler(this.noktalar(g), !!g.orijin); }
}

export function yuvarlaBasamak(deger, basamak) {
  const olcek = 10 ** basamak;
  return yuvarla(deger * olcek) / olcek;
}

export function rastgeleTohum() {
  const a = new Uint32Array(2);
  crypto.getRandomValues(a);
  return (BigInt(a[0]) << 32n | BigInt(a[1])) | 1n;
}
