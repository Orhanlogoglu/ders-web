// Manyetik alandaki akımlı tele etki eden kuvvet: wireForceLab deneyi (11. sınıf, "Manyetik alan ve manyetik kuvvet"). Yalnızca web.
// Düzenek: yatay düzgün alanda α açısıyla duran, ℓ boylu, I akımlı tel; kuvvet dinamometre çubuğundan okunur. "Ölçüm al" denince
// çubuk 0'dan ölçülen değere çıkar (1,5 s). Ölçülen F (hata %2).
// Fizik: F = B·I·ℓ·sin α (B T, I A, ℓ m, α derece; F N).
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kuvvet, cizSahne } from "../../simulasyonlar/wireForceLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const KIRMIZI = "#CC1F3A";

export const tanim = {
  id: "wireForceLab",
  baslik: "Akımlı tele etki eden manyetik kuvvet",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.05, 0.5], adim: 0.05, varsayilan: 0.1 },
    { id: "I", ad: "Telden geçen akım", simge: "*I*", birim: "A", aralik: [0.5, 5], adim: 0.5, varsayilan: 2 },
    { id: "l", ad: "Alandaki tel boyu", simge: "ℓ", birim: "m", aralik: [0.02, 0.1], adim: 0.01, varsayilan: 0.05 },
    { id: "alfa", ad: "Tel ile alan arasındaki açı", simge: "*α*", birim: "°", aralik: [0, 90], adim: 5, varsayilan: 90 },
  ],
  olculen: [
    { id: "F", ad: "Tele etki eden kuvvet", simge: "*F*", birim: "N", ondalik: 4, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "I", y: "F", orijin: true },        // doğru, eğim B·ℓ·sin α
    { x: "l", y: "F", orijin: true },        // doğru, eğim B·I·sin α
    { x: "B", y: "F", orijin: true },        // doğru, eğim I·ℓ·sin α
    { x: "alfa", y: "F" },                   // sinüs eğrisi (doğru değil)
  ],
  formuller: ["*F* = *B*·*I*·ℓ·sin *α*", "1 T = 1 N/(A·m)"],
  sorular: [
    {
      tahmin: "Aynı alanda telden geçen akım 2 katına çıkarsa tele etki eden kuvvet nasıl değişir?",
      dene: `*B* = 0,1${NS}T, ℓ = 0,05${NS}m, *α* = 90° sabitken *I* = 0,5; 1; 1,5; ... 5${NS}A için ölçüm alın. *F*–*I* grafiğini çizin.`,
      acikla: `Kuvvet 2 katına çıkar: *I* = 2${NS}A'de 0,01${NS}N, 4${NS}A'de 0,02${NS}N. *F*–*I* grafiği başlangıç noktasından geçen bir doğrudur; eğimi *B*·ℓ = 0,005${NS}N/A.`,
    },
    {
      tahmin: "Alandaki tel boyu 2 katına çıkarsa kuvvet ne olur?",
      dene: `*B* = 0,1${NS}T, *I* = 2${NS}A, *α* = 90° sabitken ℓ = 0,02; 0,03; ... 0,10${NS}m için ölçüm alın. *F*–ℓ grafiğini çizin.`,
      acikla: `Kuvvet 2 katına çıkar: ℓ = 0,05${NS}m'de 0,01${NS}N, 0,10${NS}m'de 0,02${NS}N. Telin her parçasındaki yükler kuvvet gördüğünden uzun tel daha çok kuvvet alır. *F*–ℓ grafiği doğrudur; eğimi *B*·*I* = 0,2${NS}N/m.`,
    },
    {
      tahmin: "Manyetik alan iki katına çıkarılırsa aynı akım ve boydaki tele etki eden kuvvet nasıl değişir?",
      dene: `*I* = 2${NS}A, ℓ = 0,05${NS}m, *α* = 90° sabitken *B* = 0,05; 0,10; ... 0,50${NS}T için ölçüm alın. *F*–*B* grafiğini çizin.`,
      acikla: `Kuvvet 2 katına çıkar: *B* = 0,1${NS}T'de 0,01${NS}N, 0,2${NS}T'de 0,02${NS}N. *F*–*B* grafiği başlangıç noktasından geçen bir doğrudur; eğimi *I*·ℓ = 0,1${NS}N/T.`,
    },
    {
      tahmin: "Tel alana paralel tutulursa kuvvete ne olur? Tel alanla 30° açı yaparsa kuvvet dik durumun kaçta kaçı olur?",
      dene: `*B* = 0,1${NS}T, *I* = 2${NS}A, ℓ = 0,05${NS}m sabitken *α* = 0°, 10°, 20°, ... 90° için ölçüm alın. *F*–*α* grafiğine bakın.`,
      acikla: `Paralelken (*α* = 0°) kuvvet sıfırdır; 30°'de 0,005${NS}N, yani dik durumun (0,01${NS}N) yarısıdır; 60°'de 0,0087${NS}N; 90°'de en büyüktür. Kuvveti alana dik bileşen belirler: *F* = *B*·sin *α*·*I*·ℓ. *F*–*α* grafiği doğru değil, sinüs eğrisidir.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { B: a.B, I: a.I, l: a.l, alfa: a.alfa, F: kuvvet(a.B, a.I, a.l, a.alfa) };
}
export function olc(ayar) { return { F: kurulum(ayar).F }; }
export function sure(_ayar) { return OTURMA; }

export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  const pay = x * x * (3 - 2 * x);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay, F: k.F * pay };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const okunan = basladi && d.oturdu ? okuma?.F : null;
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = nicelikTR(d.F, "N", 4);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "N", 4); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, { ...k, p: basladi ? d.pay : 0, vurgu, ana: gosterge, anaRenk: basladi ? KIRMIZI : "#151B26", alt: "dinamometre", lab });
}
