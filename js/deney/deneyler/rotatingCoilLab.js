// Dönen bobinde gerilim: rotatingCoilLab deneyi (11. sınıf, İndüksiyon akımı). Yalnızca web. Devrede pil yok; voltmetre.
// Düzenek: düzgün alanda alana dik eksen etrafında sabit hızla dönen N sarımlı bobin. "Ölçüm al" denince bobin gerçek hızıyla döner
// (en az 2 tur; süre = max(1, 2/f) s, en çok 4 s), grafikler çizilir, sonunda ε_maks ve tepeden tepeye gerilim okunur.
// Fizik: ε = N·B·A·ω·sin θ; ε_maks = N·B·A·2π·f; ε_tt = 2·ε_maks.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { gerilimMaks, omega, cizSahne } from "../../simulasyonlar/rotatingCoilLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
export const tanim = {
  id: "rotatingCoilLab",
  baslik: "Dönen bobinde indüksiyon gerilimi",
  konular: ["g11-elektrik-induksiyon-akimi"],
  parametreler: [
    { id: "f", ad: "Dönme sıklığı", simge: "*f*", birim: "dev/s", aralik: [0.5, 5], adim: 0.5, varsayilan: 1 },
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.1, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "N", ad: "Sarım sayısı", simge: "*N*", birim: "", aralik: [50, 500], adim: 50, varsayilan: 100 },
    { id: "A", ad: "Bobinin yüzey alanı", simge: "*A*", birim: "cm²", aralik: [50, 300], adim: 10, varsayilan: 200 },
  ],
  olculen: [
    { id: "emax", ad: "En büyük gerilim", simge: "ε_maks", birim: "V", ondalik: 3, bagilHata: 0.02 },
    { id: "ett", ad: "Tepeden tepeye gerilim", simge: "ε_tt", birim: "V", ondalik: 3, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "f", y: "emax", orijin: true },      // doğru, eğim N·B·A·2π
    { x: "B", y: "emax", orijin: true },      // doğru, eğim N·A·ω
    { x: "N", y: "emax", orijin: true },      // doğru, eğim B·A·ω
    { x: "A", y: "emax", orijin: true },      // doğru, eğim N·B·ω·10⁻⁴
  ],
  formuller: ["ε = *N*·*B*·*A*·*ω*·sin *θ*", "ε_maks = *N*·*B*·*A*·2π*f*"],
  sorular: [
    {
      tahmin: "Bobin 2 katı hızla döndürülürse en büyük gerilim ve gerilimin değişim sıklığı nasıl değişir?",
      dene: `*B* = 0,5${NS}T, *N* = 100, *A* = 200${NS}cm² sabitken *f* = 0,5, 1, 2, 3, 4 ve 5${NS}dev/s için ölçüm alın. ε_maks–*f* grafiğini çizin.`,
      acikla: `En büyük gerilim 2 katına çıkar: *f* = 1${NS}dev/s'de 6,283${NS}V, 2${NS}dev/s'de 12,566${NS}V. Akı daha çabuk değiştiği için ε büyür; gerilim de saniyede 2 kat çok yön değiştirir. ε_maks–*f* grafiği başlangıçtan geçen bir doğrudur; eğimi *N*·*B*·*A*·2π = 6,283${NS}V·s/dev.`,
    },
    {
      tahmin: "Dönen bobinde gerilim ne zaman sıfırdır, ne zaman en büyüktür?",
      dene: `Serbest modda bobinin dönüşünü izleyin; Φ–t ve ε–t grafiklerini yan yana karşılaştırın, ibre sıfırdayken akıya bakın.`,
      acikla: `Bobin alana dik olduğunda (θ = 0, 180°) akı en büyüktür ama değişmediği için gerilim sıfırdır. Bobin alana paralel olduğunda (θ = 90°, 270°) akı sıfırdır ama en hızlı değiştiği için gerilim en büyüktür: Φ ∝ cos θ iken ε ∝ sin θ.`,
    },
    {
      tahmin: "Sarım sayısı 2 katına çıkarsa en büyük gerilim nasıl değişir?",
      dene: `*f* = 1${NS}dev/s, *B* = 0,5${NS}T, *A* = 200${NS}cm² sabitken *N* = 50, 100, 200, 300, 400 ve 500 için ölçüm alın. ε_maks–*N* grafiğini çizin.`,
      acikla: `Gerilim 2 katına çıkar: her sarımda aynı gerilim oluşur ve seri toplanır (*N* = 100'de 6,283${NS}V, *N* = 200'de 12,566${NS}V). Tek sarımın akısı değişmez. ε_maks–*N* grafiği başlangıçtan geçen bir doğrudur; eğimi *B*·*A*·*ω* = 0,0628${NS}V.`,
    },
    {
      tahmin: "Manyetik alan 2 katına çıkarsa ya da bobinin yüzey alanı yarıya inerse en büyük gerilim ne olur?",
      dene: `Diğer değerler sabitken *B* = 0,1…1${NS}T ve *A* = 50…300${NS}cm² için ayrı ayrı ölçüm alın; ε_maks–*B* ve ε_maks–*A* grafiklerini çizin.`,
      acikla: `*B* 2 katına çıkarsa gerilim 2 katına çıkar (0,5${NS}T'de 6,283${NS}V, 1${NS}T'de 12,566${NS}V); *A* yarıya inerse gerilim yarıya iner (200${NS}cm²'de 6,283${NS}V, 100${NS}cm²'de 3,142${NS}V). İkisi de akıyı (*B*·*A*) ölçekler. Eğimler: ε_maks–*B* için *N*·*A*·*ω* = 12,57${NS}V/T, ε_maks–*A* için 0,0314${NS}V/cm².`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const s = { f: a.f, B: a.B, N: Math.round(a.N), A: a.A };
  const emax = gerilimMaks(s.N, s.B, s.A, s.f);
  return { ...s, emax, ett: 2 * emax };
}
export function olc(ayar) { const k = kurulum(ayar); return { emax: k.emax, ett: k.ett }; }
export function turet(degerler) { return { emax: degerler.emax, ett: 2 * degerler.emax }; }
export function sure(ayar) { return Math.min(4, Math.max(1, 2 / kurulum(ayar).f)); }

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar), basladi = zaman !== null, T = sure(ayar);
  const t = basladi ? Math.min(zaman, T) : 0, bitti = basladi && zaman >= T - 1e-9;
  const theta = basladi ? omega(k.f) * t : 0;
  const iz = ((theta % (4 * Math.PI)) + 4 * Math.PI) % (4 * Math.PI);
  const g = { ...k, theta, izTheta: bitti ? 4 * Math.PI : basladi ? Math.max(iz, 1e-4) : 1e-4 };
  if (!basladi) Object.assign(g, { ana: "ε_maks = —", ana2: "ε_tt = —", alt: "ölçüm bekliyor", durumYazi: " " });
  else if (bitti && okuma?.emax != null) Object.assign(g, { ana: `ε_maks = ${nicelikTR(okuma.emax, "V", 3)}`, ana2: `ε_tt = ${nicelikTR(okuma.ett, "V", 3)}`, alt: "ölçüm tamam", vurgu: true });
  cizSahne(ctx, w, h, { ...g, lab });
}
