// Coulomb kuvveti: coulombLab deneyi (11. sınıf, "Elektriksel kuvvet": kuvvet neye bağlı?). Yalnızca web.
// Düzenek: cetvel üzerinde iki noktasal yük (ikisi de artı: itme) ve kuvvet ölçer. "Ölçüm al" denince ölçer 0'dan ölçülen
// değere yumuşakça çıkar (0,2–1,2 s), 1,5 s'de oturur; oklar da aynı oranda uzar.
// Fizik: F = k·q₁·q₂ / d², k = 9·10⁹ N·m²/C²; q μC, d cm alınınca F = 90·q₁·q₂ / d² (N).
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kuvvet, cizSahne } from "../../simulasyonlar/coulombLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;

export const tanim = {
  id: "coulombLab",
  baslik: "Coulomb kuvveti",
  konular: ["g11-elektrik-elektriksel-kuvvet"],
  parametreler: [
    { id: "q1", ad: "Birinci yükün büyüklüğü", simge: "*q*₁", birim: "μC", aralik: [1, 5], adim: 1, varsayilan: 1 },
    { id: "q2", ad: "İkinci yükün büyüklüğü", simge: "*q*₂", birim: "μC", aralik: [1, 5], adim: 1, varsayilan: 2 },
    { id: "d", ad: "Yükler arası uzaklık", simge: "*d*", birim: "cm", aralik: [1, 6], adim: 0.5, varsayilan: 3 },
  ],
  olculen: [
    { id: "force", ad: "Kuvvet ölçerin gösterdiği kuvvet", simge: "*F*", birim: "N", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    // F–q₁ (d, q₂ sabit): orijinden geçen doğru, eğim = 90·q₂/d² N/μC.
    { x: "q1", y: "force", orijin: true },
    // F–d: eğri (uzaklık arttıkça hızla azalır).
    { x: "d", y: "force" },
    // F–1/d²: orijinden geçen doğru, eğim = 90·q₁·q₂ N·cm².
    { x: "d", y: "force", xDonusum: "tersKare", orijin: true },
    // F–q₂ (d, q₁ sabit): orijinden geçen doğru.
    { x: "q2", y: "force", orijin: true },
  ],
  formuller: ["*F* = *k*·*q*₁·*q*₂ / *d*²", "*k* = 9·10⁹ N·m²/C²"],
  sorular: [
    {
      tahmin: "Yüklerden birinin büyüklüğü artarsa aralarındaki kuvvet nasıl değişir?",
      dene: `*q*₂ = 2${NS}μC ve *d* = 3${NS}cm sabitken *q*₁'i 1, 2, 3, 4 ve 5${NS}μC yapıp ölçüm alın. Sonra *F*–*q*₁ grafiğini çizin.`,
      acikla: `Kuvvet *q*₁ ile doğru orantılı artar: 20${NS}N, 40${NS}N, 60${NS}N, ... *q*₁ iki katına çıkınca kuvvet de iki katına çıkar. *F*–*q*₁ grafiği başlangıç noktasından geçen bir doğrudur; eğimi yaklaşık 20${NS}N/μC.`,
    },
    {
      tahmin: "İki yükün de büyüklüğü iki katına çıkarsa kuvvet ne olur?",
      dene: `*d* = 3${NS}cm iken önce *q*₁ = *q*₂ = 1${NS}μC, sonra 2${NS}μC, sonra 3${NS}μC için ölçüm alın. Kuvvetleri karşılaştırın.`,
      acikla: `Kuvvet 4 katına çıkar: 10${NS}N, 40${NS}N, 90${NS}N. Kuvvet yalnızca bir yükle değil, yüklerin çarpımıyla (*q*₁·*q*₂) doğru orantılıdır: yükler 2 katına çıkınca çarpım 4, 3 katına çıkınca 9 katına çıkar.`,
    },
    {
      tahmin: "Uzaklık iki katına çıkarsa kuvvet yarıya mı iner, yoksa daha çok mu azalır?",
      dene: `*q*₁ = 1${NS}μC ve *q*₂ = 2${NS}μC iken *d* = 1, 2, 3, 4, 5 ve 6${NS}cm için ölçüm alın. *d* = 2${NS}cm ile *d* = 4${NS}cm'deki kuvvetleri karşılaştırın.`,
      acikla: `Kuvvet yarıya değil, dörtte birine iner: *d* = 2${NS}cm'de 45${NS}N, *d* = 4${NS}cm'de yaklaşık 11,25${NS}N. Kuvvet uzaklığın karesiyle ters orantılıdır: uzaklık 2 katına çıkınca kuvvet 2² = 4 kat azalır.`,
    },
    {
      tahmin: "Hangi grafik bir doğru verir: *F*–*q*₁, *F*–*d* ya da *F*–1/*d*²? Neden?",
      dene: `*q*₁ = 1${NS}μC ve *q*₂ = 2${NS}μC iken *d*'yi 1${NS}cm'den 6${NS}cm'ye kadar değiştirerek ölçüm alın. Önce *F*–*d*, sonra *F*–1/*d*² grafiğini çizin; *q*₁ değiştirerek *F*–*q*₁ grafiğini de çizin.`,
      acikla: `*F*–*q*₁ ve *F*–1/*d*² grafikleri başlangıç noktasından geçen doğrulardır; *F*–*d* grafiği ise bir eğridir. Çünkü *F* yükle doğru, uzaklığın karesiyle ters orantılıdır. *F*–1/*d*² doğrusunun eğimi *k*·*q*₁·*q*₂'dir: yaklaşık 180${NS}N·cm² (= 0,018${NS}N·m²).`,
    },
  ],
};

/** Ayarlardan düzenek (aralığa sıkıştırılmış). */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { q1: a.q1, q2: a.q2, d: a.d, F: kuvvet(a.q1, a.q2, a.d) };
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { force: k.F };
}

export function sure(_ayar) { return OTURMA; }

/** `zaman` saniyedeki durum: ölçer 0'dan ölçülen değere yumuşakça çıkar. */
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
  const okunan = basladi && d.oturdu ? okuma?.force : null;
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = nicelikTR(d.F, "N", 2);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "N", 2); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, { q1: k.q1, q2: k.q2, d: k.d, s1: 1, s2: 1, F: k.F, p: basladi ? d.pay : 0, gosterge, tur: basladi ? "itme" : null, vurgu, lab });
}
