// Elektriksel alan: electricFieldLab deneyi (11. sınıf, "Elektriksel kuvvet": alan neye bağlı?). Yalnızca web.
// Düzenek: artı kaynak yük Q, ondan d uzaktaki P noktasında artı deneme yükü q₀ ve kuvvet ölçer. "Ölçüm al" denince ölçer
// 0'dan ölçülen değere yumuşakça çıkar (0,2–1,2 s), 1,5 s'de oturur; kuvvet oku da aynı oranda uzar.
// Ölçülen yalnızca kuvvet F (hata %2); alan E = F/q₀ öğrencinin hesabıdır (turet, tablodaki F'den, hata 0).
// Fizik: E = k·Q / d²; F = q₀·E. Q nC, d m, q₀ nC alınınca E = 9·Q/d² (N/C), F = q₀·E (nN).
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { alan, kuvvet, cizSahne } from "../../simulasyonlar/electricFieldLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#7A3FB5";

export const tanim = {
  id: "electricFieldLab",
  baslik: "Elektriksel alan",
  konular: ["g11-elektrik-elektriksel-kuvvet"],
  parametreler: [
    { id: "Q", ad: "Kaynak yükün büyüklüğü", simge: "*Q*", birim: "nC", aralik: [1, 8], adim: 1, varsayilan: 4 },
    { id: "d", ad: "Kaynak yüke uzaklık", simge: "*d*", birim: "m", aralik: [1, 4], adim: 0.5, varsayilan: 2 },
    { id: "q0", ad: "Deneme yükünün büyüklüğü", simge: "*q*₀", birim: "nC", aralik: [1, 4], adim: 1, varsayilan: 1 },
  ],
  olculen: [
    { id: "force", ad: "Deneme yüküne etki eden kuvvet", simge: "*F*", birim: "nN", ondalik: 2, bagilHata: 0.02 },
    // Hesaplanan büyüklük: E = F/q₀ (hata 0; turet tablodaki F'den yeniden hesaplar).
    { id: "field", ad: "Alan şiddeti (E = F/q₀)", simge: "*E*", birim: "N/C", ondalik: 2, bagilHata: 0 },
  ],
  grafikler: [
    // E–d: eğri (uzaklık arttıkça hızla azalır).
    { x: "d", y: "field" },
    // E–1/d²: orijinden geçen doğru, eğim = 9·Q N·m²/C = k·Q.
    { x: "d", y: "field", xDonusum: "tersKare", orijin: true },
    // E–Q: orijinden geçen doğru, eğim = 9/d² (N/C)/nC.
    { x: "Q", y: "field", orijin: true },
    // F–q₀: orijinden geçen doğru, eğim = E.
    { x: "q0", y: "force", orijin: true },
    // E–q₀: yatay doğru (alan deneme yüküne bağlı değildir).
    { x: "q0", y: "field" },
  ],
  formuller: ["*E* = *k*·*Q* / *d*²", "*F* = *q*₀·*E*", "*k* = 9·10⁹ N·m²/C²"],
  sorular: [
    {
      tahmin: "Alanı oluşturan yük 2 katına çıkarsa, bir noktadaki alan nasıl değişir?",
      dene: `*d* = 2${NS}m ve *q*₀ = 1${NS}nC sabitken *Q*'yu 1, 2, 3, ... 8${NS}nC yapıp ölçüm alın. Sonra *E*–*Q* grafiğini çizin.`,
      acikla: `Alan *Q* ile doğru orantılı artar: *Q* = 4${NS}nC iken 9${NS}N/C, *Q* = 8${NS}nC iken 18${NS}N/C. *E*–*Q* grafiği başlangıç noktasından geçen bir doğrudur; eğimi 9/*d*² = 2,25${NS}(N/C)/nC.`,
    },
    {
      tahmin: "Noktayı yükten uzaklaştırırsak alan, kuvvetteki gibi uzaklığın karesiyle mi azalır?",
      dene: `*Q* = 4${NS}nC ve *q*₀ = 1${NS}nC iken *d* = 1, 2, 3 ve 4${NS}m için ölçüm alın. Önce *E*–*d*, sonra *E*–1/*d*² grafiğini çizin.`,
      acikla: `Evet: *d* = 1${NS}m'de 36${NS}N/C, 2${NS}m'de 9${NS}N/C, 3${NS}m'de 4${NS}N/C. Uzaklık 2 katına çıkınca alan 2² = 4 kat azalır. *E*–*d* grafiği eğri, *E*–1/*d*² grafiği başlangıç noktasından geçen bir doğrudur; eğimi *k*·*Q* = 36${NS}N·m²/C.`,
    },
    {
      tahmin: "Noktaya konan deneme yükü büyütülürse alan değişir mi? Deneme yüküne etki eden kuvvet değişir mi?",
      dene: `*Q* = 4${NS}nC ve *d* = 2${NS}m sabitken *q*₀'ı 1, 2, 3 ve 4${NS}nC yapıp ölçüm alın. *F*–*q*₀ ve *E*–*q*₀ grafiklerini çizin.`,
      acikla: `Kuvvet değişir, alan değişmez. *F* = *q*₀·*E* olduğundan kuvvet *q*₀ ile doğru orantılı artar (9, 18, 27, 36${NS}nN; eğim *E* = 9${NS}N/C). Ama *E* = *F*/*q*₀ her seferinde 9${NS}N/C bulunur: *E*–*q*₀ grafiği yataydır. Alan yalnızca kaynak yüke ve uzaklığa bağlıdır; deneme yükü alanı yoklamak içindir.`,
    },
    {
      tahmin: "Elektroskoba yaklaşan yüklü çubuk yaprakları neden daha çok açar? Alan kavramıyla açıklamayı deneyin.",
      dene: `*Q* = 4${NS}nC ve *q*₀ = 1${NS}nC iken *d*'yi 4${NS}m'den 1${NS}m'ye doğru azaltarak alanı ölçün; alanın nasıl değiştiğine bakın.`,
      acikla: `Çubuğa yaklaştıkça elektroskobun bulunduğu yerdeki alan büyür (*d* = 4${NS}m'de 2,25${NS}N/C, 1${NS}m'de 36${NS}N/C). Alan büyüdükçe yapraklardaki yüklere etki eden kuvvet (*F* = *q*·*E*) de büyür; yapraklar birbirini ve gövdeyi daha çok iter, daha çok açılır.`,
    },
  ],
};

/** Ayarlardan düzenek (aralığa sıkıştırılmış). */
export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const E = alan(a.Q, a.d);
  return { Q: a.Q, d: a.d, q0: a.q0, E, F: kuvvet(a.q0, E) };
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { force: k.F, field: k.E };
}

/** Türetilmiş büyüklük, öğrencinin hesabıyla: E = F/q₀, tablodaki (hatalı, yuvarlanmış) F'den. */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  const k = kurulum(ayar), F = degerler.force;
  if (Number.isFinite(F)) r.field = F / k.q0;
  return r;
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
  else if (!d.oturdu) gosterge = nicelikTR(d.F, "nN", 2);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "nN", 2); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, {
    Q: k.Q, d: k.d, q0: k.q0, s: 1, E: k.E, F: k.F, p: basladi ? d.pay : 0, vurgu,
    ana: "*F* = " + gosterge, anaRenk: basladi ? "#C2313F" : "#34455B", alt: "kuvvet ölçer", lab,
  });
}
