// Mıknatıs ve bobin: magnetCoilLab deneyi (11. sınıf, İndüksiyon akımı). Yalnızca web. Devrede pil yok.
// Düzenek: N kutbu bobine bakan çubuk mıknatıs sabit hızla bobin merkezine kadar yaklaşır. "Ölçüm al" denince hareket canlandırılır
// (bekleme 0,3 s + geçiş 0,4/v s + 0,5 s; en çok 4,8 s). Ölçülenler: en büyük |ε|, ΔΦ (başlangıç–son akı farkı), geçiş süresi Δt.
// Fizik: Φ(z) = Φ₀·exp(−(z/L)²), Φ₀ = 0,5 mWb·B₀, L = 8 cm; ε = −N·dΦ/dt; ε_maks = N·Φ₀·v·√(2/e)/L; ΔΦ = Φ₀(1 − e⁻²⁵) ≈ Φ₀.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { aki, gerilimMaks, gecisSuresi, egriler, anlikOto, turSuresi, PHI_BIRIM, YOL, Z_BAS, Z_SON, cizSahne } from "../../simulasyonlar/magnetCoilLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const ONCE = 0.3, SONRA = 0.5;
export const tanim = {
  id: "magnetCoilLab",
  baslik: "Mıknatıs ve bobinde indüksiyon gerilimi",
  konular: ["g11-elektrik-induksiyon-akimi"],
  parametreler: [
    { id: "v", ad: "Mıknatısın hızı", simge: "*v*", birim: "m/s", aralik: [0.1, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "B0", ad: "Mıknatıs gücü", simge: "*B*₀", birim: "birim", aralik: [1, 5], adim: 1, varsayilan: 3 },
    { id: "N", ad: "Bobinin sarım sayısı", simge: "*N*", birim: "", aralik: [50, 500], adim: 50, varsayilan: 200 },
  ],
  olculen: [
    { id: "emax", ad: "En büyük gerilim", simge: "ε_maks", birim: "V", ondalik: 3, bagilHata: 0.02 },
    { id: "dphi", ad: "Akı değişimi", simge: "ΔΦ", birim: "mWb", ondalik: 3, bagilHata: 0.02 },
    { id: "dt", ad: "Geçiş süresi", simge: "Δ*t*", birim: "s", ondalik: 3, bagilHata: 0.01 },
  ],
  grafikler: [
    { x: "v", y: "emax", orijin: true },                       // doğru, eğim N·Φ₀·√(2/e)/L
    { x: "N", y: "emax", orijin: true },                       // doğru
    { x: "B0", y: "emax", orijin: true },                      // doğru
    { x: "dt", y: "emax", xDonusum: "ters", orijin: true },    // doğru, eğim 0,4·√(2/e)/L·N·Φ₀
    { x: "B0", y: "dphi", orijin: true },                      // doğru, eğim 0,5 mWb/birim
  ],
  formuller: ["Φ = *B*·*A*", "ε = −*N*·ΔΦ/Δ*t*", "ε_maks ∝ *N*·*v*·*B*₀"],
  sorular: [
    {
      tahmin: "Mıknatıs 2 katı hızla yaklaştırılırsa en büyük gerilim nasıl değişir? Akı değişimi ΔΦ nasıl değişir?",
      dene: `*B*₀ = 3, *N* = 200 sabitken *v* = 0,2, 0,4, 0,6, 0,8 ve 1${NS}m/s için ölçüm alın. ε_maks–*v* ve ΔΦ'ye bakın.`,
      acikla: `En büyük gerilim 2 katına çıkar (*v* = 0,5${NS}m/s'de 1,61${NS}V, 1${NS}m/s'de 3,22${NS}V): akı aynı miktarda ama yarı sürede değişir. ΔΦ değişmez (1,5${NS}mWb): gerilim akının kendisine değil, değişim hızına bağlıdır. ε_maks–*v* grafiği başlangıçtan geçen bir doğrudur; eğimi 3,22${NS}V·s/m.`,
    },
    {
      tahmin: "Mıknatıs bobinin içinde durursa galvanometre ne gösterir?",
      dene: `Serbest modda "elle" seçip mıknatısı sürükleyin, sonra bırakın; ibreye ve ε–t grafiğine bakın.`,
      acikla: `İbre sıfıra döner: akı büyük olsa bile değişmediği için ε = −*N*·ΔΦ/Δ*t* = 0'dır. İndüksiyon gerilimi akının değişimiyle oluşur.`,
    },
    {
      tahmin: "Sarım sayısı 2 katına çıkarsa en büyük gerilim ve ΔΦ nasıl değişir?",
      dene: `*v* = 0,5${NS}m/s, *B*₀ = 3 sabitken *N* = 50, 100, 200, 300, 400 ve 500 için ölçüm alın. ε_maks–*N* grafiğini çizin.`,
      acikla: `Gerilim 2 katına çıkar (*N* = 200'de 1,61${NS}V, *N* = 400'de 3,22${NS}V); ΔΦ değişmez, çünkü akı bobinin sarım sayısına bağlı değildir. ε_maks–*N* grafiği başlangıçtan geçen bir doğrudur; eğimi 0,008${NS}V (sarım başına).`,
    },
    {
      tahmin: "Mıknatıs bobinden uzaklaşırsa galvanometre ibresi nasıl sapar?",
      dene: `Serbest modda "uzaklaşıyor"u seçin; ibrenin yönünü "yaklaşıyor" ile karşılaştırın.`,
      acikla: `İbre ters yöne sapar: yaklaşırken akı artar (ε < 0, ibre sağa), uzaklaşırken azalır (ε > 0, ibre sola). Lenz yasası: bobin akının değişimine karşı koyar; yaklaşırken sol ucu N olur ve mıknatısı iter, uzaklaşırken S olur ve çeker. Gerilimin büyüklüğü aynıdır.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const s = { v: a.v, B0: Math.round(a.B0), N: Math.round(a.N), yon: 0 };
  return { ...s, emax: gerilimMaks(s.N, s.B0, s.v), dphi: aki(Z_SON, s.B0) - aki(Z_BAS, s.B0), dt: gecisSuresi(s.v) };
}
export function olc(ayar) { const k = kurulum(ayar); return { emax: k.emax, dphi: k.dphi, dt: k.dt }; }
export function sure(ayar) { return turSuresi(kurulum(ayar).v, ONCE, SONRA); }

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar), T = turSuresi(k.v, ONCE, SONRA), basladi = zaman !== null;
  const tt = basladi ? Math.min(zaman, T) : 0, bitti = basladi && zaman >= T - 1e-9;
  const a = anlikOto(k, tt, ONCE);
  const e = egriler(k, bitti ? T : tt, ONCE, SONRA);
  let ana = "ε = —", ana2 = "ΔΦ = —", vurgu = false, alt = basladi ? "ölçülüyor…" : "mıknatıs bekliyor";
  if (basladi) { ana = `ε = ${nicelikTR(a.eps, "V", 2)}`; ana2 = `Φ = ${nicelikTR(a.phi, "mWb", 2)}`; }
  if (bitti && okuma?.emax != null) { ana = `ε_maks = ${nicelikTR(okuma.emax, "V", 3)}`; ana2 = `ΔΦ = ${nicelikTR(okuma.dphi, "mWb", 3)}`; alt = "ölçüm tamam"; vurgu = true; }
  cizSahne(ctx, w, h, { z: a.z, N: k.N, B0: k.B0, phi: a.phi, eps: a.eps, egri: e, baslik: "Mıknatıs yaklaşıyor", ana, ana2, alt, vurgu, lab });
}
