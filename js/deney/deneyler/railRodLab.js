// Raylar üzerinde kayan çubuk: railRodLab deneyi (11. sınıf, İndüksiyon akımı; program içi). Yalnızca web.
// Düzenek: sayfaya giren düzgün B, direnç R'li iki ray, ℓ boyunda çubuk sağa sabit v hızıyla kayar. "Ölçüm al" denince çubuk 3 s kayar,
// sonra ε, I ve manyetik kuvvet F (hata %2) okunur. Tablodaki I = ε/R öğrencinin hesabıdır (`turet`).
// Fizik: ε = B·ℓ·v; I = ε/R; F = B·I·ℓ = B²ℓ²v/R. Varsayılan (B = 0,5 T, ℓ = 0,8 m, v = 2 m/s, R = 2 Ω): ε = 0,80 V, I = 0,40 A, F = 0,16 N.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kur, cizSahne, kosuSuresi } from "../../simulasyonlar/railRodLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B

const NS = " ";
const SURE = 3;
const KIRMIZI = "#CC1F3A";

export const tanim = {
  id: "railRodLab",
  baslik: "Raylar üzerinde kayan çubuk: hareket emk'sı",
  konular: ["g11-elektrik-induksiyon-akimi"],
  parametreler: [
    { id: "v", ad: "Çubuğun hızı", simge: "*v*", birim: "m/s", aralik: [1, 5], adim: 0.5, varsayilan: 2 },
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.2, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "l", ad: "Çubuğun boyu", simge: "ℓ", birim: "m", aralik: [0.4, 1.2], adim: 0.1, varsayilan: 0.8 },
    { id: "R", ad: "Direnç", simge: "*R*", birim: "Ω", aralik: [1, 10], adim: 1, varsayilan: 2 },
  ],
  olculen: [
    { id: "eps", ad: "İndüksiyon gerilimi", simge: "*ε*", birim: "V", ondalik: 3, bagilHata: 0.02 },
    { id: "I", ad: "Akım", simge: "*I*", birim: "A", ondalik: 3, bagilHata: 0 },
    { id: "F", ad: "Manyetik kuvvet", simge: "*F*", birim: "N", ondalik: 3, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "v", y: "eps", orijin: true },                       // doğru, eğim B·ℓ
    { x: "l", y: "eps", orijin: true },                       // doğru, eğim B·v
    { x: "R", xDonusum: "ters", y: "I", orijin: true },       // doğru, eğim ε
    { x: "v", y: "F", orijin: true },                         // doğru, eğim B²ℓ²/R
    { x: "B", xDonusum: "kare", y: "F", orijin: true },       // doğru, eğim ℓ²v/R
  ],
  formuller: ["*ε* = *B*·ℓ·*v*", "*I* = *ε* / *R*", "*F* = *B*·*I*·ℓ = *B*²·ℓ²·*v* / *R*"],
  sorular: [
    {
      tahmin: "Çubuğun hızı 2 katına çıkarsa gerilim, akım ve manyetik kuvvet nasıl değişir?",
      dene: `*B* = 0,5${NS}T, ℓ = 0,8${NS}m, *R* = 2${NS}Ω sabitken *v* = 1, 2, 3, 4, 5${NS}m/s için ölçüm alın. *ε*–*v* ve *F*–*v* grafiklerini çizin.`,
      acikla: `Gerilim 2 katına çıkar: *ε* = *B*·ℓ·*v* (*v* = 1${NS}m/s'de 0,400${NS}V, 2${NS}m/s'de 0,800${NS}V). Akım da 2 katına çıkar (*I* = *ε*/*R*). Kuvvet de *v* ile doğru orantılı artar: 0,080${NS}N'dan 0,160${NS}N'a. *ε*–*v* doğrusunun eğimi *B*·ℓ = 0,40${NS}V·s/m'dir; *F*–*v* eğimi *B*²·ℓ²/*R* = 0,080${NS}N·s/m.`,
    },
    {
      tahmin: "Çubuğun boyu yarıya inerse gerilim ve manyetik kuvvet nasıl değişir?",
      dene: `*B* = 0,5${NS}T, *v* = 2${NS}m/s, *R* = 2${NS}Ω sabitken ℓ = 0,4…1,2${NS}m için ölçüm alın. *ε*–ℓ grafiğini çizin; *F* sütununa da bakın.`,
      acikla: `Gerilim yarıya iner (ℓ = 0,8${NS}m'de 0,800${NS}V, 0,4${NS}m'de 0,400${NS}V): *ε*–ℓ doğrusunun eğimi *B*·*v* = 1,0${NS}V/m. Kuvvet ise 4 kat azalır (0,160${NS}N → 0,040${NS}N): hem akım yarıya iner hem de alandaki tel boyu yarıya iner, *F* = *B*·*I*·ℓ ∝ ℓ².`,
    },
    {
      tahmin: "Direnç 2 katına çıkarsa gerilim, akım ve manyetik kuvvet nasıl değişir?",
      dene: `*B* = 0,5${NS}T, ℓ = 0,8${NS}m, *v* = 2${NS}m/s sabitken *R* = 1, 2, 4, 5, 10${NS}Ω için ölçüm alın. *I*–1/*R* grafiğini çizin.`,
      acikla: `Gerilim değişmez (0,800${NS}V): yalnızca *B*, ℓ ve *v*'ye bağlıdır. Akım yarıya iner (*R* = 2${NS}Ω'da 0,400${NS}A, 4${NS}Ω'da 0,200${NS}A); kuvvet de akımla orantılı olduğundan yarıya iner (0,160${NS}N → 0,080${NS}N). *I*–1/*R* doğrusunun eğimi gerilimdir: 0,80${NS}V. Direnç büyüyünce çubuğu sabit hızda tutmak için gereken dış kuvvet de azalır.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return kur({ B: a.B, l: a.l, v: a.v, R: a.R, yonB: 0, yonV: 0 });
}
export function olc(ayar) {
  const k = kurulum(ayar);
  return { eps: k.eps, I: k.I, F: k.F };
}
export function sure(_ayar) { return SURE; }

/** Türetilmiş değerler: tablodaki (hatalı) gerilimden öğrencinin hesabıyla I = ε/R. */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  const a = ayarSik(tanim, ayar);
  if (Number.isFinite(degerler.eps)) r.I = degerler.eps / a.R;
  return r;
}

export function durum(ayar, zaman) {
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), SURE) : 0;
  return { zaman: t, oturdu: t >= SURE - 1e-9 };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null, d = durum(ayar, zaman ?? 0);
  const frac = basladi ? Math.min(1, d.zaman / kosuSuresi(k.v)) : 0;
  let ana = "*ε* = —", alt = "ölçüm bekliyor", vurgu = false;
  if (basladi && d.oturdu && okuma && Number.isFinite(okuma.eps)) {
    ana = `*ε* = ${nicelikTR(okuma.eps, "V", 3)}`; alt = `*I* = ${nicelikTR(okuma.I ?? k.I, "A", 3)}`; vurgu = true;
  } else if (basladi) { ana = "*ε* = …"; alt = "çubuk kayıyor"; }
  cizSahne(ctx, w, h, { ...k, frac, ana, alt, vurgu, anaRenk: basladi ? KIRMIZI : "#151B26", lab });
}
