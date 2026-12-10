// Fotoelektrik olay: photoelectric deneyi (12.5.3.2 c, 12.5.3.3, 12.5.3.4; fen lisesinde aynı kazanımlar).
// Birebir taşıma: FizikKit/Simulations/Photoelectric/PhotoelectricExperiment.swift (model, tanım, sınıf soruları, state, derive) ve
// FizikDers/Simulations/Photoelectric/PhotoelectricScene.swift (fotosel düzeneği, ölçerler, tayf göstergesi).
// Fizik: E = h·f (h = 1240/3000 = 0,41333 eV / 10¹⁴ Hz); elektron yalnızca h·f > W₀ ise sökülür; Eₖ,ₘₐₖₛ = h·f − W₀ = e·Vₛ.
// Akım: V ≥ 0'da doyma akımı (0,2 mA × şiddet), ters gerilimde I = I_doyma·(1 − |V|/Vₛ), |V| ≥ Vₛ'de 0.
// Birimler tablonun birimleridir: frekans 10¹⁴ Hz, enerji eV, gerilim V, akım mA, ışık şiddeti göreli birim.
// Ölçüm hatası yalnızca voltmetrede (Vₛ) ve ampermetrede (I); Eₖ,ₘₐₖₛ = e·Vₛ öğrencinin hesabıdır (turet, hata 0).
// "Ölçüm al" 4,5 s: ışık açılır, gerilim −Vₛ'ye gider (akım sıfır), ayarlanan değere döner, ampermetre akımı gösterir.
import { RENK, alfaRenk, sayiTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { gorunurRenk } from "./doubleSlit.js";

const NS = " ";   // dar bölünmez boşluk (değer ile birim arası)

const METALLER = [
  { ad: "Potasyum", esik: 2.3 }, { ad: "Kalsiyum", esik: 2.9 },
  { ad: "Magnezyum", esik: 3.7 }, { ad: "Çinko", esik: 4.3 },
];
const HC = 1240, ISIK_HIZI = 3000, PLANCK = HC / ISIK_HIZI;   // PLANCK: 10¹⁴ Hz başına eV
const DOYMA_BASINA = 0.2, ESIK_PAYI = 1e-9;
const T = { foton: 0.4, aramaBas: 1.2, aramaSon: 2.1, bekleSon: 2.8, donusSon: 3.3, son: 4.5 };
const SURE = T.son;
const FOTON_HIZI = 2.5, KUTLE = 0.5, ADIM = 1 / 120;
const GORUNUR_SINIR = 380;

export const tanim = {
  id: "photoelectric",
  baslik: "Fotoelektrik olay",
  konular: ["g12-modern-fizik-fotoelektrik-olayi", "g12-fen-modern-fizik-fotoelektrik-olayi"],
  parametreler: [
    { id: "frequency", ad: "Frekans", simge: "*f*", birim: `10¹⁴${NS}Hz`, aralik: [4, 15], adim: 0.1, varsayilan: 7.5 },
    { id: "intensity", ad: "Işık şiddeti", simge: "", birim: "birim", aralik: [1, 10], adim: 1, varsayilan: 5 },
    { id: "metal", ad: "Metal", simge: "", birim: "", aralik: [0, 3], adim: 1, varsayilan: 0, secenekler: METALLER.map((m) => m.ad) },
    { id: "voltage", ad: "Gerilim", simge: "*V*", birim: "V", aralik: [-4, 4], adim: 0.1, varsayilan: 1 },
  ],
  // Ölçüm hatası yalnızca voltmetre (durdurma gerilimi) ve ampermetrede (akım); Eₖ,ₘₐₖₛ = e·Vₛ türetilir.
  olculen: [
    { id: "stoppingVoltage", ad: "Durdurma gerilimi", simge: "*V*ₛ", birim: "V", ondalik: 2, bagilHata: 0.02 },
    { id: "maxKineticEnergy", ad: "Maksimum kinetik enerji", simge: "*E*ₖ,ₘₐₖₛ", birim: "eV", ondalik: 2, bagilHata: 0 },
    { id: "current", ad: "Akım", simge: "*I*", birim: "mA", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    // Eğim h ≈ 0,413 eV / 10¹⁴ Hz; frekans eksenini eşik frekansında keser.
    { x: "frequency", y: "maxKineticEnergy" },
    // Ters gerilimde azalan, V ≥ 0'da doyma akımında sabit (doğru değil).
    { x: "voltage", y: "current" },
    // Başlangıçtan geçen doğru: doyma akımı ışık şiddetiyle doğru orantılı.
    { x: "intensity", y: "current", orijin: true },
  ],
  sorular: [
    {
      tahmin: `Işığın şiddetini artırırsak sökülen elektronların maksimum kinetik enerjisi ve devreden geçen akım nasıl değişir?`,
      dene: `Potasyum katot, *f* = 7,5·10¹⁴${NS}Hz ve gerilim +1${NS}V iken ışık şiddetini 1${NS}birimden 10${NS}birime kadar değiştirerek ölçüm alın. *E*ₖ,ₘₐₖₛ ve *I* sütunlarını karşılaştırın; *I*–ışık şiddeti grafiğini çizin.`,
      acikla: `*E*ₖ,ₘₐₖₛ değişmez, akım ise ışık şiddetiyle doğru orantılı artar: *I*–ışık şiddeti grafiği başlangıç noktasından geçen bir doğrudur. Şiddet artınca saniyede gelen foton sayısı, dolayısıyla sökülen elektron sayısı artar; ama bir fotonun enerjisi (*h*·*f*) aynı kaldığı için elektronların maksimum kinetik enerjisi değişmez.`,
    },
    {
      tahmin: `Potasyum katodu kırmızı ışıkla aydınlatıp ışığın şiddetini en büyük değere çıkarırsak katottan elektron sökülür mü?`,
      dene: `Potasyum katot, *f* = 4,5·10¹⁴${NS}Hz (kırmızı) ve ışık şiddeti 10${NS}birimken ölçüm alın. Sonra şiddeti 1${NS}birime indirip frekansı 6,0·10¹⁴${NS}Hz yaparak yeniden ölçün.`,
      acikla: `Kırmızı ışık en büyük şiddette bile elektron sökmez, akım sıfırdır: bir kırmızı fotonun enerjisi (yaklaşık 1,9${NS}eV) potasyumun eşik enerjisinden (2,3${NS}eV) küçüktür; foton sayısını artırmak bunu değiştirmez. 6,0·10¹⁴${NS}Hz'lik ışığın fotonları (yaklaşık 2,5${NS}eV) eşik enerjisini aştığı için en küçük şiddette bile elektron söker.`,
    },
    {
      tahmin: `Işığın frekansı artınca sökülen elektronların maksimum kinetik enerjisi nasıl değişir? *E*ₖ,ₘₐₖₛ frekansla doğru orantılı mıdır?`,
      dene: `Potasyum katotla *f* = 6,0·10¹⁴${NS}Hz ile 15,0·10¹⁴${NS}Hz arasında birkaç frekansta ölçüm alın; *E*ₖ,ₘₐₖₛ–*f* grafiğini çizin.`,
      acikla: `Noktalar bir doğru üzerindedir ama doğru başlangıç noktasından geçmez: *E*ₖ,ₘₐₖₛ = *h*·*f* − *W*₀ (*W*₀: eşik enerjisi). Eğim Planck sabitidir: frekans 10¹⁴${NS}Hz artınca *E*ₖ,ₘₐₖₛ yaklaşık 0,41${NS}eV artar (*h* ≈ 4,1·10⁻¹⁵${NS}eV·s). Doğrunun frekans eksenini kestiği yer eşik frekansıdır (*f*₀ ≈ 5,6·10¹⁴${NS}Hz); bu frekansın altında elektron sökülmez.`,
    },
    {
      tahmin: `Katodun metalini değiştirirsek *E*ₖ,ₘₐₖₛ–*f* grafiğindeki doğrunun eğimi ve yeri nasıl değişir?`,
      dene: `Potasyum katotla 3–4 farklı frekansta ölçüm alıp *E*ₖ,ₘₐₖₛ–*f* grafiğinin eğimini ve doğrunun frekans eksenini kestiği yeri not edin. Tabloyu temizleyip aynı işlemi çinko katotla (*f* = 11,0·10¹⁴${NS}Hz ve üstü) tekrarlayın.`,
      acikla: `Eğim değişmez: iki doğrunun eğimi de Planck sabitidir, doğrular birbirine paraleldir. Çinkonun eşik enerjisi (4,3${NS}eV) potasyumunkinden (2,3${NS}eV) büyük olduğu için doğrusu sağa kayar; eşik frekansı yaklaşık 5,6·10¹⁴${NS}Hz'ten 10,4·10¹⁴${NS}Hz'e çıkar. Aynı frekansta çinkodan sökülen elektronların *E*ₖ,ₘₐₖₛ değeri 2,0${NS}eV daha küçüktür.`,
    },
    {
      tahmin: `Anodu katoda göre negatif yapıp bu ters gerilimi artırırsak devreden geçen akım nasıl değişir?`,
      dene: `Potasyum katot, *f* = 9,0·10¹⁴${NS}Hz ve ışık şiddeti 5${NS}birimken gerilimi +2${NS}V'tan −2${NS}V'a kadar 0,5${NS}V'luk adımlarla azaltarak ölçüm alın; *I*–*V* grafiğini en uygun doğruyu kapatarak çizin.`,
      acikla: `Gerilim sıfır ya da artıyken sökülen bütün elektronlar anoda ulaşır, akım doyma akımında kalır. Ters gerilim büyüdükçe yavaş elektronlar anoda ulaşamadan geri döner ve akım azalır. Ters gerilim durdurma gerilimine (yaklaşık 1,4${NS}V) eşit olunca en hızlı elektronlar da durur, akım sıfır olur: *e*·*V*ₛ = *E*ₖ,ₘₐₖₛ, yani *E*ₖ,ₘₐₖₛ yaklaşık 1,4${NS}eV'tur.`,
    },
  ],
  formuller: [],
};

// ---- Model (PhotoelectricExperiment) ----
const sinirla = (x, a, b) => Math.min(Math.max(x, a), b);
const kesir = (x) => x - Math.floor(x);

/** Setup(settings): aralığa sıkıştırılır; metal en yakın seçenektir. */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const metalSira = sinirla(Math.round(a.metal), 0, METALLER.length - 1);
  const metal = METALLER[metalSira];
  const f = a.frequency, siddet = a.intensity, v = a.voltage;
  const foton = PLANCK * f;
  const sokulur = foton > metal.esik + ESIK_PAYI;
  const ekk = sokulur ? foton - metal.esik : 0;
  const doyma = sokulur ? DOYMA_BASINA * siddet : 0;
  const s = {
    f, siddet, v, metalSira, metal, foton, dalga: ISIK_HIZI / f, esikFrekansi: metal.esik / PLANCK,
    sokulur, ekk, durdurma: ekk, doyma,
    /** Verilen anot–katot geriliminde akım (mA). */
    akim(gerilim) {
      if (!sokulur || !(s.durdurma > 0)) return 0;
      if (gerilim >= 0) return doyma;
      if (gerilim <= -s.durdurma) return 0;
      return doyma * (1 + gerilim / s.durdurma);
    },
  };
  return s;
}

/** Durdurma gerilimi, Eₖ,ₘₐₖₛ ve ayarlanan gerilimdeki akım. */
export function olc(ayar) {
  const s = kurulum(ayar);
  return { stoppingVoltage: s.durdurma, maxKineticEnergy: s.ekk, current: s.akim(s.v) };
}

/** Eₖ,ₘₐₖₛ = e·Vₛ: tablodaki (hatalı, yuvarlanmış) durdurma geriliminden öğrencinin hesabı. */
export function turet(degerler, _ayar) {
  const sonuc = { ...degerler };
  const vs = degerler.stoppingVoltage;
  if (Number.isFinite(vs)) sonuc.maxKineticEnergy = vs;
  return sonuc;
}

/** Canlandırma süresi (s): her ayarda 4,5 s. */
export function sure(_ayar) { return SURE; }

export const ZAMANLAMA = T;

export function evre(t) {
  if (!(t > 0)) return "off";
  if (t < T.aramaBas) return "lightOn";
  if (t < T.aramaSon) return "searching";
  if (t < T.bekleSon) return "stopped";
  if (t < T.donusSon) return "returning";
  if (t < T.son) return "settling";
  return "done";
}

const yumusakGecis = (x) => { const s = sinirla(x, 0, 1); return s * s * (3 - 2 * s); };
const enerjiOrani = (k) => kesir(0.5 + (k + 1) * 0.5698402909980532);
const seritYeri = (k) => kesir(0.5 + (k + 1) * 0.7548776662466927);
export { enerjiOrani, seritYeri };

/** t anındaki anot–katot gerilimi (V): ayarlanan değer → −Vₛ (yumuşak geçiş) → bekler → ayarlanan değer. */
export function gerilimAni(s, t) {
  const hedef = -s.durdurma;
  if (t < T.aramaBas) return s.v;
  if (t < T.aramaSon) return s.v + (hedef - s.v) * yumusakGecis((t - T.aramaBas) / (T.aramaSon - T.aramaBas));
  if (t < T.bekleSon) return hedef;
  if (t < T.donusSon) return hedef + (s.v - hedef) * yumusakGecis((t - T.bekleSon) / (T.donusSon - T.bekleSon));
  return s.v;
}

/** `baslangic`ta katottan `enerji` (eV) ile çıkan elektronun `bitis` anındaki konumu/hızı; anoda ulaştı ya da döndüyse null. */
function ucus(s, enerji, baslangic, bitis) {
  let konum = 0, hiz = Math.sqrt(2 * Math.max(enerji, 0) / KUTLE);
  const sureAraligi = bitis - baslangic;
  if (!(sureAraligi > 0)) return { konum, hiz };
  const adim = Math.max(1, Math.ceil(sureAraligi / ADIM)), hh = sureAraligi / adim;
  for (let n = 0; n < adim; n++) {
    const orta = baslangic + (n + 0.5) * hh;
    const a = gerilimAni(s, orta) / KUTLE;
    konum += hiz * hh + 0.5 * a * hh * hh;
    hiz += a * hh;
    if (konum >= 1 || konum <= 0) return null;
  }
  return { konum, hiz };
}

/** `zaman` saniyedeki durum (Swift state(_:at:)); zaman ≤ 0 ya da sonlu değil: ışık kapalı. */
export function durum(ayar, zaman) {
  return durumHesapla(kurulum(ayar), zaman);
}
export function durumHesapla(s, zaman) {
  const t = Number.isFinite(zaman) ? sinirla(zaman, 0, SURE) : 0;
  const e = evre(t);
  if (e === "off") return { time: 0, phase: e, voltage: s.v, current: 0, photons: [], electrons: [], isLightOn: false, isComplete: false, hasFoundStoppingVoltage: false };
  const gerilim = gerilimAni(s, t);
  const oran = FOTON_HIZI * s.siddet;
  const photons = [], electrons = [];
  if (oran > 0) {
    const ilk = Math.max(0, Math.ceil((t - T.foton) * oran)), son = Math.floor(t * oran);
    for (let k = ilk; k <= son; k++) {
      const ilerleme = (t - k / oran) / T.foton;
      if (ilerleme >= 0 && ilerleme < 1) photons.push({ index: k, lane: seritYeri(k), progress: ilerleme });
    }
    const varan = Math.floor((t - T.foton) * oran);
    if (s.sokulur && varan >= 0) {
      for (let k = 0; k <= varan; k++) {
        const cikis = k / oran + T.foton;
        if (!(cikis <= t)) continue;
        const enerji = s.ekk * enerjiOrani(k);
        const yol = ucus(s, enerji, cikis, t);
        if (!yol) continue;
        electrons.push({ index: k, lane: seritYeri(k), emissionTime: cikis, initialEnergy: enerji, position: yol.konum, velocity: yol.hiz });
      }
    }
  }
  const akim = t >= T.foton ? s.akim(gerilim) : 0;
  return { time: t, phase: e, voltage: gerilim, current: akim, photons, electrons, isLightOn: true, isComplete: e === "done", hasFoundStoppingVoltage: t >= T.aramaSon };
}

// ---- Işık rengi (PhotoelectricDrawing.lightColor, açık tema) ----
const rgba = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
function isikRengi(nm) {
  if (nm < GORUNUR_SINIR) return [0.50, 0.42, 0.70];
  return gorunurRenk(nm).map((c) => 0.78 * c);
}

// ---- Biçim ----
const nicelik = (v, birim, ond) => sayiTR(v, ond) + NS + birim;
/** "+1 V", "0 V", "−1,42 V" (artı değerde işaret yazılır). */
function isaretli(v, birim, basamak) {
  const m = nicelik(v, birim, basamak);
  const sifir = sayiTR(Math.abs(v), basamak) === "0";
  return v > 0 && !sifir ? "+" + m : m;
}

// ---- Yerleşim (PhotoelectricLayout) ----
const KENAR = 8, OLCER_R = 19;
const F_ARALIK = [4, 15];
function yerlesim(w, h) {
  const m = KENAR;
  w = Math.max(w, 320); h = Math.max(h, 260);
  const ustBant = Math.max(64, h * 0.17), tupAlt = Math.max(ustBant + 110, h * 0.54);
  const tup = { x: m, y: ustBant, w: w - 2 * m, h: tupAlt - ustBant };
  tup.maxY = tup.y + tup.h; tup.midY = tup.y + tup.h / 2; tup.maxX = tup.x + tup.w;
  const kat = { x: tup.x + 18, y: tup.midY - 0.33 * tup.h, w: 12, h: 0.66 * tup.h };
  const an = { x: tup.maxX - 26, y: tup.midY - 0.30 * tup.h, w: 8, h: 0.60 * tup.h };
  const katSag = kat.x + kat.w, anSol = an.x;
  const aralik = anSol - katSag;
  const lambaW = 64, lambaMerkez = katSag + Math.min(0.25 * aralik, 220);
  const lamba = { x: lambaMerkez - lambaW / 2, y: 6, w: lambaW, h: Math.max(ustBant - 28, 24) };
  const mercek = { x: lamba.x + lamba.w / 2 - 10, y: lamba.y + lamba.h + 2 };
  const tayfX = lamba.x + lamba.w + 20, tayfW = Math.min(Math.max(w - m - tayfX, 60), 320);
  const tayf = { x: tayfX, y: ustBant - 22, w: tayfW, h: 14 };
  const solTel = kat.x + kat.w / 2, sagTel = an.x + an.w / 2;
  const altSatir = h - 24, ustSatir = tupAlt + 0.52 * (altSatir - tupAlt);
  const yay = sagTel - solTel;
  return {
    width: w, height: h, tup, kat, an, katSag, anSol, lamba, mercek, tayf, solTel, sagTel, satir1: ustSatir, satir2: altSatir,
    voltmetre: { x: solTel + yay / 2, y: ustSatir }, ampermetre: { x: solTel + 0.78 * yay, y: altSatir }, uretec: { x: solTel + 0.3 * yay, y: altSatir },
    seritY: (l) => tup.midY + (l - 0.5) * 0.4 * tup.h,
    elektronX: (k) => (katSag + 5) + sinirla(k, 0, 1) * ((anSol - 5) - (katSag + 5)),
  };
}

// ---- Sahne ----
const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
const BOY = 24, BOY_KUCUK = 21;
function daire(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }
function yuvarlak(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

/** *eğik* parçalı yazı; ciz=false ise yalnızca ölçer. hiza sol|orta|sag, dikey ust|orta|alt. */
function yaz(ctx, metin, x, y, { boyut = BOY, kalin = false, renk, hiza = "orta", dikey = "orta", ciz = true } = {}) {
  const font = (i) => `${i ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
  const parcalar = metin.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => {
    const i = p.startsWith("*") && p.endsWith("*") && p.length > 2, t = i ? p.slice(1, -1) : p;
    ctx.font = font(i); return { t, i, g: ctx.measureText(t).width };
  });
  const toplam = parcalar.reduce((a, p) => a + p.g, 0), yuk = boyut * 1.2;
  if (!ciz) return { g: toplam, y: yuk };
  let px = hiza === "sol" ? x : hiza === "sag" ? x - toplam : x - toplam / 2;
  const py = dikey === "ust" ? y + yuk / 2 : dikey === "alt" ? y - yuk / 2 : y;
  ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = font(p.i); ctx.fillText(p.t, px, py); px += p.g; }
  ctx.restore();
  return { g: toplam, y: yuk };
}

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

function foton(ctx, bas, son, ilerleme, renk, kesik) {
  const dx = son.x - bas.x, dy = son.y - bas.y, uz = Math.hypot(dx, dy);
  if (!(uz > 0)) return;
  const ux = dx / uz, uy = dy / uz;
  const mx = bas.x + ilerleme * dx, my = bas.y + ilerleme * dy;
  const aralik = 24, genlik = 4, n = 18;
  ctx.save(); ctx.strokeStyle = renk; ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash(kesik ? [4, 3] : []);
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const s = i / n, boyunca = (s - 0.5) * aralik, kayma = genlik * Math.sin(s * 4 * Math.PI);
    const x = mx + ux * boyunca - uy * kayma, y = my + uy * boyunca + ux * kayma;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke(); ctx.restore();
}

function olcer(ctx, merkez, r, harf, dolgu, cizgiRengi, kalinlik, murekkep) {
  daire(ctx, merkez.x, merkez.y, r); ctx.fillStyle = dolgu; ctx.fill();
  ctx.strokeStyle = cizgiRengi; ctx.lineWidth = kalinlik; ctx.stroke();
  yaz(ctx, harf, merkez.x, merkez.y, { kalin: true, renk: murekkep });
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null }) {
  const s = kurulum(ayar);
  const st = durumHesapla(s, zaman == null ? 0 : zaman);
  const L = yerlesim(w, h);
  const r = OLCER_R;
  const ink = RENK.yazi, ikincil = RENK.ikincil, yuzey = RENK.yuzey, kenar = RENK.cizgi, accent = RENK.vurgu, warning = RENK.uyari;
  const kalinTel = 3;
  const isik = st.isLightOn, tamam = st.isComplete;

  // Göstergeler: ölçüm sürerken o anki (hatasız) değer; ölçüm bitince tablodaki değer (yoksa "…").
  const okunanAkim = okuma?.current;
  const gosterilenAkim = tamam ? (Number.isFinite(okunanAkim) ? okunanAkim : null) : st.current;
  const akimOkuma = tamam && Number.isFinite(okunanAkim);
  const akimBekliyor = gosterilenAkim == null;
  const gerilimMetni = isaretli(st.voltage, "V", 2);
  const ters = gerilimMetni.startsWith("−");
  const voltajYazi = "*V* = " + gerilimMetni;
  const akimYazi = "*I* = " + (akimBekliyor ? "…" : nicelik(gosterilenAkim, "mA", 2));
  const okunanVs = okuma?.stoppingVoltage;
  const durdurmaGoster = st.hasFoundStoppingVoltage && (okuma != null || tamam);
  const durdurmaYazi = durdurmaGoster ? "*V*ₛ = " + (Number.isFinite(okunanVs) ? nicelik(okunanVs, "V", 2) : "…") : null;
  const morotesi = s.dalga < GORUNUR_SINIR;
  const dalgaYazi = "*λ* = " + nicelik(s.dalga, "nm", 0) + (morotesi ? " (morötesi)" : "");
  const voltajRenk = ters ? warning : ink;
  const akimRenk = akimOkuma ? accent : (akimBekliyor ? ikincil : ink);
  const isikRgb = isikRengi(s.dalga), isikRenk = (a = 1) => rgba(isikRgb, a);
  const tayfPay = sinirla((s.f - F_ARALIK[0]) / (F_ARALIK[1] - F_ARALIK[0]), 0, 1);
  const ileri = !ters;
  const tup = L.tup;
  const yuzX = L.katSag + 1;

  ctx.save();
  // Vakum tüp (cam).
  const tupYol = () => yuvarlak(ctx, tup.x, tup.y, tup.w, tup.h, Math.min(tup.h * 0.35, 48));
  tupYol(); ctx.fillStyle = alfaRenk(ikincil, 0.06); ctx.fill();

  // Işık demeti: mercekten katodun yüzüne. Morötesi görünmez: kesik çizgi.
  if (isik) {
    ctx.beginPath();
    ctx.moveTo(L.mercek.x - 7, L.mercek.y); ctx.lineTo(L.mercek.x + 7, L.mercek.y);
    ctx.lineTo(yuzX, L.seritY(1)); ctx.lineTo(yuzX, L.seritY(0)); ctx.closePath();
    if (morotesi) { ctx.save(); ctx.strokeStyle = isikRenk(0.8); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.restore(); }
    else { ctx.fillStyle = isikRenk(0.2); ctx.fill(); }
  }

  // Devre: teller.
  ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = kalinTel; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
  ctx.moveTo(L.solTel, L.kat.y + L.kat.h); ctx.lineTo(L.solTel, L.satir2); ctx.lineTo(L.uretec.x - 6, L.satir2);
  ctx.moveTo(L.uretec.x + 6, L.satir2); ctx.lineTo(L.ampermetre.x - r, L.satir2);
  ctx.moveTo(L.ampermetre.x + r, L.satir2); ctx.lineTo(L.sagTel, L.satir2); ctx.lineTo(L.sagTel, L.an.y + L.an.h);
  ctx.moveTo(L.solTel, L.satir1); ctx.lineTo(L.voltmetre.x - r, L.satir1);
  ctx.moveTo(L.voltmetre.x + r, L.satir1); ctx.lineTo(L.sagTel, L.satir1);
  ctx.stroke(); ctx.restore();
  ctx.fillStyle = ink;
  for (const x of [L.solTel, L.sagTel]) { daire(ctx, x, L.satir1, 4.5); ctx.fill(); }

  // Elektrotlar.
  for (const p of [L.kat, L.an]) {
    yuvarlak(ctx, p.x, p.y, p.w, p.h, 3);
    ctx.fillStyle = alfaRenk(ikincil, 0.55); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();
  }

  // Fotonlar ve elektronlar.
  for (const f of st.photons) foton(ctx, L.mercek, { x: yuzX + 2, y: L.seritY(f.lane) }, f.progress, isikRenk(), morotesi);
  ctx.fillStyle = accent;
  for (const e of st.electrons) { daire(ctx, L.elektronX(e.position), L.seritY(e.lane), 5); ctx.fill(); }

  tupYol(); ctx.strokeStyle = ikincil; ctx.lineWidth = 2.5; ctx.stroke();

  // Işık kaynağı: gövde ve mercek.
  yuvarlak(ctx, L.lamba.x, L.lamba.y, L.lamba.w, L.lamba.h, 8);
  ctx.fillStyle = yuzey; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
  if (isik) {
    const g = ctx.createRadialGradient(L.mercek.x, L.mercek.y, 0, L.mercek.x, L.mercek.y, 24);
    g.addColorStop(0, isikRenk(0.55)); g.addColorStop(1, isikRenk(0));
    ctx.fillStyle = g; daire(ctx, L.mercek.x, L.mercek.y, 24); ctx.fill();
  }
  daire(ctx, L.mercek.x, L.mercek.y, 7); ctx.fillStyle = isik ? isikRenk() : isikRenk(0.3); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke();

  // Renk göstergesi: frekans aralığının tayfı (solda kırmızı, sağda morötesi); işaretçi ışığın frekansında.
  const bar = L.tayf, dilim = 110, dilimW = bar.w / dilim;
  for (let i = 0; i < dilim; i++) {
    const pay = (i + 0.5) / dilim, f = F_ARALIK[0] + pay * (F_ARALIK[1] - F_ARALIK[0]);
    ctx.fillStyle = rgba(isikRengi(ISIK_HIZI / f)); ctx.fillRect(bar.x + i * dilimW, bar.y, dilimW + 0.5, bar.h);
  }
  yuvarlak(ctx, bar.x, bar.y, bar.w, bar.h, 3); ctx.strokeStyle = kenar; ctx.lineWidth = 1.5; ctx.stroke();
  const imX = bar.x + tayfPay * bar.w;
  ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(imX - 7, bar.y - 9); ctx.lineTo(imX + 7, bar.y - 9); ctx.lineTo(imX, bar.y - 1); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(imX, bar.y); ctx.lineTo(imX, bar.y + bar.h + 4); ctx.stroke(); ctx.restore();
  yaz(ctx, dalgaYazi, bar.x, bar.y - 11, { renk: ink, hiza: "sol", dikey: "alt" });

  // Ölçerler.
  const vVurgu = st.phase === "stopped", aVurgu = akimOkuma;
  olcer(ctx, L.voltmetre, r, "V", yuzey, vVurgu ? accent : ink, vVurgu ? 3.5 : 2, ink);
  olcer(ctx, L.ampermetre, r, "A", yuzey, aVurgu ? accent : ink, aVurgu ? 3.5 : 2, ink);

  // Üreteç: uzun levha (+) anoda bakıyorsa anot artı; ters gerilimde kutuplar yer değiştirir.
  const ur = ileri ? ink : warning, u = L.uretec;
  const artiX = u.x + (ileri ? 6 : -6), eksiX = u.x + (ileri ? -6 : 6);
  ctx.save(); ctx.setLineDash([]); ctx.strokeStyle = ur; ctx.lineCap = "round"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(artiX, u.y - 17); ctx.lineTo(artiX, u.y + 17); ctx.stroke();
  ctx.lineCap = "butt"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(eksiX, u.y - 9); ctx.lineTo(eksiX, u.y + 9); ctx.stroke(); ctx.restore();
  ok(ctx, u.x - 18, u.y + 14, u.x + 18, u.y - 16, ur, 2.5);
  yaz(ctx, "+", u.x + (ileri ? 6 : -6), L.satir2 - 30, { renk: ur });
  if (ters) yaz(ctx, "ters", u.x - 24, L.satir2 - 6, { renk: warning, hiza: "sag", dikey: "alt" });

  // Elektrot adları (yer varsa).
  const vOlcu = yaz(ctx, voltajYazi, 0, 0, { kalin: true, ciz: false });
  const okumaUst = L.satir1 - 4 - vOlcu.y;
  if (tup.maxY + 4 + BOY * 1.2 + 2 <= okumaUst) {
    yaz(ctx, `Katot (${s.metal.ad})`, L.solTel + 8, tup.maxY + 4, { renk: ikincil, hiza: "sol", dikey: "ust" });
    yaz(ctx, "Anot", L.sagTel - 8, tup.maxY + 4, { renk: ikincil, hiza: "sag", dikey: "ust" });
  }

  // Tüpün içinde: elektron sökülmüyorsa bunu, yoksa ölçümün evresini yaz.
  const aralikOrta = (L.katSag + L.anSol) / 2, aralikW = L.anSol - L.katSag;
  const baslik = { searching: "Durdurma gerilimi aranıyor", stopped: "Akım sıfır: durdurma gerilimi", returning: "Gerilim ayarlanan değere dönüyor" }[st.phase];
  if (isik && !s.sokulur) {
    const o = yaz(ctx, "Elektron sökülmüyor", 0, 0, { kalin: true, ciz: false });
    yuvarlak(ctx, aralikOrta - o.g / 2 - 10, tup.midY - o.y / 2 - 4, o.g + 20, o.y + 8, 10);
    ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fill();
    yaz(ctx, "Elektron sökülmüyor", aralikOrta, tup.midY, { kalin: true, renk: ink });
  } else if (baslik) {
    const o = yaz(ctx, baslik, 0, 0, { boyut: BOY_KUCUK, ciz: false });
    if (o.g <= aralikW - 16) yaz(ctx, baslik, aralikOrta, tup.maxY - 6, { boyut: BOY_KUCUK, renk: ikincil, dikey: "alt" });
  }

  // Göstergeler: voltmetrenin sağında gerilim, solunda (ölçüldüyse) durdurma gerilimi; ampermetrenin üstünde akım.
  yaz(ctx, voltajYazi, L.voltmetre.x + r + 6, L.satir1 - 4, { kalin: true, renk: voltajRenk, hiza: "sol", dikey: "alt" });
  if (durdurmaYazi) {
    const o = yaz(ctx, durdurmaYazi, 0, 0, { kalin: true, ciz: false });
    const sagUc = L.voltmetre.x - r - 6;
    if (sagUc - o.g >= L.solTel + 6) yaz(ctx, durdurmaYazi, sagUc, L.satir1 - 4, { kalin: true, renk: accent, hiza: "sag", dikey: "alt" });
  }
  const ao = yaz(ctx, akimYazi, 0, 0, { kalin: true, ciz: false });
  const ax = Math.min(Math.max(L.ampermetre.x, KENAR + ao.g / 2), Math.max(L.width - KENAR - ao.g / 2, KENAR));
  yaz(ctx, akimYazi, ax, L.satir2 - r - 4, { kalin: true, renk: akimRenk, dikey: "alt" });
  ctx.restore();
}
