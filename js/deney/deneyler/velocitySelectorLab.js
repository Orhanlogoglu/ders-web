// Hız seçici: velocitySelectorLab deneyi (11. sınıf, "Manyetik kuvvet"; PROGRAM DIŞI). Yalnızca web.
// Düzenek: levhalar arasında aşağı yönlü düzgün E ve sayfaya giren düzgün B; q = ±1,6·10⁻¹⁹ C yüklü parçacık +x yönünde, ikisine dik girer.
// "Ölçüm al" denince parçacık levhalar arasından geçer (2 s), sonra ölçülen F_E ve F_B (hata %2) panelde görünür. Tablodaki F_net = F_B − F_E ve
// vₛ = v·F_E/F_B (parçacığı sapmasız geçiren hız) öğrencinin hesabıdır (`turet`): bağıl hata bu yüzden birleşir.
// Fizik: F_E = q·E; F_B = q·v·B; F_E = F_B → v = E/B. Gerçek SI sayıları: E = 5 kV/m, B = 50 mT, v = 100 km/s → F_E = F_B = 8,0·10⁻¹⁶ N, vₛ = 100 km/s.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { kur, cizSahne, elektrikKuvveti, manyetikKuvveti, secilenHiz } from "../../simulasyonlar/velocitySelectorLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const GECIS = 2, OTURMA = 2.5;
const KIRMIZI = "#CC1F3A";

export const tanim = {
  id: "velocitySelectorLab",
  baslik: "Hız seçici: elektrik ve manyetik alan birlikte",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "v", ad: "Parçacığın hızı", simge: "*v*", birim: "km/s", aralik: [10, 500], adim: 10, varsayilan: 100 },
    { id: "E", ad: "Elektrik alan", simge: "*E*", birim: "kV/m", aralik: [1, 10], adim: 1, varsayilan: 5 },
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "mT", aralik: [20, 100], adim: 10, varsayilan: 50 },
    { id: "isaret", ad: "Yükün işareti", simge: "*q*", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: ["artı (proton)", "eksi (elektron)"] },
  ],
  olculen: [
    { id: "FE", ad: "Elektrik kuvveti", simge: "*F*ₑ", birim: "×10⁻¹⁶ N", ondalik: 2, bagilHata: 0.02 },
    { id: "FB", ad: "Manyetik kuvvet", simge: "*F*ₘ", birim: "×10⁻¹⁶ N", ondalik: 2, bagilHata: 0.02 },
    { id: "Fnet", ad: "Bileşke (*F*ₘ − *F*ₑ)", simge: "*F*net", birim: "×10⁻¹⁶ N", ondalik: 2, bagilHata: 0 },
    { id: "vs", ad: "Sapmasız geçen hız", simge: "*v*ₛ", birim: "km/s", ondalik: 1, bagilHata: 0 },
  ],
  grafikler: [
    { x: "v", y: "FB", orijin: true },                      // doğru, eğim q·B
    { x: "v", y: "Fnet" },                                   // doğru, eğim q·B; v = vₛ'de sıfırdan geçer
    { x: "E", y: "FE", orijin: true },                       // doğru, eğim q
    { x: "E", y: "vs", orijin: true },                       // doğru, eğim 1/B
    { x: "B", y: "vs", xDonusum: "ters", orijin: true },     // doğru, eğim E
  ],
  formuller: ["*F*ₑ = *q*·*E*", "*F*ₘ = *q*·*v*·*B*", "*q*·*E* = *q*·*v*·*B* → *v* = *E* / *B*", "*q* = 1,6·10⁻¹⁹ C"],
  sorular: [
    {
      tahmin: "Parçacığın hızı 2 katına çıkarsa elektrik ve manyetik kuvvet nasıl değişir? Hangisi baskın olur?",
      dene: `*E* = 5${NS}kV/m, *B* = 50${NS}mT sabitken *v* = 50, 100, 150, 200, 300${NS}km/s için ölçüm alın. *F*ₘ–*v* ve *F*net–*v* grafiklerini çizin.`,
      acikla: `Elektrik kuvveti hıza bağlı değildir (*F*ₑ = 8,00·10⁻¹⁶${NS}N sabit); manyetik kuvvet hızla doğru orantılı artar (50${NS}km/s'de 4,00, 100${NS}km/s'de 8,00, 200${NS}km/s'de 16,0·10⁻¹⁶${NS}N). *F*net–*v* doğrusu eğimi *q*·*B* olan bir doğrudur ve *v* = 100${NS}km/s'de sıfırdan geçer: bu hızdan büyükte manyetik, küçükte elektrik kuvvet baskındır.`,
    },
    {
      tahmin: "Elektrik alan 2 katına çıkarılırsa parçacığın sapmadan geçtiği hız nasıl değişir?",
      dene: `*B* = 50${NS}mT sabitken *E* = 2, 4, 6, 8, 10${NS}kV/m için ölçüm alın (hız herhangi bir değer olabilir). Tablodaki *v*ₛ sütununa bakın ve *v*ₛ–*E* grafiğini çizin.`,
      acikla: `Sapmasız geçen hız 2 katına çıkar: *v*ₛ = *E*/*B* (*E* = 5${NS}kV/m'de 100, 10${NS}kV/m'de 200${NS}km/s). *v*ₛ–*E* grafiği başlangıçtan geçen bir doğrudur; eğimi 1/*B* = 20${NS}km/s her kV/m için. Alan 2 katına çıkınca elektrik kuvveti de 2 katına çıktığından dengeyi sağlayan manyetik kuvvet için hız 2 katı gerekir.`,
    },
    {
      tahmin: "Yükün işareti eksiye (elektron) çevrilirse sapmasız geçen hız ve sapma yönü ne olur?",
      dene: `*v* = 150${NS}km/s, *E* = 5${NS}kV/m, *B* = 50${NS}mT iken önce artı, sonra eksi yükle ölçüm alıp parçacığın yoluna bakın.`,
      acikla: `Sapmasız geçen hız değişmez (*v*ₛ = 100${NS}km/s): *q* iki kuvvette de aynen çarpan olarak vardır. Ama her iki kuvvet de ters yönde olduğundan sapma yönü tersine döner: *v* > *v*ₛ iken artı yük yukarı, eksi yük aşağı sapar. Kuvvetlerin büyüklükleri aynıdır (*F*ₑ = 8,00, *F*ₘ = 12,0·10⁻¹⁶${NS}N).`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return kur({ E: a.E, B: a.B, v: a.v, isaret: Math.round(a.isaret) === 1 ? 1 : 0 });
}
export function olc(ayar) {
  const k = kurulum(ayar);
  return { FE: k.FE, FB: k.FB, Fnet: k.FB - k.FE, vs: k.vs };
}
export function sure(_ayar) { return OTURMA; }

/** Türetilmiş değerler: tablodaki (hatalı, yuvarlanmış) kuvvetlerden öğrencinin hesabıyla. */
export function turet(degerler, ayar) {
  const r = { ...degerler };
  const a = ayarSik(tanim, ayar);
  if (Number.isFinite(degerler.FE) && Number.isFinite(degerler.FB)) {
    r.Fnet = degerler.FB - degerler.FE;
    if (degerler.FB > 0) r.vs = a.v * degerler.FE / degerler.FB;
  }
  return r;
}

export function durum(ayar, zaman) {
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, gecis: Math.min(t / GECIS, 1) };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  let ana = { v: "—", f: "" }, vurgu = false;
  if (basladi && d.oturdu && okuma && Number.isFinite(okuma.FE) && Number.isFinite(okuma.FB)) {
    ana = { v: nicelikTR(okuma.vs ?? k.vs, "km/s", 1), f: "" }; vurgu = true;
  } else if (basladi) ana = { v: "…", f: "" };
  cizSahne(ctx, w, h, { ...k, konumPay: basladi ? Math.max(d.gecis, 0.001) : 1, ana, vurgu, anaRenk: basladi ? KIRMIZI : "#151B26", lab });
}
void elektrikKuvveti; void manyetikKuvveti; void secilenHiz;
