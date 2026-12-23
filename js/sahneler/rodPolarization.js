// `rodPolarization` sahnesi (11. sınıf Elektrik ve Manyetizma, İndüksiyon akımı; PROGRAM DIŞI, niteliksel + ε = B·ℓ·v). Yalnızca web (Swift karşılığı yok).
// "Hareket emk'sı"nın başında: manyetik alanda hareket eden iletken telin uçlarında yük birikmesi (kutuplanma).
//
// Fizik: koordinat x sağa, y yukarı, z okuyucuya. B sayfaya girer (⊗, −z). Düşey tel (uzunluk ℓ) sağa v ile gider.
//   Tel içindeki serbest elektronlar da v ile gider; elektrona F = −e·v×B etkir: v×B = x̂×(−ẑ) = +ŷ → elektrona AŞAĞI (artı yüke YUKARI).
//   Elektronlar alt uca yığılır (−), üst uçta nötrleşmemiş artı iyonlar kalır (+). Ayrılan yükler tel boyunca E alanı oluşturur (üstten alta).
//   Denge: elektrik kuvveti manyetik kuvveti dengeler: e·E = e·v·B → E = v·B. Uçlar arası potansiyel farkı ε = E·ℓ = B·ℓ·v.
//   Sayı örneği (sahnede yazılı): B = 0,5 T, ℓ = 0,6 m, v = 2 m/s → E = 1,0 V/m, ε = 0,6 V.
// Evreler: rest, move, balance, result.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { alfaRenk, yumusat, sinirla } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, pano, yukIsareti, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi, etik, yay, sayfaSimge } from "./_manyetikKuvvet.js";
import { hat } from "./_induksiyon.js";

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
const ELEK = TC.surtunme;                                                         // elektrik alanı E
const X0 = 130, HIZ_PX = 14, YU = 78, YA = 250, YO = (YU + YA) / 2, TEL_R = 12;   // telin ilk x'i, hız (px/s), üst/alt uç, orta
const NE = 10;                                                                    // elektron sayısı

function alanIsaretleri(ctx) {
  for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) sayfaSimge(ctx, 42 + i * 46, 82 + j * 56, -1, { r: 6.5, a: 0.55 });
}
/** İletken tel: perspektifli silindir. */
function iletken(ctx, x) {
  const y0 = YU - 8, y1 = YA + 8;
  ctx.fillStyle = TC.alt; ctx.fillRect(x - TEL_R, y0, 2 * TEL_R, y1 - y0);
  ctx.fillStyle = alfaRenk(TC.cizgi, 0.1); ctx.fillRect(x - TEL_R, y0, 2 * TEL_R, y1 - y0);
  hat(ctx, [[x - TEL_R, y0], [x - TEL_R, y1]], TC.cizgi, 2); hat(ctx, [[x + TEL_R, y0], [x + TEL_R, y1]], TC.cizgi, 2);
  yay(ctx, x, y0, TEL_R, 5, 0, Math.PI * 2, TC.cizgi, 1.6);
  yay(ctx, x, y1, TEL_R, 5, 0, Math.PI, TC.cizgi, 2);
}
/** Elektron ve iyonlar: i. elektronun y'si ayrışmaya göre aşağı kayar (alt uçta yığılma, üst uç boşalır). */
function yukler(ctx, x, ayr) {
  const L = YA - YU;
  for (let i = 0; i < NE; i++) {
    const y0 = YU + 14 + (i * (L - 28)) / (NE - 1), yf = YU + 0.32 * L + (y0 - YU) * 0.68 + 6;
    const y = y0 + (yf - y0) * ayr, xo = x + (i % 2 ? 5 : -5);
    // artı iyonlar (sabit): soluk
    yazi(ctx, "+", x + (i % 2 ? -5 : 5), y0 + 1, { boyut: 18, ag: 700, renk: TC.kuvvet, hiza: "center" });
    yukIsareti(ctx, xo, y, -1, 7);
  }
}
function uclar(ctx, x, ayr) {
  if (ayr < 0.05) return;
  yukIsareti(ctx, x, YU - 26, 1, 14, ayr); yukIsareti(ctx, x, YA + 28, -1, 14, ayr);
}
function serit(ctx, k1, k2, a) {
  saydam(ctx, a, () => {
    pano(ctx, 10, 298, 565, 88, 12);
    yazi(ctx, k1, 292, 326, { hiza: "center", ag: 700 });
    yazi(ctx, k2, 292, 362, { hiza: "center", ag: 700, renk: TC.konum });
  });
}

const BASLIK = { rest: "Alanda duran iletken tel", move: "Tel alanda hareket eder", balance: "Denge", result: "Sonuç: tel bir pil gibi" };
const SERIT = {
  rest: ["Tel durağan: elektronlar düzgün dağılmış.", "Uçlar arasında potansiyel farkı yok."],
  move: ["Tel *v* ile gider: elektronlara *F* = *q*·*v*·*B* etkir.", "Elektronlar alta toplanır: alt (−), üst (+)."],
  balance: ["Ayrılan yükler tel boyunca *E* alanı kurar.", "Denge: *q*·*E* = *q*·*v*·*B*  →  *E* = *v*·*B*"],
  result: ["*ε* = *E*·ℓ = *B*·ℓ·*v*", "*B* = 0,5 T, ℓ = 0,6 m, *v* = 2 m/s  →  *ε* = 0,6 V"],
};

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const ad = kare.faz, p = kare.oynayanIlerleme, d = durum(kare);
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  pano(ctx, 14, 44, w - 28, 246, 12);
  alanIsaretleri(ctx);
  const x = d.x;
  iletken(ctx, x);
  yukler(ctx, x, d.ayrisma);
  uclar(ctx, x, d.ayrisma);
  // hız oku (hareket başlayınca)
  if (kare.basladi("move")) {
    saydam(ctx, ad === "move" ? yumusat(sinirla(p / 0.15)) : 1, () => { okCiz(ctx, x + 30, YU + 18, x + 86, YU + 18, TC.cizgi, 3.4); etik(ctx, "*v*", x + 58, YU - 6); });
  }
  // manyetik kuvvet oku (elektrona, ayrışırken): aşağı
  if (kare.basladi("move") && !kare.basladi("balance")) {
    saydam(ctx, yumusat(sinirla((p - 0.05) / 0.2)), () => { okCiz(ctx, x - 40, YO - 24, x - 40, YO + 30, TC.kuvvet, 4); etik(ctx, "*F*ₘ", x - 54, YO + 2, { renk: TC.kuvvet, hiza: "right" }); });
  }
  // denge: iç alan okları (yukarıdan aşağı) ve iki kuvvet
  if (kare.basladi("balance")) {
    saydam(ctx, ad === "balance" ? d.alan : 1, () => {
      okCiz(ctx, x + 44, YU + 36, x + 44, YA - 36, ELEK, 4); etik(ctx, "*E*", x + 62, YO, { renk: ELEK, hiza: "left" });
      // elektron üzerindeki kuvvetler: F_m aşağı (manyetik), F_e yukarı (elektrik); eşit uzunluk
      if (ad === "balance") {
        okCiz(ctx, x - 40, YO - 10, x - 40, YO + 40, TC.kuvvet, 4); etik(ctx, "*F*ₘ", x - 54, YO + 28, { renk: TC.kuvvet, hiza: "right" });
        okCiz(ctx, x - 40, YO - 10, x - 40, YO - 60, TC.kuvvet, 4); etik(ctx, "*F*ₑ", x - 54, YO - 38, { renk: TC.kuvvet, hiza: "right" });
      }
    });
  }
  // sonuç: ℓ ölçüsü ve potansiyel farkı
  if (kare.basladi("result")) {
    const a = ad === "result" ? yumusat(sinirla(p / 0.3)) : 1;
    saydam(ctx, a, () => {
      olcuDusey(ctx, x + 108, YU, YA, TC.konum, a);
      etik(ctx, "ℓ", x + 122, YO, { renk: TC.konum, hiza: "left" });
      etik(ctx, "*ε* = *B*·ℓ·*v*", x - 34, YU + 18, { hiza: "right" });
    });
  }
  etik(ctx, "*B*  ⊗", 528, 66, { renk: TC.konum });
  serit(ctx, SERIT[ad][0], SERIT[ad][1], yumusat(sinirla(p / 0.15)));
  yazi(ctx, BASLIK[ad], 16, 24, { ag: 800 });
  ctx.restore();
}

export const model = { alanE, emk, elektronKuvvetYonu, durum };
