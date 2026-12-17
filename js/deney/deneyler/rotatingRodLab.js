// Dönen çubuk: rotatingRodLab deneyi (11. sınıf, İndüksiyon akımı; PROGRAM DIŞI). Yalnızca web.
// Düzenek: sayfaya giren düzgün B'ye dik düzlemde, ℓ boyundaki iletken çubuk eksen (O) çevresinde sabit f ile döner; eksen çubuğun ya ucunda ya ortasındadır.
// "Ölçüm al" denince çubuk 3 s döner; eksen–uç gerilimi ve uçlar arası potansiyel farkı (hata %2) okunur.
// Fizik: bir uçtan ε = ½·B·ω·ℓ²; ortadan merkez–uç ½·B·ω·(ℓ/2)², uçlar arası 0. Varsayılan (B = 0,5 T, ℓ = 0,6 m, f = 2 dev/s, bir uçtan): 1,131 V.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kur, cizSahne, aciOf } from "../../simulasyonlar/rotatingRodLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B

const NS = " ";
const SURE = 3;
const KIRMIZI = "#CC1F3A";

export const tanim = {
  id: "rotatingRodLab",
  baslik: "Dönen çubukta emk: bir uçtan ve ortadan",
  konular: ["g11-elektrik-induksiyon-akimi"],
  parametreler: [
    { id: "f", ad: "Dönme sıklığı", simge: "*f*", birim: "dev/s", aralik: [0.5, 5], adim: 0.5, varsayilan: 2 },
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.2, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "l", ad: "Çubuğun boyu", simge: "ℓ", birim: "m", aralik: [0.4, 1], adim: 0.1, varsayilan: 0.6 },
    { id: "mod", ad: "Dönme ekseni", simge: "O", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: ["bir ucundan", "ortasından"] },
  ],
  olculen: [
    { id: "eOU", ad: "Eksen (merkez)–uç gerilimi", simge: "*ε*ₒᵤ", birim: "V", ondalik: 3, bagilHata: 0.02 },
    { id: "eUU", ad: "Uçlar arası potansiyel farkı", simge: "*ε*ᵤᵤ", birim: "V", ondalik: 3, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "f", y: "eOU", orijin: true },                         // doğru, eğim ½·B·2π·a²
    { x: "B", y: "eOU", orijin: true },                         // doğru, eğim ½·ω·a²
    { x: "l", xDonusum: "kare", y: "eOU", orijin: true },       // doğru, eğim ½·B·ω (bir uçtan) ya da ⅛·B·ω (ortadan)
    { x: "l", xDonusum: "kare", y: "eUU", orijin: true },       // bir uçtan doğru; ortadan sıfır
  ],
  formuller: ["*ε* = ½·*B*·*ω*·ℓ² (bir ucundan)", "merkez–uç: ½·*B*·*ω*·(ℓ/2)²; uçlar arası 0 (ortasından)", "*ω* = 2π*f*"],
  sorular: [
    {
      tahmin: "Çubuğun dönme sıklığı 2 katına çıkarsa eksen ile uç arasındaki gerilim nasıl değişir?",
      dene: `*B* = 0,5${NS}T, ℓ = 0,6${NS}m, bir ucundan dönerken *f* = 1, 2, 3, 4, 5${NS}dev/s için ölçüm alın. *ε*ₒᵤ–*f* grafiğini çizin.`,
      acikla: `Gerilim 2 katına çıkar: *ε* = ½·*B*·*ω*·ℓ² ve *ω* = 2π*f* (*f* = 1${NS}dev/s'de 0,565${NS}V, 2${NS}dev/s'de 1,131${NS}V). Çubuk her saniye 2 kat çok alan tarar. *ε*ₒᵤ–*f* başlangıçtan geçen bir doğrudur; eğimi ½·*B*·2π·ℓ² = 0,565${NS}V·s/dev.`,
    },
    {
      tahmin: "Çubuğun boyu 2 katına çıkarsa gerilim nasıl değişir?",
      dene: `*B* = 0,5${NS}T, *f* = 2${NS}dev/s sabitken ℓ = 0,4, 0,5, 0,6, 0,8, 1,0${NS}m için bir ucundan dönen çubukta ölçüm alın. *ε*ₒᵤ–ℓ² grafiğini çizin.`,
      acikla: `Gerilim 4 katına çıkar (ℓ = 0,4${NS}m'de 0,503${NS}V, 0,8${NS}m'de 2,011${NS}V): *ε* ∝ ℓ². Çünkü boyla birlikte hem tarama alanı hem de uçların hızı artar. *ε*–ℓ² doğrusunun eğimi ½·*B*·*ω* = 3,14${NS}V/m².`,
    },
    {
      tahmin: "Aynı çubuk ortasından döndürülürse eksen–uç gerilimi ve uçlar arası potansiyel farkı ne olur?",
      dene: `*B* = 0,5${NS}T, ℓ = 0,6${NS}m, *f* = 2${NS}dev/s iken önce "bir ucundan", sonra "ortasından" ölçüm alın; iki sütunu karşılaştırın.`,
      acikla: `Ortasından dönen çubukta eksen–uç gerilimi bir uçtan dönene göre ¼'tür (1,131${NS}V → 0,283${NS}V): uzaklık yarıya indiği için ½·*B*·*ω*·(ℓ/2)². İki uç eksene göre aynı kutupta olduğundan uçlar arasındaki potansiyel farkı 0'dır; bir ucundan dönende ise 1,131${NS}V'tur.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return kur({ B: a.B, l: a.l, f: a.f, mod: Math.round(a.mod) === 1 ? 1 : 0, yonB: 0, yonW: 0 });
}
export function olc(ayar) {
  const k = kurulum(ayar);
  return { eOU: k.oU, eUU: k.uU };
}
export function sure(_ayar) { return SURE; }
export function turet(degerler) { return { ...degerler }; }

export function durum(ayar, zaman) {
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), SURE) : 0;
  return { zaman: t, oturdu: t >= SURE - 1e-9 };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null, d = durum(ayar, zaman ?? 0);
  const theta = basladi ? aciOf(k.f, k.sw, d.zaman) : 0.6;
  let ana = "*ε* = —", alt = "ölçüm bekliyor", vurgu = false;
  if (basladi && d.oturdu && okuma && Number.isFinite(okuma.eOU)) {
    ana = `*ε* = ${nicelikTR(okuma.eOU, "V", 3)}`; alt = `uçlar arası ${nicelikTR(okuma.eUU, "V", 3)}`; vurgu = true;
  } else if (basladi) { ana = "*ε* = …"; alt = "çubuk dönüyor"; }
  cizSahne(ctx, w, h, { ...k, theta, ana, alt, vurgu, anaRenk: basladi ? KIRMIZI : "#151B26", lab });
}
