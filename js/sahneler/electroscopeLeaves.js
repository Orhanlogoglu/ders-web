// `electroscopeLeaves` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): elektroskopta yaprak açısı.
// Nötr elektroskoba (−) çubuk yaklaşınca (dokunmadan) yapraklar açılır, uzaklaşınca kapanır; dokunmayla elektroskop (−)
// yüklenir ve yapraklar açık kalır; sonra (+) çubuk yapraklardaki fazla elektronu topuza çekip yaprakları kapatır, (−) çubuk
// yapraklarda daha çok elektron biriktirip daha çok açar. Yalnızca web: Swift karşılığı yok.
// Şekil dili: FizikDers/Content/assets/g11-elektrik-elektroskop-yukleme.png.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, sinirla, pencere, karistir } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, yaz, saydam, alfaRenk, tebesirCiz, yukIsareti, kutu, pano, evre } from "../anim/teknikCizim.js";

export const fazlar = [
  { name: "neutral", duration: 2 },
  { name: "approach", duration: 4.5 },
  { name: "away", duration: 3 },
  { name: "touch", duration: 5.5 },
  { name: "opposite", duration: 4 },
  { name: "same", duration: 5 },
];

// ---------- Model (çizimden bağımsız) ----------
// Yük birimi: "elektron fazlası" (artı = elektron fazlası, eksi = elektron eksiği). Uzaklık d: 0 = topuza değer, 1 = etki sıfır, >1 uzakta.
export const K_ETKI = 4; // topuza dokunan (d = 0) çubuğun ayrıştırdığı en çok yük
export const E_YUKLU = 6; // dokunmayla elektroskoba geçen toplam elektron fazlası
export const ACI_ENCOK = 50; // yaprak açısı üst sınırı (derece)
export const D_YAKIN = 0.15, D_UZAK = 1.4; // çubuğun en yakın ve çizim dışı konumu

/** Çubuğun etkisiyle ayrışan yük miktarı: uzaklıkla monoton azalır, d ≥ 1'de 0. */
export const etkiMiktari = (d) => K_ETKI * (1 - sinirla(d, 0, 1)) ** 2;

/** Yaprak açısı (derece): yapraktaki yük büyüklüğünün monoton artan, 0–50° arasında yumuşak işlevi (yön yok: işaret önemsiz). */
export const yaprakAcisi = (yaprakYuku) => ACI_ENCOK * Math.tanh(Math.abs(yaprakYuku) / 6);

/** Elektroskop: E0 net elektron fazlası (0 = nötr), isaret çubuğun işareti (−1 / +1), d çubuk uzaklığı.
 *  Çubuk (−) ise elektronlar yapraklara itilir, (+) ise topuza çekilir. Yaprak + topuz = E0 (yük korunur). */
export function elektroskop(E0, isaret, d) {
  const k = etkiMiktari(d);
  const yaprak = E0 / 2 - isaret * k, topuz = E0 / 2 + isaret * k;
  return { yaprak, topuz, toplam: yaprak + topuz, aci: yaprakAcisi(yaprak) };
}
/** Açının çubuk uzaklığına bağlılığı (verilen E0 ve çubuk işaretiyle): "yaprakAcisi(uzaklik)". */
export const yaprakAcisiUzaklik = (d, E0 = 0, isaret = -1) => elektroskop(E0, isaret, d).aci;

/** Evre adı ve evre ilerlemesi (0…1) → durum. Her evre öncekinin bitmiş hâlinden sürer. */
export function durumAd(ad, p) {
  const ease = (a, b, t) => karistir(a, b, yumusat(sinirla(t)));
  let d = D_UZAK, E0 = 0, isaret = -1, aktar = 0; // aktar: temas sırasında elektron akışı ilerlemesi
  switch (ad) {
    case "approach": d = ease(D_UZAK, D_YAKIN, p); break;
    case "away": d = ease(D_YAKIN, D_UZAK, p); break;
    case "touch": {
      const u = pencere(p, 0, 0.4), v = pencere(p, 0.4, 0.7), c = pencere(p, 0.7, 1);
      d = p < 0.7 ? ease(D_UZAK, 0, u) : ease(0, D_UZAK, c); E0 = E_YUKLU * yumusat(v); aktar = v; break;
    }
    case "opposite": E0 = E_YUKLU; isaret = +1; d = ease(D_UZAK, D_YAKIN, p); break;
    case "same":
      E0 = E_YUKLU;
      if (p < 0.3) { isaret = +1; d = ease(D_YAKIN, D_UZAK, p / 0.3); } else d = ease(D_UZAK, D_YAKIN, (p - 0.3) / 0.7);
      break;
    default: break; // neutral
  }
  return { d, E0, isaret, aktar, ...elektroskop(E0, isaret, d) };
}
export const durum = (kare) => durumAd(kare.faz, kare.oynayanIlerleme ?? 1);

/** "arttı" | "azaldı" | "değişmedi": evrenin başındaki açıyla şimdiki açının karşılaştırması (1° eşiği). */
export function aciDegisimi(ad, p) {
  const fark = durumAd(ad, p).aci - durumAd(ad, 0).aci;
  return fark > 1 ? "arttı" : fark < -1 ? "azaldı" : "değişmedi";
}

// ---------- Çizim ----------
const TAM = Math.PI * 2;
const CX = 230, KNOB_Y = 190, KNOB_R = 34, PIVOT_Y = 300, YAPRAK_L = 70, KUTU = { x: 118, y: 256, w: 224, h: 130 };

const yuk = (ctx, x, y, isaret, alfa = 1, r = 7) => yukIsareti(ctx, x, y, isaret, r, alfa);
/** n adet yük: i. yuvanın saydamlığı sinirla(n − i). */
const yukler = (ctx, yuvalar, n, isaret, r = 7) => yuvalar.forEach((s, i) => yuk(ctx, s[0], s[1], isaret, sinirla(n - i), r));

const KNOB_YUVA = [0, 2, 4, 1, 3, 5].map((i) => [CX + 20 * Math.cos(-Math.PI / 2 + i * TAM / 6), KNOB_Y + 20 * Math.sin(-Math.PI / 2 + i * TAM / 6)]);

function elektroskopCiz(ctx, s) {
  const th = s.aci * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th);
  // fanus ve yalıtkan tıkaç
  pano(ctx, KUTU.x, KUTU.y, KUTU.w, KUTU.h, 16);
  kalem(ctx, [[KUTU.x + 12, KUTU.y + 18], [KUTU.x + 12, KUTU.y + KUTU.h - 22]], alfaRenk(TC.cizgi, 0.35), 2);
  kutu(ctx, CX - 34, KUTU.y - 14, 68, 22, { r: 6, renk: TC.soluk, dolgu: alfaRenk(TC.soluk, 0.45) });
  // çubuk
  kalem(ctx, [[CX, KNOB_Y + KNOB_R], [CX, PIVOT_Y]], TC.cizgi, 5);
  // yapraklar: kapalıyken de iki ince levha olarak görünür
  for (const y of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(CX, PIVOT_Y);
    ctx.lineTo(CX + y * (YAPRAK_L * sn + 3.5 * cs), PIVOT_Y + YAPRAK_L * cs - 3.5 * sn);
    ctx.lineTo(CX + y * (YAPRAK_L * sn + 0.5 * cs), PIVOT_Y + YAPRAK_L * cs - 0.5 * sn);
    ctx.closePath(); ctx.fillStyle = TC.konum; ctx.fill(); tebesirCiz(ctx, TC.konum, 3);
  }
  // topuz
  ctx.beginPath(); ctx.arc(CX, KNOB_Y, KNOB_R, 0, TAM); ctx.fillStyle = TC.kart; ctx.fill(); ctx.fillStyle = alfaRenk(TC.cizgi, 0.1); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.6);
  // yükler: yaprak yükü (her yaprakta yarısı), topuz yükü
  const yaprakN = Math.abs(s.yaprak) / 2, yaprakIsaret = s.yaprak > 0 ? -1 : +1; // elektron fazlası → (−)
  for (const y of [-1, 1]) {
    const yuva = [0.3, 0.52, 0.74, 0.96].map((f) => [CX + y * (f * YAPRAK_L * sn + 15 * cs), PIVOT_Y + f * YAPRAK_L * cs - 15 * sn]);
    yukler(ctx, yuva, yaprakN, yaprakIsaret);
  }
  yukler(ctx, KNOB_YUVA, Math.abs(s.topuz), s.topuz > 0 ? -1 : +1, 8);
}

/** Yüklü çubuk. alfa: işaret değişirken yumuşak belirme. */
function cubukCiz(ctx, s, isaret, elektronAkisi) {
  const alt = KNOB_Y - KNOB_R - 116 * s.d, ust = alt - 66;
  if (alt < 6) return; // çizim dışı
  const c = isaret > 0 ? TC.kuvvet : TC.hiz;
  saydam(ctx, sinirla((alt - 6) / 40), () => {
    kutu(ctx, CX - 20, ust, 40, 66, { r: 14, renk: c, dolgu: alfaRenk(c, 0.14) });
    for (const dy of [20, 46]) yuk(ctx, CX, ust + dy, isaret, 1, 9);
    yaz(ctx, isaret > 0 ? "(+) çubuk" : "(−) çubuk", CX + 32, Math.max((ust + alt) / 2, 20), { renk: TC.soluk });
  });
  // dokunma: elektronlar çubuktan topuza geçer
  for (let j = 0; j < 3; j++) {
    const u = pencere(elektronAkisi, j * 0.2, j * 0.2 + 0.5);
    if (u > 0 && u < 1) { const y = karistir(KNOB_Y - KNOB_R - 10, KNOB_Y, yumusat(u)); yuk(ctx, CX + (j - 1) * 12, y, -1, 1 - pencere(u, 0.8, 1), 7); }
  }
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const ad = kare.faz;
  zemin(ctx, w, h, acilisOrani(kare));
  elektroskopCiz(ctx, s);
  if (kare.basladi("approach")) cubukCiz(ctx, s, s.isaret, s.aktar);
  // durum panosu (sağ)
  const p = kare.oynayanIlerleme ?? 1;
  const yuklu = s.E0 > 0.5;
  pano(ctx, 366, 58, 205, 190);
  yaz(ctx, "Elektroskop:", 380, 84, { ag: 700 });
  yaz(ctx, yuklu ? "(−) yüklü" : "nötr", 380, 112, { ag: 800, renk: yuklu ? TC.hiz : TC.cizgi });
  yaz(ctx, "Yaprak açısı", 380, 158, { renk: TC.soluk });
  const degisim = ad === "neutral" ? "değişmedi" : aciDegisimi(ad, p);
  const ok = degisim === "arttı" ? " ▲" : degisim === "azaldı" ? " ▼" : "";
  if (ad === "neutral") yaz(ctx, "kapalı", 380, 188, { ag: 800, renk: TC.konum });
  else yaz(ctx, degisim + ok, 380, 188, { ag: 800, renk: degisim === "değişmedi" ? TC.soluk : TC.konum });
  // yaprak açısı göstergesi
  const th = s.aci * Math.PI / 180;
  for (const y of [-1, 1]) kalem(ctx, [[470, 208], [470 + y * 34 * Math.sin(th), 208 + 34 * Math.cos(th)]], TC.konum, 3);
}
