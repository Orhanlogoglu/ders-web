// `faradayCage` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet; FİZ.11.2.3): Faraday kafesi, içte alan yok.
// Üstte (+), altta (−) yüklü levha; aralarında düzgün DÜŞEY alan (yukarıdan aşağı, +'dan −'ye). Ortada iki özdeş algılayıcı
// (elektroskop): biri açıkta, biri iletken tel örgü kafesin içinde; çubukları alana paraleldir, bu yüzden alan yükleri
// çubuk boyunca ayırır: elektronlar alana zıt yönde, (+) üst levhaya doğru kayar → topuz (−), yapraklar (+); yapraklar
// birbirini iter, açılır. Alan kafese ulaşınca iletken yüzeyde elektronlar üst yüze toplanır (üst yüz (−), alt yüz (+));
// bu yük dağılımı içerideki alanı sıfırlar: çizgiler üst yüzdeki (−) yüklerde biter, alt yüzdeki (+) yüklerden yeniden
// başlar, kafesin içinde çizgi ve tepki yok. Son evre: günlük kullanım (araba, mikrodalga fırın, kablo örgüsü).
// Hesap yok. Yalnızca web: Swift karşılığı yok.
// Görünüş (Enerji ünitesi stili): yüklü levhalar, tel örgü kafes ve iki algılayıcı (cam kap, metal çubuk, topuz, yapraklar)
//   3B laboratuvarda (elektrik3d.js); alan çizgileri 3B cisimlerin arkasında 2B (kafesin gözlerinden görünür); yükler, etiketler
//   ve günlük kullanım kartları 2B üstte. WebGL yoksa aynı çizim 2B.
import { RENK, yumusat, pencere, karistir, alfaRenk, yazi as yaziHam, yuvarlakDikdortgen, etiket as etiketHam, kesikli } from "../anim/cizim.js";
import { etema, R3, R3E, katmanli, kafes, fanus, metalKure, yaprak } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "setup", duration: 2.5 },
  { name: "field", duration: 4 },
  { name: "rearrange", duration: 4 },
  { name: "inside", duration: 3.5 },
  { name: "daily", duration: 4.5 },
];

// ---------- Model (çizimden bağımsız) ----------
export const ACI_ENCOK = 40; // algılayıcı yaprağının en büyük açısı (derece)
const ONCE = (ad) => fazlar.findIndex((f) => f.name === ad);

/** Alanın üst levhadan aşağı ilerleyen ucu (0…1: üst (+) levha…alt (−) levha); field evresinde p'ye bağlı. */
export const alanOnu = (ad, p) => {
  const i = ONCE(ad);
  if (i < 0 || i < ONCE("field")) return 0;
  return i > ONCE("field") ? 1 : yumusat(pencere(p, 0.05, 0.85));
};
/** Algılayıcıların alan ucuna göre konumu (0 = üst levha, 1 = alt levha): ikisi de aynı yükseklikte; kafesin üst yüzü
 *  (y = 122) biraz önce, açıktaki algılayıcının topuzu (y ≈ 143) biraz sonra karşılanır. */
export const ONU_ACIK = 0.36, ONU_KAFES = 0.29;

/** Yük ayrışmasının ilerlemesi (0…1): rearrange'den önce 0, rearrange'de yumuşakça artar, sonra 1. */
export function yukAyrismasi(ad, p) {
  const i = ONCE(ad);
  if (i < ONCE("rearrange")) return 0;
  return i > ONCE("rearrange") ? 1 : yumusat(pencere(p, 0.05, 0.9));
}
/** Kafesin içindeki alanın dış alana oranı (0…1): yüzeydeki yükler dış alanı içeride iptal eder; ayrışma tamamlanınca 0. */
export const icAlanOrani = (ad, p) => 1 - yukAyrismasi(ad, p);

/** Algılayıcı tepkisi (0…1; yaprak açılma oranı). bolge: "acik" (açıkta) | "kafes" (kafesin içinde).
 *  field: alan ucu ulaşınca ikisi de açılır (kafes yüzeyi henüz yük ayrıştırmadı: içeride alan var); rearrange: kafesteki,
 *  alan iptal oldukça kapanır; inside, daily: açıktaki açık (alan var), kafesteki kapalı (içte alan yok). */
export function algilayiciTepkisi(bolge, ad, p = 1) {
  const i = ONCE(ad);
  if (i < ONCE("field")) return 0;
  const f = alanOnu(ad, p);
  if (bolge === "acik") return i === ONCE("field") ? yumusat(pencere(f, ONU_ACIK - 0.02, ONU_ACIK + 0.12)) : 1;
  const acik = i === ONCE("field") ? yumusat(pencere(f, ONU_KAFES - 0.02, ONU_KAFES + 0.12)) : 1;
  return acik * icAlanOrani(ad, p);
}
export const yaprakAcisi = (tepki) => ACI_ENCOK * tepki;
/** Algılayıcıdaki yük ayrışması (tepkiyle birlikte kurulur): topuz (−), yapraklar (+), toplam 0. Birim: gösterilen yük oranı (0…1). */
export function elektroskopYuku(tepki) { const g = pencere(tepki, 0, 0.35); return { topuz: -g, yapraklar: +g, toplam: -g + g }; }
/** Kafes yüzeyindeki yükler: ayrisma 0…1; üst yüz (−) ve alt yüz (+) görünürlüğü. */
export function kafesYuku(ayrisma) { const g = pencere(ayrisma, 0, 0.35); return { ustYuz: -g, altYuz: +g }; }

/** Evre adı ve evre ilerlemesi → tüm model değerleri. */
export function durumAd(ad, p) {
  return { onu: alanOnu(ad, p), ayrisma: yukAyrismasi(ad, p), icAlan: icAlanOrani(ad, p),
    acik: algilayiciTepkisi("acik", ad, p), kafes: algilayiciTepkisi("kafes", ad, p) };
}
export const durum = (kare) => durumAd(kare.faz, kare.oynayanIlerleme ?? 1);

// ---------- Düzen ----------
const TAM = Math.PI * 2;
const UST_Y = 22, ALT_Y = 328, KALIN = 16; // levhalar: üst y 22…38 (+), alt y 328…344 (−)
const ALAN_Y0 = UST_Y + KALIN, ALAN_Y1 = ALT_Y;
const KOLONLAR = Array.from({ length: 22 }, (_, k) => 40 + 25 * k); // alan çizgisi / levha yükü x değerleri: 40…565
const CY = 188; // iki algılayıcının da orta çizgisi (aynı yükseklik, aynı boyut)
const KAFES = { cx: 190, y0: 122, y1: 247, yari: 62.5 }; // 10 × 10 göz (12,5 px)
const ACIK_X = 402.5;
const GOZ = 12.5;
const KAHVE = "#A65A00", GRI = "#6B7482", KOYU = "#2A313B";
const MOR = etema.alan, KIRMIZI = etema.kuzey, MAVI = etema.guney;
const LEVHA_D = 64; // 3B levha derinliği (ön yüzü z = 0'da, 2B yüklerle hizalı)
let K = null; // katmanli() geçişi (taslak + alt kipi): alt = alan çizgileri, cisimler 3B, üst = yükler ve yazılar
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: etema.yazi, ...s });
const etiket = (ctx, m, x, y, s = {}) => K.ust && etiketHam(ctx, m, x, y, { renk: etema.yazi, ...s });
const OK_Y = [66, 100, 280, 312]; // ok başı konumları

const kat = (ctx, a, f) => { if (!(a > 0)) return; ctx.save(); ctx.globalAlpha *= Math.min(a, 1); f(); ctx.restore(); };

function yuk(ctx, x, y, isaret, r = 8, alfa = 1) {
  if (!(alfa > 0) || !K.ust) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const c = isaret > 0 ? KIRMIZI : MAVI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = r > 6 ? 2.2 : 1.8; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
}

// ----- alan çizgileri (yukarıdan aşağı) -----
function okBasi(ctx, x, y, alfa) { // aşağı bakan ok başı
  kat(ctx, alfa, () => {
    ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 6.5, y - 7); ctx.lineTo(x + 6.5, y - 7); ctx.closePath(); ctx.fillStyle = MOR; ctx.fill();
  });
}
function parca(ctx, ya, yb, x, onY, alfa) { // ya < yb (yukarıdan aşağı) çizgi parçası; onY'ye kadar görünür
  const a = ya, b = Math.min(yb, onY);
  if (!(b > a) || !(alfa > 0)) return;
  kat(ctx, alfa, () => { ctx.beginPath(); ctx.moveTo(x, a); ctx.lineTo(x, b); ctx.stroke(); });
}
const kafesKolonu = (x) => x > KAFES.cx - KAFES.yari && x < KAFES.cx + KAFES.yari;

function cizAlan(ctx, d) {
  if (d.onu <= 0 || !K.alt) return;
  const bas = ALAN_Y0 + 9, son = ALAN_Y1 - 9, onY = karistir(bas, son, d.onu);
  ctx.strokeStyle = MOR; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  const ust = KAFES.y0, alt = KAFES.y1;
  for (const x of KOLONLAR) {
    if (!kafesKolonu(x)) parca(ctx, bas, son, x, onY, 1);
    else {
      parca(ctx, bas, ust, x, onY, 1); // kafesin üst yüzünde sonlanır
      parca(ctx, ust, alt, x, onY, d.icAlan); // içeriden geçen alan: ayrışma ilerledikçe söner
      parca(ctx, alt, son, x, onY, 1); // kafesin alt yüzünden başlar
    }
    for (const y of OK_Y) {
      if (y > onY - 6) continue;
      okBasi(ctx, x, y, 1);
    }
    if (kafesKolonu(x) && onY > (ust + alt) / 2 + 6) okBasi(ctx, x, (ust + alt) / 2 - 20, d.icAlan); // içteki çizgide ok başı (söner)
  }
}

// ----- levhalar -----
function cizLevhalar(ctx, a) {
  kat(ctx, a, () => {
    for (const [y0, c, isaret] of [[UST_Y, KIRMIZI, +1], [ALT_Y, MAVI, -1]]) {
      if (K.alt) continue;
      if (!K.ust) K.govde((g, a) => g.kutu(8 + 569 / 2, y0 + KALIN / 2, -LEVHA_D / 2, 569, KALIN, LEVHA_D, isaret > 0 ? R3E.levhaArti : R3E.levhaEksi, a, .8));
      else if (!K.boyutlu) { yuvarlakDikdortgen(ctx, 8, y0, 569, KALIN, 4); ctx.fillStyle = alfaRenk(c, 0.22); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.stroke(); }
      for (const x of KOLONLAR) yuk(ctx, x, y0 + KALIN / 2, isaret, 7);
    }
  });
}

// ----- algılayıcı (elektroskop) -----
function algilayici(ctx, cx, cy, tepki) {
  const th = yaprakAcisi(tepki) * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), L = 28;
  if (!K.ust) K.govde((g, a) => {
    fanus(g, cx - 26, cy - 10, 52, 54, { a, tikac: { w: 20, h: 9 } });
    g.sil(cx, cy - 8, 0, 1.8, 32, R3.celik, a, .9);
    for (const y of [-1, 1]) yaprak(g, cx, cy + 8, L, th, y, { a, kal: 1.8, gen: 10 });
    metalKure(g, cx, cy - 31, 7, { a, renk: 0xc8d6dd });
  });
  else if (!K.boyutlu) {
    // kasa
    yuvarlakDikdortgen(ctx, cx - 26, cy - 10, 52, 54, 8); ctx.fillStyle = "rgba(255,255,255,0.93)"; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 2.5; ctx.stroke();
    // çubuk, topuz, yapraklar
    ctx.strokeStyle = KOYU; ctx.lineWidth = 3.5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, cy - 24); ctx.lineTo(cx, cy + 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 31, 7, 0, TAM); ctx.fillStyle = "#C9CED6"; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = KAHVE; ctx.lineWidth = 4.5;
    for (const y of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx, cy + 8); ctx.lineTo(cx + y * L * sn, cy + 8 + L * cs); ctx.stroke(); }
  }
  // yük ayrışması: topuzda (−), yapraklarda (+); toplam 0
  const q = elektroskopYuku(tepki);
  if (q.yapraklar > 0) {
    for (const x of [-1, 1]) yuk(ctx, cx + x * 11, cy - 44, -1, 6, -q.topuz);
    for (const y of [-1, 1]) yuk(ctx, cx + y * (0.62 * L * sn + 10), cy + 8 + 0.62 * L * cs, +1, 6, q.yapraklar);
  }
}

// ----- kafes -----
function cizKafes(ctx, a, ayrisma) {
  if (K.alt) return;
  kat(ctx, a, () => {
    const { cx, y0, y1, yari } = KAFES, x0 = cx - yari, x1 = cx + yari;
    if (!K.ust) { K.govde((g, al) => kafes(g, x0, y0, x1, y1, GOZ, { a: al, derinlik: 44 })); return; }
    if (K.boyutlu) return;
    ctx.fillStyle = "rgba(60,75,95,0.05)"; ctx.fillRect(x0, y0, 2 * yari, y1 - y0);
    ctx.strokeStyle = "#5B6573"; ctx.lineWidth = 1.5; ctx.lineCap = "butt";
    ctx.beginPath();
    for (let k = 1; k < 10; k++) { ctx.moveTo(x0 + k * GOZ, y0); ctx.lineTo(x0 + k * GOZ, y1); ctx.moveTo(x0, y0 + k * GOZ); ctx.lineTo(x1, y0 + k * GOZ); }
    ctx.stroke();
    ctx.strokeStyle = KOYU; ctx.lineWidth = 4; ctx.strokeRect(x0, y0, 2 * yari, y1 - y0);
  });
}
function cizKafesYukleri(ctx, ayrisma) {
  if (!(ayrisma > 0)) return;
  const { cx, y0, y1 } = KAFES;
  const g = pencere(ayrisma, 0, 0.35);
  for (const x of KOLONLAR.filter(kafesKolonu)) {
    yuk(ctx, x, y1 - 14 * (1 - ayrisma), +1, 8, g); // alt yüz (+): geride kalan, yüzeye yerleşir
    yuk(ctx, x, karistir(y1, y0, ayrisma), -1, 8, g); // elektronlar alana zıt yönde, (+) üst levhaya doğru kayar → üst yüz (−)
  }
}

// ----- günlük kullanım -----
function araba(ctx, cx, cy) {
  ctx.lineJoin = "round"; ctx.lineCap = "round";
  // yıldırım
  ctx.beginPath(); ctx.moveTo(cx + 18, cy - 78); ctx.lineTo(cx + 2, cy - 44); ctx.lineTo(cx + 14, cy - 44); ctx.lineTo(cx - 2, cy - 18); ctx.lineTo(cx + 2, cy - 18);
  ctx.strokeStyle = "#8A5A00"; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = "#F2B400"; ctx.lineWidth = 4.5; ctx.stroke();
  // gövde
  ctx.beginPath(); ctx.moveTo(cx - 62, cy + 32); ctx.lineTo(cx - 62, cy + 6); ctx.lineTo(cx - 36, cy - 4); ctx.lineTo(cx - 22, cy - 28); ctx.lineTo(cx + 22, cy - 28);
  ctx.lineTo(cx + 40, cy - 4); ctx.lineTo(cx + 62, cy + 6); ctx.lineTo(cx + 62, cy + 32); ctx.closePath();
  ctx.fillStyle = "#DDE2E8"; ctx.fill(); ctx.strokeStyle = KOYU; ctx.lineWidth = 3; ctx.stroke();
  // içerideki yolcu
  ctx.beginPath(); ctx.arc(cx - 2, cy - 11, 7, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = KOYU; ctx.lineWidth = 2.5; ctx.stroke();
  // tekerlekler
  for (const x of [-38, 38]) { ctx.beginPath(); ctx.arc(cx + x, cy + 34, 11, 0, TAM); ctx.fillStyle = "#15181C"; ctx.fill(); }
  // yük gövdenin dışından akar
  kesikli(ctx, [6, 6], () => {
    ctx.beginPath(); ctx.moveTo(cx - 62, cy + 6); ctx.lineTo(cx - 36, cy - 4); ctx.lineTo(cx - 22, cy - 28); ctx.lineTo(cx + 22, cy - 28);
    ctx.strokeStyle = KIRMIZI; ctx.lineWidth = 2.5; ctx.stroke();
  });
}
function mikrodalga(ctx, cx, cy) {
  yuvarlakDikdortgen(ctx, cx - 66, cy - 40, 132, 84, 8); ctx.fillStyle = "#DDE2E8"; ctx.fill(); ctx.strokeStyle = KOYU; ctx.lineWidth = 3; ctx.stroke();
  const x0 = cx - 54, y0 = cy - 30, gw = 70, gh = 64; // kapak penceresi: metal ızgara
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x0, y0, gw, gh);
  ctx.strokeStyle = "#5B6573"; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let k = 0; k <= 7; k++) { ctx.moveTo(x0 + k * 10, y0); ctx.lineTo(x0 + k * 10, y0 + gh); }
  for (let k = 0; k <= 6; k++) { ctx.moveTo(x0, y0 + k * 64 / 6 * 1); ctx.lineTo(x0 + gw, y0 + k * 64 / 6); }
  ctx.stroke(); ctx.strokeStyle = KOYU; ctx.lineWidth = 2.5; ctx.strokeRect(x0, y0, gw, gh);
  // düğmeler
  for (const dy of [-16, 4, 24]) { ctx.beginPath(); ctx.arc(cx + 46, cy + dy, 6, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = KOYU; ctx.lineWidth = 2; ctx.stroke(); }
}
function kablo(ctx, cx, cy) {
  const halka = (r, dolgu, kenar, lw = 2.5) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAM); ctx.fillStyle = dolgu; ctx.fill(); ctx.strokeStyle = kenar; ctx.lineWidth = lw; ctx.stroke(); };
  halka(54, "#8A93A0", KOYU, 3); // dış kılıf
  halka(44, "#FFFFFF", "#5B6573"); // metal örgü: çevresi tel örgü
  ctx.strokeStyle = "#5B6573"; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 0; i < 28; i++) { const a = i * TAM / 28; ctx.moveTo(cx + 36 * Math.cos(a), cy + 36 * Math.sin(a)); ctx.lineTo(cx + 44 * Math.cos(a + 0.3), cy + 44 * Math.sin(a + 0.3)); }
  ctx.stroke();
  halka(34, "#EEF2F6", "#5B6573", 2); // yalıtkan
  halka(12, "#D08A2C", KAHVE, 2.5); // iç iletken
}
function cizGunluk(ctx, a, w) {
  if (!K.ust) return;
  kat(ctx, a, () => {
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, w, 395);
    const kartlar = [{ cx: 100, ad: "Araba", f: araba }, { cx: 292.5, ad: "Mikrodalga", f: mikrodalga }, { cx: 485, ad: "Kablo", f: kablo }];
    for (const k of kartlar) {
      yuvarlakDikdortgen(ctx, k.cx - 88, 54, 176, 236, 14); ctx.fillStyle = RENK.kagit; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1.5; ctx.stroke();
      k.f(ctx, k.cx, 150);
      yazi(ctx, k.ad, k.cx, 262, { kalin: true, hiza: "center", taban: "middle" });
    }
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  katmanli(ctx, lab, (k, c) => { K = k; cizHepsi(c, w, h, kare); }, { taslak: true, alt: true });
}

function cizHepsi(ctx, w, h, kare) {
  const ad = kare.faz, p = kare.oynayanIlerleme ?? 1, d = durum(kare), i = kare.indeks;
  ctx.save();
  const girdi = i === 0 ? yumusat(pencere(p, 0, 0.5)) : 1; // setup: sahne belirir
  cizLevhalar(ctx, girdi);
  cizAlan(ctx, d);
  cizKafes(ctx, girdi, d.ayrisma);
  kat(ctx, girdi, () => {
    algilayici(ctx, ACIK_X, CY, d.acik);
    algilayici(ctx, KAFES.cx, CY, d.kafes);
  });
  cizKafesYukleri(ctx, d.ayrisma);

  // adlar
  const adA = i === 0 ? pencere(p, 0.4, 0.8) : 1;
  etiket(ctx, "açıkta", ACIK_X, 290, { opaklik: adA, sinirW: w });
  etiket(ctx, "kafeste", KAFES.cx, 290, { opaklik: adA, sinirW: w });
  // alan durumu etiketleri
  if (ad === "field") etiket(ctx, "alan var", ACIK_X, 82, { renk: MOR, opaklik: pencere(p, 0.5, 0.75), sinirW: w });
  if (ad === "inside" || ad === "daily") {
    const a = ad === "inside" ? pencere(p, 0.05, 0.3) : 1;
    etiket(ctx, "alan var", ACIK_X, 82, { renk: MOR, opaklik: a, sinirW: w });
    etiket(ctx, "içte alan yok", KAFES.cx, 82, { renk: etema.yesil, opaklik: a, sinirW: w });
  }
  if (ad === "rearrange") {
    const a = pencere(p, 0.4, 0.7);
    etiket(ctx, "(−)", KAFES.cx - KAFES.yari - 32, KAFES.y0 - 4, { renk: MAVI, opaklik: a, sinirW: w });
    etiket(ctx, "(+)", KAFES.cx - KAFES.yari - 32, KAFES.y1 + 4, { renk: KIRMIZI, opaklik: a, sinirW: w });
  }
  // günlük kullanım örtüsü
  if (ad === "daily") cizGunluk(ctx, yumusat(pencere(p, 0, 0.3)), w);

  // evrenin tek mesajı
  const mesaj = { setup: "iki özdeş algılayıcı: açıkta ve kafeste", field: "alan yükleri ayırır: topuz (−), yapraklar (+)",
    rearrange: "kafeste üst yüz (−), alt yüz (+)", inside: "dıştaki alan içeride sıfırlanır", daily: "araba, uçak: içindekiler güvende" }[ad];
  etiket(ctx, mesaj, w / 2, ad === "daily" ? 330 : 370, { opaklik: pencere(p, ad === "setup" ? 0.5 : 0.1, ad === "setup" ? 0.8 : 0.3), sinirW: w });
  ctx.restore();
}

export const model = { alanOnu, yukAyrismasi, icAlanOrani, algilayiciTepkisi, yaprakAcisi, durumAd, elektroskopYuku, kafesYuku };
