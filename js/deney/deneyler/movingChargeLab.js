// Düzgün manyetik alanda hareketli yüklü parçacık: movingChargeLab deneyi (11. sınıf; PROGRAM DIŞI). Yalnızca web.
// Düzenek: sayfaya giren düzgün alanda, alana dik v hızıyla giren q = ±1,6·10⁻¹⁹ C yüklü, m = (1–4) proton kütleli parçacık.
// "Ölçüm al" denince parçacık bir tur atar (2,5 s), sonra ölçülen r ve T panelde görünür. Ölçülen r (hata %2), T (hata %2).
// Fizik: r = m·v/(q·B); T = 2π·m/(q·B) (v'ye bağlı değil). Gerçek SI sayıları (proton: r = 0,209 m, T = 327,9 ns varsayılanda).
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { yaricap, periyot, cizSahne, bilimsel, yaricapMetni } from "../../simulasyonlar/movingChargeLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const TUR = 2.5, OTURMA = 3;
const KIRMIZI = "#CC1F3A";

export const tanim = {
  id: "movingChargeLab",
  baslik: "Manyetik alanda hareketli yüklü parçacık",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "v", ad: "Parçacığın hızı", simge: "*v*", birim: "×10⁶ m/s", aralik: [1, 10], adim: 1, varsayilan: 4 },
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.05, 0.5], adim: 0.05, varsayilan: 0.2 },
    { id: "m", ad: "Kütle (proton kütlesi katı)", simge: "*m*", birim: "", aralik: [1, 4], adim: 1, varsayilan: 1 },
    { id: "isaret", ad: "Yükün işareti", simge: "*q*", birim: "", aralik: [0, 1], adim: 1, varsayilan: 0, secenekler: ["artı (+)", "eksi (−)"] },
  ],
  olculen: [
    { id: "r", ad: "Yörüngenin yarıçapı", simge: "*r*", birim: "m", ondalik: 4, bagilHata: 0.02 },
    { id: "T", ad: "Dönme periyodu", simge: "*T*", birim: "ns", ondalik: 1, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "v", y: "r", orijin: true },                       // doğru, eğim m/(q·B)
    { x: "B", y: "r", xDonusum: "ters", orijin: true },     // doğru, eğim m·v/q
    { x: "m", y: "r", orijin: true },                       // doğru, eğim v/(q·B)
    { x: "v", y: "T" },                                     // yatay doğru: T hızdan bağımsız
  ],
  formuller: ["*r* = *m*·*v* / (*q*·*B*)", "*T* = 2π*m* / (*q*·*B*)", "*q* = 1,6·10⁻¹⁹ C, *m*ₚ = 1,67·10⁻²⁷ kg"],
  sorular: [
    {
      tahmin: "Parçacığın hızı 2 katına çıkarsa yörüngenin yarıçapı ve dönme periyodu nasıl değişir?",
      dene: `*B* = 0,2${NS}T, *m* = 1 sabitken *v* = 1, 2, 3, ... 10 (×10⁶${NS}m/s) için ölçüm alın. *r*–*v* ve *T*–*v* grafiklerini çizin.`,
      acikla: `Yarıçap 2 katına çıkar (*r* ∝ *v*): *v* = 4·10⁶${NS}m/s'de 0,209${NS}m, 8·10⁶${NS}m/s'de 0,418${NS}m. Periyot değişmez: hızlı parçacık daha büyük çember çizer ama aynı sürede bir tur atar; *T*–*v* grafiği yatay bir doğrudur (*T* ≈ 327,9${NS}ns).`,
    },
    {
      tahmin: "Manyetik alan 2 katına çıkarılırsa yarıçap ve periyot ne olur?",
      dene: `*v* = 4·10⁶${NS}m/s, *m* = 1 sabitken *B* = 0,05; 0,10; ... 0,50${NS}T için ölçüm alın. *r*–*B* ve *r*–1/*B* grafiklerini çizin.`,
      acikla: `İkisi de yarıya iner: *B* = 0,1${NS}T'de *r* = 0,418${NS}m, 0,2${NS}T'de 0,209${NS}m. *r*–*B* grafiği eğri (hiperbol), *r*–1/*B* grafiği başlangıçtan geçen doğrudur; eğimi *m*·*v*/*q* ≈ 0,0418${NS}m·T.`,
    },
    {
      tahmin: "Aynı hız ve alanda kütlesi 2 katı olan parçacığın (döteron) yörünge yarıçapı nasıl olur?",
      dene: `*v* = 4·10⁶${NS}m/s, *B* = 0,2${NS}T sabitken *m* = 1, 2, 3, 4 için ölçüm alın. *r*–*m* grafiğini çizin.`,
      acikla: `Yarıçap 2 katına çıkar: eylemsizliği büyük parçacık daha zor döner. *r*–*m* grafiği başlangıçtan geçen doğrudur; eğimi *v*/(*q*·*B*) ≈ 0,209${NS}m. Periyot da kütleyle orantılı artar (*T* ∝ *m*).`,
    },
    {
      tahmin: "Yükün işareti eksiye çevrilirse yarıçap ve dönüş yönü nasıl değişir?",
      dene: `Yükün işaretini "eksi (−)" yapıp ölçüm alın; parçacığın dönüş yönüne ve r, T değerlerine bakın.`,
      acikla: `Yarıçap ve periyot değişmez (yalnızca yükün büyüklüğü girer); dönüş yönü ters olur: alan sayfaya girerken artı yük saat yönünün tersine, eksi yük saat yönünde döner. Kuvvet hıza dik olduğundan iş yapmaz; sürat ve kinetik enerji sabit kalır.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const m = Math.round(a.m), s = Math.round(a.isaret) === 1 ? -1 : 1;
  return { v: a.v, B: a.B, m, isaret: s, r: yaricap(m, a.v, a.B), T: periyot(m, a.B) };
}
export function olc(ayar) { const k = kurulum(ayar); return { r: k.r, T: k.T * 1e9 }; }
export function sure(_ayar) { return OTURMA; }

export function durum(ayar, zaman) {
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const tur = Math.min(t / TUR, 1);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, tur, fi: 2 * Math.PI * tur * 0.999 };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  let ana = { r: "—", T: "—" }, vurgu = false;
  if (basladi && d.oturdu && okuma && Number.isFinite(okuma.r) && Number.isFinite(okuma.T)) {
    ana = { r: nicelikTR(okuma.r, "m", 4), T: nicelikTR(okuma.T, "ns", 1) }; vurgu = true;
  } else if (basladi) ana = { r: "…", T: "…" };
  cizSahne(ctx, w, h, { ...k, fi: d.fi, iz: basladi ? Math.max(d.tur, 0.001) : 1, ana, vurgu, anaRenk: basladi ? KIRMIZI : "#151B26", lab });
}
void bilimsel; void yaricapMetni;
