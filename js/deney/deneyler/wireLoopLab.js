// Düz tel + çembersel tel: wireLoopLab deneyi (11. sınıf, "Manyetik alan"). Yalnızca web.
// Düzenek: çemberde akım saat yönünün tersine; çember düzleminde, merkezin sağında d uzakta düz tel. Merkezde alan ölçer.
// "Ölçüm al" denince ölçer 0'dan ölçülen değere çıkar (1,5 s). Ölçülen: merkezdeki bileşke alan (⊙ + , ⊗ −), hata %2.
// Fizik: B = 2π·k·N·I₁/r + 2·k·I₂/d → B(μT) = 20π·N·I₁/r + 20·I₂/d (I A, r ve d cm); I₂ > 0 yukarı (⊙ katkısı), I₂ < 0 aşağı (⊗).
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { cemberAlani, telAlani, cizSahne } from "../../simulasyonlar/wireLoopLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#5A2A8A";

export const tanim = {
  id: "wireLoopLab",
  baslik: "Düz tel ve çembersel telin merkezdeki bileşke alanı",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "Ic", ad: "Çemberin akımı (saat yönünün tersi)", simge: "*I*₁", birim: "A", aralik: [1, 10], adim: 1, varsayilan: 4 },
    { id: "N", ad: "Çember sayısı", simge: "*N*", birim: "", aralik: [1, 5], adim: 1, varsayilan: 1 },
    { id: "r", ad: "Çemberin yarıçapı", simge: "*r*", birim: "cm", aralik: [2, 8], adim: 1, varsayilan: 4 },
    { id: "It", ad: "Düz telin akımı (+ yukarı, − aşağı)", simge: "*I*₂", birim: "A", aralik: [-10, 10], adim: 1, varsayilan: 6 },
    { id: "d", ad: "Telin merkeze uzaklığı", simge: "*d*", birim: "cm", aralik: [2, 10], adim: 1, varsayilan: 4 },
  ],
  olculen: [
    { id: "B", ad: "Merkezdeki bileşke alan (⊙ +)", simge: "*B*", birim: "μT", ondalik: 1, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "It", y: "B" },                                   // doğru, eğim 20/d, kesim = çemberin alanı
    { x: "Ic", y: "B" },                                   // doğru, eğim 20π·N/r, kesim = telin alanı
    { x: "d", y: "B", xDonusum: "ters" },                  // doğru, eğim 20·I₂, kesim = çemberin alanı
    { x: "r", y: "B", xDonusum: "ters" },                  // doğru, eğim 20π·N·I₁, kesim = telin alanı
  ],
  formuller: ["*B*₁ = 2π·*k*·*N*·*I*₁ / *r*", "*B*₂ = 2*k*·*I*₂ / *d*", "*B* = *B*₁ ± *B*₂", "*k* = 10⁻⁷ N/A²"],
  sorular: [
    {
      tahmin: "Çemberin ve düz telin merkezdeki alanları aynı yönlüyse bileşke alan nasıl bulunur?",
      dene: `*I*₁ = 4${NS}A, *N* = 1, *r* = 4${NS}cm, *d* = 4${NS}cm iken *I*₂ = +6${NS}A (yukarı) ve −6${NS}A (aşağı) için ölçüm alın.`,
      acikla: `+6${NS}A'de iki alan da okuyucuya (⊙) doğrudur ve toplanır: 62,8 + 30,0 = 92,8${NS}μT. −6${NS}A'de telin alanı sayfaya (⊗) döner ve çıkarılır: 62,8 − 30,0 = 32,8${NS}μT. Düz tel alanı çemberin düzlemine dik olduğu için yönler yalnızca ⊙ ya da ⊗ olur; bileşke cebirsel toplamdır.`,
    },
    {
      tahmin: "Düz telin akımı hangi yönde ve kaç amper olursa merkezdeki bileşke alan sıfıra yaklaşır?",
      dene: `*I*₁ = 2${NS}A, *N* = 1, *r* = 5${NS}cm, *d* = 4${NS}cm sabitken *I*₂ değerini −2, −4, −5 ve −6${NS}A için deneyin.`,
      acikla: `*I*₂ = −5${NS}A'de (aşağı) bileşke 0'a yakındır (0,1${NS}μT): çemberin alanı 25,1${NS}μT (⊙), telin alanı 25,0${NS}μT (⊗). Sıfır koşulu 2π*k*·*N*·*I*₁/*r* = 2*k*·*I*₂/*d* → *I*₂ = π·*N*·*I*₁·*d*/*r* ≈ 5,03${NS}A, aşağı yönlü.`,
    },
    {
      tahmin: "Düz tel merkeze 2 kat yaklaşırsa (d yarıya inerse) telin katkısı ne olur?",
      dene: `*I*₁ = 4${NS}A, *N* = 1, *r* = 4${NS}cm, *I*₂ = 6${NS}A sabitken *d* = 2, 4, 5, 8 ve 10${NS}cm için ölçüm alın. *B*–*d* ve *B*–1/*d* grafiklerini çizin.`,
      acikla: `Telin katkısı 2 katına çıkar: *d* = 8${NS}cm'de 15,0${NS}μT, 4${NS}cm'de 30,0${NS}μT. *B*–1/*d* grafiği doğrudur: eğimi 20·*I*₂ = 120${NS}μT·cm, eksenle kesim noktası çemberin tek başına oluşturduğu alandır (62,8${NS}μT).`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const Ic = Math.round(a.Ic), N = Math.round(a.N), It = Math.round(a.It);
  const Bc = cemberAlani(Ic, N, a.r, true), Bt = telAlani(It, a.d);
  return { Ic, N, r: a.r, It, d: a.d, ters: true, Bc, Bt, B: Bc + Bt };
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
  const bic = (v) => nicelikTR(Math.abs(v), "μT", 1) + (Math.abs(v) < 1e-9 ? "" : v > 0 ? " ⊙" : " ⊗");
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = bic(d.B);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = bic(okunan); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, { ...k, B: basladi ? k.B : 0, gizle: true, vurgu, ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer (merkezde)", lab });
}
