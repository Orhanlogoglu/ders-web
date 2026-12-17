// `rodPolarization` sahnesi (11. sınıf Elektrik ve Manyetizma, İndüksiyon akımı; PROGRAM DIŞI, niteliksel + ε = B·ℓ·v). Yalnızca web (Swift karşılığı yok).
// "Hareket emk'sı"nın başında: manyetik alanda hareket eden iletken telin uçlarında yük birikmesi (kutuplanma).
//
// Fizik: koordinat x sağa, y yukarı, z okuyucuya. B sayfaya girer (⊗, −z). Düşey tel (uzunluk ℓ) sağa v ile gider.
//   Tel içindeki serbest elektronlar da v ile gider; elektrona F = −e·v×B etkir: v×B = x̂×(−ẑ) = +ŷ → elektrona AŞAĞI (artı yüke YUKARI).
//   Elektronlar alt uca yığılır (−), üst uçta nötrleşmemiş artı iyonlar kalır (+). Ayrılan yükler tel boyunca E alanı oluşturur (üstten alta).
//   Denge: elektrik kuvveti manyetik kuvveti dengeler: e·E = e·v·B → E = v·B. Uçlar arası potansiyel farkı ε = E·ℓ = B·ℓ·v.
//   Sayı örneği (sahnede yazılı): B = 0,5 T, ℓ = 0,6 m, v = 2 m/s → E = 1,0 V/m, ε = 0,6 V.
// Evreler: rest, move, balance, result.
// Görünüş (Enerji ünitesi stili): tel 3B laboratuvarda (elektrik3d.js; WebGL yoksa 2B); alan işaretleri 3B'nin arkasında, yükler/oklar/yazılar önünde 2B.
import { yazi as yaziHam, zenginYazi as zenginHam, yaziGenisligi, alfaRenk, yumusat, sinirla, ok as okCiz, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "rest", duration: 4 },
  { name: "move", duration: 6 },
  { name: "balance", duration: 5 },
  { name: "result", duration: 4 },
];

// ---------- Model (saf işlevler) ----------
export const ORNEK = { B: 0.5, l: 0.6, v: 2 };
/** Denge alanı E = v·B (V/m). */
export const alanE = (v, B) => v * B;
/** Uçlar arası potansiyel farkı ε = B·ℓ·v (V). */
export const emk = (B, l, v) => B * l * v;
/** Elektrona etkiyen manyetik kuvvetin işareti (ekranda +1 aşağı): B ⊗ ve tel sağa → aşağı. */
export const elektronKuvvetYonu = (alan, hiz) => alan * hiz;       // alan: ⊗ = +1; hiz: sağ = +1 → +1 aşağı
/** Sahne durumu: telin x'i (px), yük ayrışması (0…1), denge alanı (0…1). */
export function durum(kare) {
  const gec = 6 * kare.ilerleme("move") + 5 * kare.ilerleme("balance") + 4 * kare.ilerleme("result");
  return {
    x: X0 + HIZ_PX * gec,
    ayrisma: yumusat(sinirla(kare.ilerleme("move") / 0.8)),
    alan: yumusat(sinirla(kare.ilerleme("balance") / 0.6)),
  };
}

// ---------- Çizim ----------
const MOR = etema.alan, KIRMIZI = etema.kuzey, MAVI = etema.guney, KUV = etema.kuvvet, HIZ = etema.hiz, INK = etema.yazi, SOLUK = etema.ikincil;
const ELEK = "#12857A";
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const zenginYazi = (ctx, m, x, y, s = {}) => zenginHam(ctx, m, x, y, { renk: INK, ...s });
const X0 = 130, HIZ_PX = 14, YU = 78, YA = 250, YO = (YU + YA) / 2, TEL_R = 12;   // telin ilk x'i, hız (px/s), üst/alt uç, orta
const NE = 10;                                                                    // elektron sayısı

function etik(ctx, metin, x, y, { renk = INK, boyut = 20, hiza = "center" } = {}) {
  const duz = metin.replace(/\*/g, "");
  const g = yaziGenisligi(ctx, duz, boyut, true) + 14, yy = Math.round(boyut * 1.2) + 4;
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0, y - yy / 2, g, yy, 7); ctx.fillStyle = "rgba(251,250,244,0.95)"; ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.6); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, metin, x0 + 7, y, { boyut, kalin: true, renk, taban: "middle" });
}
function alanIsaretleri(ctx) {
  ctx.save(); ctx.strokeStyle = alfaRenk(MOR, 0.5); ctx.lineWidth = 1.8;
  for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) {
    const x = 42 + i * 46, y = 82 + j * 56;
    ctx.beginPath(); ctx.arc(x, y, 6.5, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 3.6, y - 3.6); ctx.lineTo(x + 3.6, y + 3.6); ctx.moveTo(x - 3.6, y + 3.6); ctx.lineTo(x + 3.6, y - 3.6); ctx.stroke();
  }
  ctx.restore();
}
/** Elektron ve iyonlar: i. elektronun y'si ayrışmaya göre aşağı kayar (alt uçta yığılma, üst uç boşalır). */
function yukler(ctx, x, ayr) {
  const L = YA - YU;
  for (let i = 0; i < NE; i++) {
    const y0 = YU + 14 + (i * (L - 28)) / (NE - 1), yf = YU + 0.32 * L + (y0 - YU) * 0.68 + 6;
    const y = y0 + (yf - y0) * ayr, xo = x + (i % 2 ? 5 : -5);
    // artı iyonlar (sabit): soluk gri
    ctx.fillStyle = alfaRenk("#8A94A3", 0.9); zenginYazi(ctx, "+", x + (i % 2 ? -5 : 5), y0 + 1, { boyut: 16, kalin: true, renk: "#E8EBEF", hiza: "center", taban: "middle" });
    ctx.beginPath(); ctx.arc(xo, y, 7.5, 0, 7); ctx.fillStyle = MAVI; ctx.fill(); ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xo - 3.6, y); ctx.lineTo(xo + 3.6, y); ctx.stroke();
  }
}
function uclar(ctx, x, ayr) {
  if (ayr < 0.05) return;
  ctx.save(); ctx.globalAlpha *= ayr;
  for (const [y, yz, renk] of [[YU - 24, "+", KIRMIZI], [YA + 24, "−", MAVI]]) {
    ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.stroke();
    zenginYazi(ctx, yz, x, y + 1, { boyut: 26, kalin: true, renk, hiza: "center", taban: "middle" });
  }
  ctx.restore();
}
function serit(ctx, k1, k2, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  yuvarlakDikdortgen(ctx, 10, 298, 565, 88, 12); ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  zenginYazi(ctx, k1, 292, 326, { hiza: "center", taban: "middle", kalin: true });
  zenginYazi(ctx, k2, 292, 362, { hiza: "center", taban: "middle", kalin: true, renk: KUV });
  ctx.restore();
}

const BASLIK = { rest: "Alanda duran iletken tel", move: "Tel alanda hareket eder", balance: "Denge", result: "Sonuç: tel bir pil gibi" };
const SERIT = {
  rest: ["Tel durağan: elektronlar düzgün dağılmış.", "Uçlar arasında potansiyel farkı yok."],
  move: ["Tel *v* ile gider: elektronlara *F* = *q*·*v*·*B* etkir.", "Elektronlar alta toplanır: alt (−), üst (+)."],
  balance: ["Ayrılan yükler tel boyunca *E* alanı kurar.", "Denge: *q*·*E* = *q*·*v*·*B*  →  *E* = *v*·*B*"],
  result: ["*ε* = *E*·ℓ = *B*·ℓ·*v*", "*B* = 0,5 T, ℓ = 0,6 m, *v* = 2 m/s  →  *ε* = 0,6 V"],
};

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const ad = kare.faz, p = kare.oynayanIlerleme, d = durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  yuvarlakDikdortgen(ctx, 14, 44, w - 28, 246, 12); ctx.fillStyle = alfaRenk(MOR, 0.07); ctx.fill(); ctx.strokeStyle = alfaRenk(MOR, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  alanIsaretleri(ctx);
  const x = d.x;
  const boyutlu = lab?.ciz(ctx, (g) => { g.sil(x, YO, 0, TEL_R, YA - YU + 20, R3.bakir, 1, 0.8); });
  if (!boyutlu) {
    ctx.lineCap = "round"; ctx.strokeStyle = "#B8703A"; ctx.lineWidth = TEL_R * 2; ctx.beginPath(); ctx.moveTo(x, YU - 8); ctx.lineTo(x, YA + 8); ctx.stroke();
    ctx.strokeStyle = "#8A4F1F"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 7, YU - 8); ctx.lineTo(x - 7, YA + 8); ctx.stroke();
  }
  yukler(ctx, x, d.ayrisma);
  uclar(ctx, x, d.ayrisma);
  // hız oku (hareket başlayınca)
  if (kare.basladi("move")) {
    const a = ad === "move" ? yumusat(sinirla(p / 0.15)) : 1;
    ctx.save(); ctx.globalAlpha *= a; okCiz(ctx, x + 30, YU + 18, x + 86, YU + 18, { renk: HIZ, kalinlik: 5 }); zenginYazi(ctx, "*v*", x + 58, YU - 4, { boyut: 20, kalin: true, renk: HIZ, hiza: "center", taban: "middle" }); ctx.restore();
  }
  // manyetik kuvvet oku (elektrona, ayrışırken): aşağı
  if (kare.basladi("move") && !kare.basladi("balance")) {
    const a = yumusat(sinirla((p - 0.05) / 0.2));
    ctx.save(); ctx.globalAlpha *= a; okCiz(ctx, x - 40, YO - 24, x - 40, YO + 30, { renk: KUV, kalinlik: 5 }); etik(ctx, "*F*ₘ", x - 66, YO + 2, { renk: KUV, hiza: "right" }); ctx.restore();
  }
  // denge: iç alan okları (yukarıdan aşağı) ve iki kuvvet
  if (kare.basladi("balance")) {
    const a = ad === "balance" ? d.alan : 1;
    ctx.save(); ctx.globalAlpha *= a;
    okCiz(ctx, x + 44, YU + 36, x + 44, YA - 36, { renk: ELEK, kalinlik: 5 }); etik(ctx, "*E*", x + 70, YO, { renk: ELEK, hiza: "left" });
    // elektron üzerindeki kuvvetler: F_m aşağı (manyetik), F_e yukarı (elektrik); eşit uzunluk
    if (ad === "balance") {
      okCiz(ctx, x - 40, YO - 10, x - 40, YO + 40, { renk: KUV, kalinlik: 5 }); etik(ctx, "*F*ₘ", x - 66, YO + 28, { renk: KUV, hiza: "right" });
      okCiz(ctx, x - 40, YO - 10, x - 40, YO - 60, { renk: ELEK, kalinlik: 5 }); etik(ctx, "*F*ₑ", x - 66, YO - 38, { renk: ELEK, hiza: "right" });
    }
    ctx.restore();
  }
  // sonuç: ℓ ölçüsü ve potansiyel farkı
  if (kare.basladi("result")) {
    const a = ad === "result" ? yumusat(sinirla(p / 0.3)) : 1;
    ctx.save(); ctx.globalAlpha *= a;
    okCiz(ctx, x + 108, YO, x + 108, YU, { renk: SOLUK, kalinlik: 3, hale: false }); okCiz(ctx, x + 108, YO, x + 108, YA, { renk: SOLUK, kalinlik: 3, hale: false });
    etik(ctx, "ℓ", x + 108 + 22, YO, { renk: SOLUK, hiza: "left" });
    etik(ctx, "*ε* = *B*·ℓ·*v*", x - 34, YU + 18, { renk: etema.gerilim, hiza: "right" });
    ctx.restore();
  }
  etik(ctx, "*B*  ⊗", 528, 66, { renk: MOR });
  serit(ctx, SERIT[ad][0], SERIT[ad][1], yumusat(sinirla(p / 0.15)));
  ctx.restore();
  yazi(ctx, BASLIK[ad], 14, 22, { kalin: true, taban: "middle" });
  void ortam; void alan; void baslangic;
}

export const model = { alanE, emk, elektronKuvvetYonu, durum };
