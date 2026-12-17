// Pil + reosta + akım makarası: coilBatteryLab deneyi (11. sınıf, "Manyetik alan"). Yalnızca web.
// Düzenek: emk'sı ε, iç direnci r olan pil, reosta (R) ve N sarımlı, ℓ boylu makara seri bağlı; ampermetre akımı, makaranın ekseninde alan ölçer
// B'yi okur. "Ölçüm al" denince göstergeler 0'dan ölçülen değere çıkar (1,5 s). Ölçülen: I (hata %2); B tablodaki I'dan hesaplanır (turet).
// Fizik: I = ε/(R + r); B = 4π·k·N·I/ℓ → B(mT) = 4π·10⁻²·N·I/ℓ (I A, ℓ cm).
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { akim, alan, cizSahne } from "../../simulasyonlar/coilBatteryLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#5A2A8A";

export const tanim = {
  id: "coilBatteryLab",
  baslik: "Reostayla ayarlanan akım ve makaranın alanı",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "eps", ad: "Pilin emk'sı", simge: "*ε*", birim: "V", aralik: [3, 12], adim: 1, varsayilan: 6 },
    { id: "r", ad: "Pilin iç direnci", simge: "*r*", birim: "Ω", aralik: [0, 2], adim: 0.5, varsayilan: 1 },
    { id: "R", ad: "Reostanın direnci", simge: "*R*", birim: "Ω", aralik: [1, 20], adim: 1, varsayilan: 5 },
    { id: "N", ad: "Sarım sayısı", simge: "*N*", birim: "", aralik: [50, 500], adim: 50, varsayilan: 200 },
    { id: "l", ad: "Makaranın boyu", simge: "ℓ", birim: "cm", aralik: [10, 40], adim: 5, varsayilan: 20 },
  ],
  olculen: [
    { id: "I", ad: "Devre akımı (ampermetre)", simge: "*I*", birim: "A", ondalik: 2, bagilHata: 0.02 },
    { id: "B", ad: "Merkezdeki manyetik alan", simge: "*B*", birim: "mT", ondalik: 3, bagilHata: 0 },
  ],
  grafikler: [
    { x: "R", y: "I" },                                     // eğri: R büyüdükçe I azalır
    { x: "I", y: "B", orijin: true },                       // doğru, eğim 4π·10⁻²·N/ℓ
    { x: "eps", y: "B", orijin: true },                     // doğru, eğim 4π·10⁻²·N/(ℓ·(R + r))
    { x: "N", y: "B", orijin: true },                       // doğru
  ],
  formuller: ["*I* = *ε* / (*R* + *r*)", "*B* = 4π·*k*·*N*·*I* / ℓ", "*k* = 10⁻⁷ N/A²"],
  sorular: [
    {
      tahmin: "Reostanın direnci 2 katına çıkarsa devre akımı ve makaranın alanı nasıl değişir?",
      dene: `*ε* = 6${NS}V, *r* = 0${NS}Ω, *N* = 200 ve ℓ = 20${NS}cm sabitken *R* = 2, 4, 6, 8, 12 ve 20${NS}Ω için ölçüm alın. *R*–*I* grafiğini çizin.`,
      acikla: `İç direnç yok sayılınca *I* = *ε*/*R* olur: *R* 2 katına çıkınca akım yarıya iner (4${NS}Ω'da 1,50${NS}A, 8${NS}Ω'da 0,75${NS}A), alan da yarıya iner çünkü *B* ∝ *I*. *R*–*I* grafiği eğri (hiperbol) olur: akım dirençle ters orantılıdır.`,
    },
    {
      tahmin: "Akım ile makaranın merkezindeki alan arasındaki ilişki nasıldır?",
      dene: `*ε* = 6${NS}V, *r* = 1${NS}Ω, *N* = 200, ℓ = 20${NS}cm sabitken *R* = 1, 2, 3, 5, 8 ve 14${NS}Ω için ölçüm alın. *I*–*B* grafiğini çizin.`,
      acikla: `Alan akımla doğru orantılıdır: *I* = 1,00${NS}A'de 1,257${NS}mT, 2,00${NS}A'de 2,513${NS}mT. *B*–*I* grafiği başlangıç noktasından geçen doğrudur; eğimi 4π·10⁻²·*N*/ℓ = 1,257${NS}mT/A. Reosta yalnızca akımı değiştirir; alanı akım belirler.`,
    },
    {
      tahmin: "Pilin iç direnci olunca, reostanın direnci sıfıra yaklaşsa bile akım sonsuz olur mu?",
      dene: `*ε* = 6${NS}V, *R* = 1${NS}Ω (en küçük) sabitken *r* = 0, 1 ve 2${NS}Ω için ölçüm alın.`,
      acikla: `Olmaz: akımı (*R* + *r*) toplamı sınırlar. *R* = 1${NS}Ω iken *r* = 0'da 6,00${NS}A, *r* = 1${NS}Ω'da 3,00${NS}A, *r* = 2${NS}Ω'da 2,00${NS}A; alan da aynı oranda 7,54, 3,77 ve 2,51${NS}mT olur.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const N = Math.round(a.N), I = akim(a.eps, a.R, a.r);
  return { eps: a.eps, r: a.r, R: a.R, N, l: a.l, ters: false, I, B: alan(I, N, a.l) };
}
export function olc(ayar) { const k = kurulum(ayar); return { I: k.I, B: k.B }; }
export function sure(_ayar) { return OTURMA; }

/** Türetilmiş B: tablodaki (hatalı, yuvarlanmış) akımdan, öğrencinin hesabıyla. */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  const a = ayarSik(tanim, ayar);
  if (Number.isFinite(degerler.I)) r.B = alan(degerler.I, Math.round(a.N), a.l);
  return r;
}

export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  const pay = x * x * (3 - 2 * x);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay, I: k.I * pay, B: k.B * pay };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const okunan = basladi && d.oturdu ? okuma?.B : null;
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = nicelikTR(d.B, "mT", 3);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "mT", 3); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, { ...k, I: basladi ? d.I : 0, B: basladi ? d.B : 0, gizle: true, vurgu, ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer (makara ekseni)", lab });
}
