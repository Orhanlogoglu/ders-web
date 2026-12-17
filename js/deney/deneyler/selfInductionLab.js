// Öz indüksiyon emk'sı: selfInductionLab deneyi (11. sınıf, İndüksiyon akımı; PROGRAM DIŞI). Yalnızca web.
// Düzenek: pil (6 V) + anahtar + reosta + bobin (L) + ampul (4 Ω), seri. Anahtar açılır ya da kapanır; akım Δt sürede değişir (düzgün).
// "Ölçüm al" denince değişim oynar; akım değişimi ΔI ve bobinde oluşan öz indüksiyon emk'sı ε_öz (hata %2) okunur.
// Fizik: ε_öz = L·|ΔI|/Δt; ΔI = ε_pil/(R + 4 Ω). Kapanırken Δt_etkin = max(Δt, L·ΔI/ε_pil) (ters emk pil gerilimini aşamaz); açılırken Δt seçilen süredir.
// Varsayılan (açılırken, L = 2 H, R = 2 Ω, Δt = 0,5 s): ΔI = 1,00 A, ε_öz = 4,00 V.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kur, cizSahne, anlik, egriler, ONCE } from "../../simulasyonlar/selfInductionLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B

const NS = " ";
const SONRA_D = 1.0;
const KIRMIZI = "#CC1F3A";

export const tanim = {
  id: "selfInductionLab",
  baslik: "Öz indüksiyon emk'sı",
  konular: ["g11-elektrik-induksiyon-akimi"],
  parametreler: [
    { id: "L", ad: "Öz indüksiyon katsayısı", simge: "*L*", birim: "H", aralik: [0.5, 5], adim: 0.5, varsayilan: 2 },
    { id: "dt", ad: "Akımın değişme süresi", simge: "Δ*t*", birim: "s", aralik: [0.1, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "R", ad: "Reostanın direnci", simge: "*R*", birim: "Ω", aralik: [1, 20], adim: 1, varsayilan: 2 },
    { id: "islem", ad: "Anahtar", simge: "", birim: "", aralik: [0, 1], adim: 1, varsayilan: 1, secenekler: ["kapanırken", "açılırken"] },
  ],
  olculen: [
    { id: "dI", ad: "Akım değişimi", simge: "|Δ*I*|", birim: "A", ondalik: 3, bagilHata: 0.02 },
    { id: "eOz", ad: "Öz indüksiyon emk'sı", simge: "*ε*öz", birim: "V", ondalik: 3, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "L", y: "eOz", orijin: true },                         // doğru, eğim ΔI/Δt
    { x: "dt", xDonusum: "ters", y: "eOz", orijin: true },      // doğru, eğim L·ΔI (açılırken)
    { x: "dI", y: "eOz", orijin: true },                        // doğru, eğim L/Δt
  ],
  formuller: ["*ε*öz = −*L*·Δ*I*/Δ*t*", "*ε*öz = *L*·|Δ*I*|/Δ*t* (büyüklük)", `Δ*I* = *ε* / (*R* + 4${NS}Ω)`],
  sorular: [
    {
      tahmin: "Bobinin öz indüksiyon katsayısı 2 katına çıkarsa aynı akım değişimi için ters emk nasıl değişir?",
      dene: `"Açılırken", *R* = 2${NS}Ω, Δ*t* = 0,5${NS}s sabitken *L* = 1, 2, 3, 4, 5${NS}H için ölçüm alın. *ε*öz–*L* grafiğini çizin.`,
      acikla: `Ters emk 2 katına çıkar: *ε*öz = *L*·|Δ*I*|/Δ*t* (*L* = 1${NS}H'de 2,00${NS}V, 2${NS}H'de 4,00${NS}V). Akım değişimi (1,00${NS}A) ve süre değişmedi. *ε*öz–*L* başlangıçtan geçen bir doğrudur; eğimi Δ*I*/Δ*t* = 2,0${NS}V/H.`,
    },
    {
      tahmin: "Anahtar 2 kat hızlı (yarı sürede) açılırsa bobinde oluşan emk nasıl değişir?",
      dene: `"Açılırken", *L* = 2${NS}H, *R* = 2${NS}Ω sabitken Δ*t* = 0,1, 0,2, 0,4, 0,5, 1,0${NS}s için ölçüm alın. *ε*öz–1/Δ*t* grafiğini çizin.`,
      acikla: `Emk 2 katına çıkar: Δ*t* = 0,5${NS}s'de 4,00${NS}V, 0,25${NS}s'de 8,00${NS}V, 0,1${NS}s'de 20,0${NS}V (pilin 6${NS}V'unu çok aşar; çok kısa sürede kıvılcım çıkar). Akım aynı miktar (1,00${NS}A) değişse de hızlı değişim büyük emk verir. *ε*öz–1/Δ*t* doğrusunun eğimi *L*·Δ*I* = 2,0${NS}V·s.`,
    },
    {
      tahmin: "Reostanın direnci artırılırsa anahtar açılırken bobindeki emk nasıl değişir?",
      dene: `"Açılırken", *L* = 2${NS}H, Δ*t* = 0,5${NS}s sabitken *R* = 1, 2, 6, 10, 16${NS}Ω için ölçüm alın. *ε*öz–Δ*I* grafiğini çizin.`,
      acikla: `Direnç artınca akım küçülür, anahtar açılırken akım değişimi de küçülür; emk azalır (*R* = 1${NS}Ω'da Δ*I* = 1,20${NS}A, *ε*öz = 4,80${NS}V; *R* = 6${NS}Ω'da 0,60${NS}A, 2,40${NS}V; *R* = 16${NS}Ω'da 0,30${NS}A, 1,20${NS}V). *ε*öz–Δ*I* doğrusunun eğimi *L*/Δ*t* = 4,0${NS}V/A.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return kur({ L: a.L, dt: a.dt, R: a.R, eps: 6, islem: Math.round(a.islem) === 1 ? 1 : 0 });
}
export function olc(ayar) {
  const k = kurulum(ayar);
  return { dI: k.dI, eOz: k.emkOz };
}
export function sure(ayar) { const k = kurulum(ayar); return ONCE + k.dtEtkin + SONRA_D; }
export function turet(degerler) { return { ...degerler }; }

export function durum(ayar, zaman) {
  const T = sure(ayar), t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), T) : 0;
  return { zaman: t, oturdu: t >= T - 1e-9 };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar), basladi = zaman !== null, d = durum(ayar, zaman ?? 0);
  const tt = basladi ? d.zaman : 0;
  const a = anlik(k, tt), egri = egriler(k, tt);
  let ana = "*ε*öz = —", alt = "ölçüm bekliyor", vurgu = false;
  if (basladi && d.oturdu && okuma && Number.isFinite(okuma.eOz)) {
    ana = `*ε*öz = ${nicelikTR(okuma.eOz, "V", 3)}`; alt = `Δ*I* = ${nicelikTR(okuma.dI, "A", 3)}`; vurgu = true;
  } else if (basladi) { ana = "*ε*öz = …"; alt = k.islem === 0 ? "anahtar kapanıyor" : "anahtar açılıyor"; }
  cizSahne(ctx, w, h, { s: k, a, tt, egri, ana, alt, vurgu, anaRenk: basladi ? KIRMIZI : "#151B26", lab });
}
