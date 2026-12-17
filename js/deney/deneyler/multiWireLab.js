// İki düz telin ortasındaki bileşke alan: multiWireLab deneyi (11. sınıf, "Manyetik alan"). Yalnızca web.
// Düzenek: sayfaya dik iki paralel tel, aralarında d; alan ölçer tam ortada (her telden d/2 uzakta). "Ölçüm al" denince ölçer
// 0'dan ölçülen değere çıkar (1,5 s). Ölçülen: bileşke alanın "yukarı" bileşeni (hata %2).
// Fizik: her telin alanı B = 2·k·I/(d/2) = 40·I/d (μT; I A, d cm). Tel 1 solda, tel 2 sağda; pozitif akım ⊙ (okuyucuya).
//   Ortada tel 1'in alanı yukarı, tel 2'nin alanı aşağı: B = 40·(I₁ − I₂)/d. I₂ negatif ⊗ (zıt yönlü) → alanlar toplanır.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { cizSahne } from "../../simulasyonlar/multiWireLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#7A3FB5";

export const tanim = {
  id: "multiWireLab",
  baslik: "İki düz telin ortasındaki bileşke alan",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "I1", ad: "Tel 1'in akımı (⊙)", simge: "*I*₁", birim: "A", aralik: [1, 10], adim: 1, varsayilan: 6 },
    { id: "I2", ad: "Tel 2'nin akımı (+ aynı yön, − zıt yön)", simge: "*I*₂", birim: "A", aralik: [-10, 10], adim: 1, varsayilan: 4 },
    { id: "d", ad: "Teller arası uzaklık", simge: "*d*", birim: "cm", aralik: [4, 12], adim: 1, varsayilan: 9 },
  ],
  olculen: [
    { id: "B", ad: "Ortadaki bileşke alan (yukarı yönlü +)", simge: "*B*", birim: "μT", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "I2", y: "B" },                                   // doğru, eğim −40/d, I₂ = I₁'de sıfırdan geçer
    { x: "I1", y: "B" },                                   // doğru, eğim +40/d
    { x: "d", y: "B", xDonusum: "ters" },                  // doğru, eğim 40·(I₁ − I₂)
  ],
  formuller: ["*B*ᵢ = 2*k*·*I*ᵢ / *d*ᵢ", "**B** = **B**₁ + **B**₂", "*k* = 10⁻⁷ N/A²"],
  sorular: [
    {
      tahmin: "İki telden aynı yönde ve eşit akım geçerse tam ortadaki bileşke alan ne olur?",
      dene: `*I*₁ = 6${NS}A ve *d* = 9${NS}cm sabitken *I*₂ = 2, 4, 6, 8 ve 10${NS}A için ölçüm alın. *B*–*I*₂ grafiğini çizin.`,
      acikla: `*I*₂ = *I*₁ = 6${NS}A iken alan 0'dır: ortada tellerin alanları eşit büyüklükte ve zıt yönlüdür. *I*₂ = 2${NS}A'de 17,8${NS}μT (yukarı), 10${NS}A'de −17,8${NS}μT (aşağı). *B*–*I*₂ grafiği doğrudur, eğimi −40/*d* = −4,44${NS}μT/A; *I*₂ = *I*₁'de eksenle kesişir.`,
    },
    {
      tahmin: "İkinci telin akımı ters çevrilirse (zıt yönlü akımlar) ortadaki alan nasıl değişir?",
      dene: `*I*₁ = 6${NS}A ve *d* = 9${NS}cm sabitken *I*₂ = +6 ve −6${NS}A için ölçüm alıp karşılaştırın.`,
      acikla: `Alan 0'dan 53,3${NS}μT'ye çıkar: zıt yönlü akımlarda iki tel arasında alanlar aynı yönlüdür ve toplanır (6 + 6 = 12 A etkisi: 40·12/9 = 53,3${NS}μT).`,
    },
    {
      tahmin: "Teller arası uzaklık 2 katına çıkarsa ortadaki bileşke alan ne olur?",
      dene: `*I*₁ = 6${NS}A ve *I*₂ = 2${NS}A sabitken *d* = 4, 6, 8, 10 ve 12${NS}cm için ölçüm alın. *B*–*d* ve *B*–1/*d* grafiklerini çizin.`,
      acikla: `Alan yarıya iner: *d* = 6${NS}cm'de 26,7${NS}μT, 12${NS}cm'de 13,3${NS}μT. *B*–*d* grafiği eğri (hiperbol), *B*–1/*d* grafiği doğrudur; eğimi 40·(*I*₁ − *I*₂) = 160${NS}μT·cm.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const I2 = Math.round(a.I2);
  return { I1: Math.round(a.I1), I2, d: a.d, B: (40 * (Math.round(a.I1) - I2)) / a.d };
}
export function olc(ayar) { return { B: kurulum(ayar).B }; }
export function sure(_ayar) { return OTURMA; }

export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  const pay = x * x * (3 - 2 * x);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay, B: k.B * pay };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const okunan = basladi && d.oturdu ? okuma?.B : null;
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = nicelikTR(d.B, "μT", 2);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "μT", 2); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, {
    teller: [{ x: -k.d / 2, y: 0, I: k.I1 }, { x: k.d / 2, y: 0, I: k.I2 }], P: { x: 0, y: 0 }, vurgu,
    ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer (ortada)",
    lab, baslik: "Üstten görünüş (ölçer ortada)", vektorGoster: basladi && d.oturdu,
  });
}
