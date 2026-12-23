// `faradayCage` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet; FİZ.11.2.3): Faraday kafesi, içte alan yok.
// Üstte (+), altta (−) yüklü levha; aralarında düzgün DÜŞEY alan (yukarıdan aşağı, +'dan −'ye). Ortada iki özdeş algılayıcı
// (elektroskop): biri açıkta, biri iletken tel örgü kafesin içinde; çubukları alana paraleldir, bu yüzden alan yükleri
// çubuk boyunca ayırır: elektronlar alana zıt yönde, (+) üst levhaya doğru kayar → topuz (−), yapraklar (+); yapraklar
// birbirini iter, açılır. Alan kafese ulaşınca iletken yüzeyde elektronlar üst yüze toplanır (üst yüz (−), alt yüz (+));
// bu yük dağılımı içerideki alanı sıfırlar: çizgiler üst yüzdeki (−) yüklerde biter, alt yüzdeki (+) yüklerden yeniden
// başlar, kafesin içinde çizgi ve tepki yok. Son evre: günlük kullanım (araba, mikrodalga fırın, kablo örgüsü).
// Hesap yok. Yalnızca web: Swift karşılığı yok.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, yaz, saydam, alfaRenk, tebesir, tebesirCiz, yukIsareti, kart, kutu, pano } from "../anim/teknikCizim.js";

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
const MOR = TC.konum, KIRMIZI = TC.kuvvet, MAVI = TC.hiz; // MOR adı: alan E (sarı)
const OK_Y = [66, 100, 280, 312]; // ok başı konumları

const yuk = (ctx, x, y, isaret, r = 8, alfa = 1) => yukIsareti(ctx, x, y, isaret, r, alfa);

// ----- alan çizgileri (yukarıdan aşağı) -----
function okBasi(ctx, x, y, alfa) { // aşağı bakan ok başı
  saydam(ctx, alfa, () => {
    ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.lineTo(x - 5.5, y - 6); ctx.lineTo(x + 5.5, y - 6); ctx.closePath(); ctx.fillStyle = tebesir(ctx, MOR, "yazi"); ctx.fill();
  });
}
function parca(ctx, ya, yb, x, onY, alfa) { // ya < yb (yukarıdan aşağı) çizgi parçası; onY'ye kadar görünür
  const a = ya, b = Math.min(yb, onY);
  if (!(b > a) || !(alfa > 0)) return;
  saydam(ctx, alfa, () => kalem(ctx, [[x, a], [x, b]], alfaRenk(MOR, 0.8), 1.8));
}
const kafesKolonu = (x) => x > KAFES.cx - KAFES.yari && x < KAFES.cx + KAFES.yari;

function cizAlan(ctx, d) {
  if (d.onu <= 0) return;
  const bas = ALAN_Y0 + 9, son = ALAN_Y1 - 9, onY = karistir(bas, son, d.onu);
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
  saydam(ctx, a, () => {
    for (const [y0, c, isaret] of [[UST_Y, KIRMIZI, +1], [ALT_Y, MAVI, -1]]) {
      kutu(ctx, 8, y0, 569, KALIN, { r: 4, renk: c, dolgu: alfaRenk(c, 0.18) });
      for (const x of KOLONLAR) yuk(ctx, x, y0 + KALIN / 2, isaret, 7);
    }
  });
}

// ----- algılayıcı (elektroskop) -----
function algilayici(ctx, cx, cy, tepki) {
  const th = yaprakAcisi(tepki) * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), L = 28;
  // kasa (cam kap)
  kutu(ctx, cx - 26, cy - 10, 52, 54, { r: 8, renk: TC.soluk, dolgu: alfaRenk(TC.cizgi, 0.06) });
  // çubuk, topuz, yapraklar
  kalem(ctx, [[cx, cy - 24], [cx, cy + 8]], TC.cizgi, 3);
  ctx.beginPath(); ctx.arc(cx, cy - 31, 7, 0, TAM); ctx.fillStyle = TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.2);
  for (const y of [-1, 1]) kalem(ctx, [[cx + y * 1.5, cy + 8], [cx + y * (L * sn + 1.5), cy + 8 + L * cs]], TC.ivme, 3.6);
  // yük ayrışması: topuzda (−), yapraklarda (+); toplam 0
  const q = elektroskopYuku(tepki);
  if (q.yapraklar > 0) {
    for (const x of [-1, 1]) yuk(ctx, cx + x * 13, cy - 44, -1, 6.5, -q.topuz);
    for (const y of [-1, 1]) yuk(ctx, cx + y * (0.62 * L * sn + 11), cy + 8 + 0.62 * L * cs, +1, 6.5, q.yapraklar);
  }
}

// ----- kafes -----
function cizKafes(ctx, a) {
  saydam(ctx, a, () => {
    const { cx, y0, y1, yari } = KAFES, x0 = cx - yari, x1 = cx + yari;
    ctx.beginPath();
    for (let k = 1; k < 10; k++) { ctx.moveTo(x0 + k * GOZ, y0); ctx.lineTo(x0 + k * GOZ, y1); ctx.moveTo(x0, y0 + k * GOZ); ctx.lineTo(x1, y0 + k * GOZ); }
    tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.4), 1.2);
    ctx.beginPath(); ctx.rect(x0, y0, 2 * yari, y1 - y0); tebesirCiz(ctx, TC.cizgi, 3);
  });
}
/** Kırık çizgi üzerinde oranla (0…1) ilerleyen nokta. */
function yolda(n, o) {
  const b = n.slice(1).map((q, i) => Math.hypot(q[0] - n[i][0], q[1] - n[i][1]));
  let k = o * b.reduce((t, u) => t + u, 0);
  for (let i = 0; i < b.length; i++) {
    if (k <= b[i] && b[i] > 0) return [n[i][0] + (n[i + 1][0] - n[i][0]) * k / b[i], n[i][1] + (n[i + 1][1] - n[i][1]) * k / b[i]];
    k -= b[i];
  }
  return n[n.length - 1];
}
function cizKafesYukleri(ctx, ayrisma) {
  if (!(ayrisma > 0)) return;
  const { cx, y0, y1 } = KAFES;
  const g = pencere(ayrisma, 0, 0.35);
  for (const x of KOLONLAR.filter(kafesKolonu)) {
    yuk(ctx, x, y1 - 14 * (1 - ayrisma), +1, 8, g); // alt yüz (+): geride kalan, yüzeye yerleşir
    // elektronlar iletken yüzeyden ayrılmaz: alt yüzden yan kenara, oradan yukarı, üst yüzde yerine → üst yüz (−)
    const yan = cx + (x < cx - 1 ? -1 : 1) * KAFES.yari;
    const [ex, ey] = yolda([[x, y1], [yan, y1], [yan, y0], [x, y0]], ayrisma);
    yuk(ctx, ex, ey, -1, 8, g);
  }
}

// ----- günlük kullanım -----
const sekil = (ctx, nk, renk = TC.cizgi, kal = 2.4, dolgu = alfaRenk(TC.cizgi, 0.12)) => {
  ctx.beginPath(); nk.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = dolgu; ctx.fill(); ctx.lineJoin = "round"; tebesirCiz(ctx, renk, kal);
};
const cember = (ctx, x, y, r, renk = TC.cizgi, kal = 2, dolgu = TC.alt) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = dolgu; ctx.fill(); tebesirCiz(ctx, renk, kal); };
function yildirim(ctx, x, y) { kalem(ctx, [[x + 14, y], [x, y + 30], [x + 11, y + 30], [x - 4, y + 56]], TC.konum, 3.4); }
function araba(ctx, cx, cy) {
  yildirim(ctx, cx + 4, cy - 84);
  sekil(ctx, [[cx - 58, cy + 32], [cx - 58, cy + 6], [cx - 34, cy - 4], [cx - 20, cy - 26], [cx + 20, cy - 26], [cx + 38, cy - 4], [cx + 58, cy + 6], [cx + 58, cy + 32]]);
  cember(ctx, cx - 2, cy - 10, 7); // içerideki yolcu
  for (const x of [-34, 34]) cember(ctx, cx + x, cy + 34, 11, TC.cizgi, 2.4);
  // yük gövdenin dışından akar
  kalem(ctx, [[cx + 2, cy - 31], [cx - 24, cy - 31], [cx - 38, cy - 9], [cx - 62, cy + 1], [cx - 62, cy + 46]], TC.cizgi, 2.2, { kesik: [6, 5] });
}
function ucak(ctx, cx, cy) {
  yildirim(ctx, cx - 14, cy - 80);
  kalem(ctx, [[cx - 8, cy - 27], [cx - 36, cy - 12], [cx - 56, cy - 30], [cx - 66, cy - 30], [cx - 66, cy + 30]], TC.cizgi, 2.2, { kesik: [6, 5] }); // yük gövdenin dışından akar
  sekil(ctx, [[cx - 4, cy - 6], [cx - 30, cy - 30], [cx - 18, cy - 30], [cx + 18, cy - 6]]); // arka kanat
  sekil(ctx, [[cx - 60, cy + 4], [cx - 62, cy - 22], [cx - 50, cy - 22], [cx - 36, cy - 6], [cx + 42, cy - 6], [cx + 58, cy + 2], [cx + 60, cy + 10], [cx + 44, cy + 16], [cx - 44, cy + 16]], TC.cizgi, 2.4, TC.kart); // gövde
  sekil(ctx, [[cx - 8, cy + 10], [cx - 36, cy + 42], [cx - 22, cy + 42], [cx + 20, cy + 10]]); // ön kanat
  for (const x of [-22, -6, 10, 26, 42]) cember(ctx, cx + x, cy + 3, 3.4, TC.cizgi, 1.4);
}
function mikrodalga(ctx, cx, cy) {
  kutu(ctx, cx - 61, cy - 36, 122, 78, { r: 8 });
  const x0 = cx - 50, y0 = cy - 26, gw = 70, gh = 58; // kapak penceresi: metal ızgara
  ctx.beginPath();
  for (let k = 1; k < 7; k++) { ctx.moveTo(x0 + k * 10, y0); ctx.lineTo(x0 + k * 10, y0 + gh); }
  for (let k = 1; k < 6; k++) { ctx.moveTo(x0, y0 + k * gh / 6); ctx.lineTo(x0 + gw, y0 + k * gh / 6); }
  tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.55), 1.2);
  ctx.beginPath(); ctx.rect(x0, y0, gw, gh); tebesirCiz(ctx, TC.cizgi, 2);
  for (const dy of [-16, 3, 22]) cember(ctx, cx + 42, cy + dy, 6); // düğmeler
}
function kablo(ctx, cx, cy) {
  cember(ctx, cx, cy, 52, TC.soluk, 3, TC.kart); // dış kılıf
  cember(ctx, cx, cy, 42, TC.cizgi, 2.2); // metal örgü
  ctx.beginPath();
  for (let i = 0; i < 28; i++) { const a = i * TAM / 28; ctx.moveTo(cx + 34 * Math.cos(a), cy + 34 * Math.sin(a)); ctx.lineTo(cx + 42 * Math.cos(a + 0.3), cy + 42 * Math.sin(a + 0.3)); }
  tebesirCiz(ctx, TC.cizgi, 1.3);
  cember(ctx, cx, cy, 32, TC.soluk, 1.8, TC.kart); // yalıtkan
  cember(ctx, cx, cy, 12, TC.ivme, 2.4, alfaRenk(TC.ivme, 0.6)); // iç iletken
}
function cizGunluk(ctx, a, w, h) {
  saydam(ctx, a, () => {
    zemin(ctx, w, h);
    yaz(ctx, "Michael Faraday: Faraday kafesi", w / 2, 36, { ag: 800, capa: "center" });
    const kartlar = [{ cx: 78, ad: "Araba", f: araba }, { cx: 221, ad: "Uçak", f: ucak }, { cx: 364, ad: "Mikrodalga", f: mikrodalga }, { cx: 507, ad: "Kablo", f: kablo }];
    for (const k of kartlar) {
      pano(ctx, k.cx - 68, 64, 136, 228, 14);
      k.f(ctx, k.cx, 162);
      yaz(ctx, k.ad, k.cx, 264, { ag: 700, capa: "center" });
    }
  });
}

const MESAJ = { setup: "iki özdeş algılayıcı: açıkta ve kafeste", field: "alan yükleri ayırır: topuz (−), yapraklar (+)",
  rearrange: "kafeste üst yüz (−), alt yüz (+)", inside: "dıştaki alan içeride sıfırlanır", daily: "araba, uçak: içindekiler güvende" };

export function ciz(ctx, w, h, kare) {
  const ad = kare.faz, p = kare.oynayanIlerleme ?? 1, d = durum(kare), i = kare.indeks;
  zemin(ctx, w, h, acilisOrani(kare));
  const girdi = i === 0 ? yumusat(pencere(p, 0, 0.5)) : 1; // setup: sahne belirir
  cizLevhalar(ctx, girdi);
  cizAlan(ctx, d);
  cizKafes(ctx, girdi);
  saydam(ctx, girdi, () => {
    algilayici(ctx, ACIK_X, CY, d.acik);
    algilayici(ctx, KAFES.cx, CY, d.kafes);
  });
  cizKafesYukleri(ctx, d.ayrisma);

  // adlar
  const adA = i === 0 ? pencere(p, 0.4, 0.8) : 1;
  kart(ctx, "açıkta", ACIK_X, 270, { a: adA, w });
  kart(ctx, "kafeste", KAFES.cx, 270, { a: adA, w });
  // alan durumu etiketleri
  const sonen = 1 - pencere(p, 0, 0.1);
  if (ad === "field") kart(ctx, "alan var", ACIK_X, 82, { renk: MOR, a: pencere(p, 0.5, 0.75), w });
  if (ad === "rearrange") kart(ctx, "alan var", ACIK_X, 82, { renk: MOR, a: 1, w });
  if (ad === "inside" || ad === "daily") {
    const a = ad === "inside" ? pencere(p, 0.05, 0.3) : 1;
    kart(ctx, "alan var", ACIK_X, 82, { renk: MOR, a: 1, w });
    kart(ctx, "içte alan yok", KAFES.cx, 82, { renk: TC.cizgi, a, w });
  }
  if (ad === "rearrange" || ad === "inside") {
    const a = ad === "rearrange" ? pencere(p, 0.4, 0.7) : sonen;
    kart(ctx, "(−)", KAFES.cx - KAFES.yari - 32, KAFES.y0 - 4, { renk: MAVI, a, w });
    kart(ctx, "(+)", KAFES.cx - KAFES.yari - 32, KAFES.y1 + 4, { renk: KIRMIZI, a, w });
  }
  // günlük kullanım örtüsü
  if (ad === "daily") cizGunluk(ctx, yumusat(pencere(p, 0, 0.3)), w, h);

  // evrenin tek mesajı
  const my = (n) => (n === "daily" ? 330 : 370);
  if (i > 0) { const o = fazlar[i - 1].name; kart(ctx, MESAJ[o], w / 2, my(o), { a: sonen, w }); }
  kart(ctx, MESAJ[ad], w / 2, my(ad), { a: pencere(p, ad === "setup" ? 0.5 : 0.1, ad === "setup" ? 0.8 : 0.3), w });
}

export const model = { alanOnu, yukAyrismasi, icAlanOrani, algilayiciTepkisi, yaprakAcisi, durumAd, elektroskopYuku, kafesYuku };
