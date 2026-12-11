// `electroscopeLeaves` sahnesi (11. sınıf Elektrik, Elektriksel Kuvvet): elektroskopta yaprak açısı.
// Nötr elektroskoba (−) çubuk yaklaşınca (dokunmadan) yapraklar açılır, uzaklaşınca kapanır; dokunmayla elektroskop (−)
// yüklenir ve yapraklar açık kalır; sonra (+) çubuk yapraklardaki fazla elektronu topuza çekip yaprakları kapatır, (−) çubuk
// yapraklarda daha çok elektron biriktirip daha çok açar. Yalnızca web: Swift karşılığı yok.
// Şekil dili: FizikDers/Content/assets/g11-elektrik-elektroskop-yukleme.png.
import { RENK, yumusat, sinirla, pencere, karistir, alfaRenk, yazi, yaziGenisligi, yuvarlakDikdortgen, etiket } from "../anim/cizim.js";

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
const MAVI = RENK.vurgu, KIRMIZI = RENK.kuvvet, GRI = "#6B7482", GRI_ACIK = "#F4F6F8", KAHVE = "#A65A00";
const TAM = Math.PI * 2;
const CX = 230, KNOB_Y = 190, KNOB_R = 34, PIVOT_Y = 300, YAPRAK_L = 70, KUTU = { x: 140, y: 256, w: 180, h: 130 };

function yuk(ctx, x, y, isaret, alfa = 1, r = 7) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const c = isaret > 0 ? KIRMIZI : MAVI;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAM); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.fillStyle = alfaRenk(c, 0.14); ctx.fill();
  ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y);
  if (isaret > 0) { ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); }
  ctx.lineCap = "round"; ctx.stroke();
  ctx.restore();
}
/** n adet yük: i. yuvanın saydamlığı sinirla(n − i). */
const yukler = (ctx, yuvalar, n, isaret, r = 7) => yuvalar.forEach((s, i) => yuk(ctx, s[0], s[1], isaret, sinirla(n - i), r));

const KNOB_YUVA = [0, 2, 4, 1, 3, 5].map((i) => [CX + 20 * Math.cos(-Math.PI / 2 + i * TAM / 6), KNOB_Y + 20 * Math.sin(-Math.PI / 2 + i * TAM / 6)]);

function elektroskopCiz(ctx, s) {
  // kutu ve yalıtkan tıkaç
  yuvarlakDikdortgen(ctx, KUTU.x, KUTU.y, KUTU.w, KUTU.h, 16); ctx.fillStyle = GRI_ACIK; ctx.fill(); ctx.strokeStyle = GRI; ctx.lineWidth = 3; ctx.stroke();
  yuvarlakDikdortgen(ctx, CX - 34, KUTU.y - 14, 68, 22, 6); ctx.fillStyle = "#707688"; ctx.fill();
  // çubuk ve yapraklar
  ctx.strokeStyle = "#151B26"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(CX, KNOB_Y + KNOB_R); ctx.lineTo(CX, PIVOT_Y); ctx.stroke();
  const th = s.aci * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th);
  ctx.strokeStyle = KAHVE; ctx.lineWidth = 7;
  for (const y of [-1, 1]) { ctx.beginPath(); ctx.moveTo(CX, PIVOT_Y); ctx.lineTo(CX + y * YAPRAK_L * sn, PIVOT_Y + YAPRAK_L * cs); ctx.stroke(); }
  // topuz
  ctx.beginPath(); ctx.arc(CX, KNOB_Y, KNOB_R, 0, TAM); ctx.fillStyle = "#C9CED6"; ctx.fill(); ctx.strokeStyle = "#151B26"; ctx.lineWidth = 4; ctx.stroke();
  // yükler: yaprak yükü (her yaprakta yarısı), topuz yükü
  const yaprakN = Math.abs(s.yaprak) / 2, yaprakIsaret = s.yaprak > 0 ? -1 : +1; // elektron fazlası → (−)
  for (const y of [-1, 1]) {
    const yuva = [0.3, 0.52, 0.74, 0.96].map((f) => [CX + y * (f * YAPRAK_L * sn + 14 * cs), PIVOT_Y + f * YAPRAK_L * cs - 14 * sn]);
    yukler(ctx, yuva, yaprakN, yaprakIsaret);
  }
  yukler(ctx, KNOB_YUVA, Math.abs(s.topuz), s.topuz > 0 ? -1 : +1, 8);
}

function cubukCiz(ctx, s, gorunur, isaret, elektronAkisi) {
  const alt = KNOB_Y - KNOB_R - 116 * s.d, ust = alt - 66;
  if (alt < 6) return; // çizim dışı
  const c = isaret > 0 ? KIRMIZI : MAVI;
  yuvarlakDikdortgen(ctx, CX - 20, ust, 40, 66, 10); ctx.fillStyle = alfaRenk(c, 0.13); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.stroke();
  for (const dy of [20, 46]) yuk(ctx, CX, ust + dy, isaret, 1, 9);
  const m = isaret > 0 ? "(+) çubuk" : "(−) çubuk";
  if ((ust + alt) / 2 > 24) yazi(ctx, m, CX + 32, (ust + alt) / 2, { renk: RENK.ikincilYazi, taban: "middle" });
  // dokunma: elektronlar çubuktan topuza geçer
  for (let j = 0; j < 3; j++) {
    const u = pencere(elektronAkisi, j * 0.2, j * 0.2 + 0.5);
    if (u > 0 && u < 1) { const y = karistir(KNOB_Y - KNOB_R - 10, KNOB_Y, yumusat(u)); yuk(ctx, CX + (j - 1) * 12, y, -1, 1 - pencere(u, 0.8, 1), 7); }
  }
}

export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const ad = kare.faz;
  ctx.save();
  elektroskopCiz(ctx, s);
  const cubukVar = kare.basladi("approach");
  if (cubukVar) cubukCiz(ctx, s, true, s.isaret, s.aktar);
  // durum kartı (sağ)
  const yuklu = s.E0 > 0.5;
  yazi(ctx, yuklu ? "Elektroskop: (−)" : "Elektroskop: nötr", 380, 80, { kalin: true, renk: yuklu ? MAVI : RENK.yazi, taban: "middle" });
  yazi(ctx, "Yaprak açısı", 380, 150, { renk: RENK.ikincilYazi, taban: "middle" });
  const p = kare.oynayanIlerleme ?? 1;
  const degisim = ad === "neutral" ? "değişmedi" : aciDegisimi(ad, p);
  const renk = degisim === "arttı" ? KIRMIZI : degisim === "azaldı" ? MAVI : RENK.ikincilYazi;
  const ok = degisim === "arttı" ? " ▲" : degisim === "azaldı" ? " ▼" : "";
  if (ad === "neutral") yazi(ctx, "yapraklar kapalı", 380, 185, { kalin: true, renk: RENK.ikincilYazi, taban: "middle" });
  else yazi(ctx, degisim + ok, 380, 185, { kalin: true, renk, taban: "middle" });
  ctx.restore();
}
