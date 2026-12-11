// `faradayCage` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet; FİZ.11.2.3): Faraday kafesi, içte alan yok.
// Solda (−), sağda (+) yüklü levha; aralarında düzgün alan (sağdan sola, +'dan −'ye). Ortada iki özdeş algılayıcı (elektroskop):
// biri açıkta, biri iletken tel örgü kafesin içinde. Alan kafese ulaşınca iletken yüzeyde yükler ayrışır (alana bakan sol yüz (+),
// sağ yüz (−)); bu yük dağılımı içerideki alanı sıfırlar: çizgiler kafes yüzeyinde sonlanır/başlar, içeride çizgi ve tepki yok.
// Son evre: günlük kullanım (araba, mikrodalga fırın, kablo örgüsü). Hesap yok. Yalnızca web: Swift karşılığı yok.
import { RENK, yumusat, pencere, karistir, alfaRenk, yazi, yuvarlakDikdortgen, etiket, kesikli } from "../anim/cizim.js";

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

/** Alanın sağdaki levhadan sola ilerleyen ucu (0…1: sağ levha…sol levha); field evresinde p'ye bağlı. */
export const alanOnu = (ad, p) => {
  const i = ONCE(ad);
  if (i < 0 || i < ONCE("field")) return 0;
  return i > ONCE("field") ? 1 : yumusat(pencere(p, 0.05, 0.85));
};
/** Algılayıcıların alan ucuna göre konumu (0 = sağ levha, 1 = sol levha): açıktaki sağda, kafesteki solda. */
export const ONU_ACIK = 0.30, ONU_KAFES = 0.706;

/** Yük ayrışmasının ilerlemesi (0…1): rearrange'den önce 0, rearrange'de yumuşakça artar, sonra 1. */
export function yukAyrismasi(ad, p) {
  const i = ONCE(ad);
  if (i < ONCE("rearrange")) return 0;
  return i > ONCE("rearrange") ? 1 : yumusat(pencere(p, 0.05, 0.9));
}
/** Kafesin içindeki alanın dış alana oranı (0…1): yüzeydeki yükler dış alanı içeride iptal eder; ayrışma tamamlanınca 0. */
export const icAlanOrani = (ad, p) => 1 - yukAyrismasi(ad, p);

/** Algılayıcı tepkisi (0…1; yaprak açılma oranı). bolge: "acik" (açıkta) | "kafes" (kafesin içinde).
 *  field: alan ucu ulaşınca ikisi de açılır (kafes henüz yük ayrıştırmadı); rearrange: kafesteki, alan iptal oldukça kapanır;
 *  inside, daily: açıktaki açık (alan var), kafesteki kapalı (içte alan yok). */
export function algilayiciTepkisi(bolge, ad, p = 1) {
  const i = ONCE(ad);
  if (i < ONCE("field")) return 0;
  const f = alanOnu(ad, p);
  if (bolge === "acik") return i === ONCE("field") ? yumusat(pencere(f, ONU_ACIK - 0.02, ONU_ACIK + 0.12)) : 1;
  const acik = i === ONCE("field") ? yumusat(pencere(f, ONU_KAFES - 0.02, ONU_KAFES + 0.12)) : 1;
  return acik * icAlanOrani(ad, p);
}
export const yaprakAcisi = (tepki) => ACI_ENCOK * tepki;

/** Evre adı ve evre ilerlemesi → tüm model değerleri. */
export function durumAd(ad, p) {
  return { onu: alanOnu(ad, p), ayrisma: yukAyrismasi(ad, p), icAlan: icAlanOrani(ad, p),
    acik: algilayiciTepkisi("acik", ad, p), kafes: algilayiciTepkisi("kafes", ad, p) };
}
export const durum = (kare) => durumAd(kare.faz, kare.oynayanIlerleme ?? 1);

// ---------- Düzen ----------
const TAM = Math.PI * 2;
const SOL_X = 34, SAG_X = 551; // levha yükleri (sol (−), sağ (+))
const SATIRLAR = Array.from({ length: 13 }, (_, k) => 50 + 25 * k); // alan çizgisi y değerleri: 50…350
const CY = 200; // nesnelerin orta çizgisi
const KAFES = { cx: 190, y0: 137.5, y1: 262.5, yari: 62.5 }; // 10 × 10 göz (12,5 px)
const ACIK_X = 395;
const GOZ = 12.5;
const KAHVE = "#A65A00", GRI = "#6B7482", KOYU = "#2A313B";
const MOR = RENK.elektrik, KIRMIZI = RENK.kuvvet, MAVI = RENK.vurgu;
const OK_X = [480, 330, 190, 80]; // ok başı konumları

const kat = (ctx, a, f) => { if (!(a > 0)) return; ctx.save(); ctx.globalAlpha *= Math.min(a, 1); f(); ctx.restore(); };

function yuk(ctx, x, y, isaret, r = 8, alfa = 1) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const c = isaret > 0 ? KIRMIZI : MAVI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
}

// ----- alan çizgileri -----
function okBasi(ctx, x, y, alfa) { // sola bakan ok başı
  kat(ctx, alfa, () => {
    ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x + 7, y - 6.5); ctx.lineTo(x + 7, y + 6.5); ctx.closePath(); ctx.fillStyle = MOR; ctx.fill();
  });
}
function parca(ctx, xa, xb, y, onX, alfa) { // xa > xb (sağdan sola) çizgi parçası; onX'e kadar görünür
  const a = xa, b = Math.max(xb, onX);
  if (!(a > b) || !(alfa > 0)) return;
  kat(ctx, alfa, () => { ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.stroke(); });
}
const kafesSatiri = (y) => y > KAFES.y0 && y < KAFES.y1;

function cizAlan(ctx, d) {
  if (d.onu <= 0) return;
  const bas = SAG_X - 9, son = SOL_X + 9, onX = karistir(bas, son, d.onu);
  ctx.strokeStyle = MOR; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  const sag = KAFES.cx + KAFES.yari, sol = KAFES.cx - KAFES.yari;
  for (const y of SATIRLAR) {
    if (!kafesSatiri(y)) { parca(ctx, bas, son, y, onX, 1); }
    else {
      parca(ctx, bas, sag, y, onX, 1); // kafesin sağ yüzünde sonlanır
      parca(ctx, sag, sol, y, onX, d.icAlan); // içeriden geçen alan: ayrışma ilerledikçe söner
      parca(ctx, sol, son, y, onX, 1); // kafesin sol yüzünden başlar
    }
    for (const x of OK_X) {
      if (x < onX + 6) continue;
      if (kafesSatiri(y) && x > sol && x < sag) continue;
      okBasi(ctx, x, y, 1);
    }
  }
}

// ----- levhalar -----
function cizLevhalar(ctx, a) {
  kat(ctx, a, () => {
    for (const [x0, c, isaret, yx] of [[8, MAVI, -1, SOL_X], [565, KIRMIZI, +1, SAG_X]]) {
      yuvarlakDikdortgen(ctx, x0, 36, 12, 328, 4); ctx.fillStyle = alfaRenk(c, 0.22); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.stroke();
      for (const y of SATIRLAR) yuk(ctx, yx, y, isaret, 8);
    }
  });
}

// ----- algılayıcı (elektroskop) -----
function algilayici(ctx, cx, cy, tepki) {
  // kasa
  yuvarlakDikdortgen(ctx, cx - 26, cy - 10, 52, 54, 8); ctx.fillStyle = "rgba(255,255,255,0.93)"; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 2.5; ctx.stroke();
  // çubuk, topuz, yapraklar
  ctx.strokeStyle = KOYU; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(cx, cy - 24); ctx.lineTo(cx, cy + 8); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy - 31, 7, 0, TAM); ctx.fillStyle = "#C9CED6"; ctx.fill(); ctx.stroke();
  const th = yaprakAcisi(tepki) * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), L = 28;
  ctx.strokeStyle = KAHVE; ctx.lineWidth = 4.5;
  for (const y of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx, cy + 8); ctx.lineTo(cx + y * L * sn, cy + 8 + L * cs); ctx.stroke(); }
}

// ----- kafes -----
function cizKafes(ctx, a, ayrisma) {
  kat(ctx, a, () => {
    const { cx, y0, y1, yari } = KAFES, x0 = cx - yari, x1 = cx + yari;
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
  const { cx, yari } = KAFES, x0 = cx - yari, x1 = cx + yari;
  const sat = SATIRLAR.filter(kafesSatiri);
  const g = pencere(ayrisma, 0, 0.35);
  for (const y of sat) {
    yuk(ctx, x0 + 14 * (1 - ayrisma), y, +1, 8, g); // sol yüz (+): alana bakan (−) levhaya yakın taraf
    yuk(ctx, karistir(x0, x1, ayrisma), y, -1, 8, g); // elektronlar sola → sağa kayar, sağ yüzde (−)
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

export function ciz(ctx, w, h, kare) {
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
  etiket(ctx, "açıkta", ACIK_X, 292, { opaklik: adA, sinirW: w });
  etiket(ctx, "kafeste", KAFES.cx, 292, { opaklik: adA, sinirW: w });
  // alan durumu etiketleri
  if (ad === "field") etiket(ctx, "alan var", ACIK_X, 110, { renk: MOR, opaklik: pencere(p, 0.5, 0.75), sinirW: w });
  if (ad === "inside" || ad === "daily") {
    const a = ad === "inside" ? pencere(p, 0.05, 0.3) : 1;
    etiket(ctx, "alan var", ACIK_X, 110, { renk: MOR, opaklik: a, sinirW: w });
    etiket(ctx, "içte alan yok", KAFES.cx, 110, { renk: RENK.dogru, opaklik: a, sinirW: w });
  }
  if (ad === "rearrange") {
    etiket(ctx, "(+)", KAFES.cx - KAFES.yari - 30, 118, { renk: KIRMIZI, opaklik: pencere(p, 0.4, 0.7), sinirW: w });
    etiket(ctx, "(−)", KAFES.cx + KAFES.yari + 30, 118, { renk: MAVI, opaklik: pencere(p, 0.4, 0.7), sinirW: w });
  }
  // günlük kullanım örtüsü
  if (ad === "daily") cizGunluk(ctx, yumusat(pencere(p, 0, 0.3)), w);

  // evrenin tek mesajı
  const mesaj = { setup: "iki özdeş algılayıcı: açıkta ve kafeste", field: "alan var: yapraklar açılır",
    rearrange: "kafes yüzeyinde yükler ayrışır", inside: "dıştaki alan içeride sıfırlanır", daily: "araba, uçak: içindekiler güvende" }[ad];
  etiket(ctx, mesaj, w / 2, ad === "daily" ? 330 : 364, { opaklik: pencere(p, ad === "setup" ? 0.5 : 0.1, ad === "setup" ? 0.8 : 0.3), sinirW: w });
  ctx.restore();
}

export const model = { alanOnu, yukAyrismasi, icAlanOrani, algilayiciTepkisi, yaprakAcisi, durumAd };
