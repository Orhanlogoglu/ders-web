// Manyetik akı: fluxLab deneyi (11. sınıf, İndüksiyon akımı; program içi). Yalnızca web.
// Düzenek: düzgün B alanında A alanlı düz yüzey; yüzeyin normali alanla θ açısı yapar. "Ölçüm al" denince akı ölçer 0'dan ölçülen değere
// çıkar, 1,5 s'de oturur. Ölçülen Φ (hata %2); cosθ öğrencinin hesabıdır (turet, hata 0): Φ–cosθ grafiği için.
// Fizik: Φ = B·A·cosθ (Wb); B T, A m².
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { aki, kosinus, uc3, cizSahne } from "../../simulasyonlar/fluxLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR_KOYU = "#5B2A8C";

export const tanim = {
  id: "fluxLab",
  baslik: "Manyetik akı",
  konular: ["g11-elektrik-induksiyon-akimi"],
  parametreler: [
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.1, 1.0], adim: 0.1, varsayilan: 0.5 },
    { id: "A", ad: "Yüzey alanı", simge: "*A*", birim: "m²", aralik: [0.01, 0.05], adim: 0.01, varsayilan: 0.02 },
    { id: "teta", ad: "Normal ile alan arasındaki açı", simge: "*θ*", birim: "°", aralik: [0, 90], adim: 5, varsayilan: 0 },
  ],
  olculen: [
    { id: "phi", ad: "Manyetik akı", simge: "*Φ*", birim: "Wb", ondalik: 4, bagilHata: 0.02 },
    { id: "kos", ad: "cos θ (hesaplanır)", simge: "cos *θ*", birim: "", ondalik: 3, bagilHata: 0 },
  ],
  grafikler: [
    { x: "B", y: "phi", orijin: true },        // doğru, eğim A·cosθ
    { x: "A", y: "phi", orijin: true },        // doğru, eğim B·cosθ
    { x: "teta", y: "phi" },                   // kosinüs eğrisi (doğru değil)
    { x: "kos", y: "phi", orijin: true },      // doğru, eğim B·A
  ],
  formuller: ["*Φ* = *B*·*A*·cos *θ*", "1 Wb = 1 T·m²"],
  sorular: [
    {
      tahmin: "Yüzey alana dik iken (θ = 0°) yüzey alanını 2 katına çıkarırsak akı nasıl değişir?",
      dene: `*B* = 0,5${NS}T ve *θ* = 0° sabitken *A* = 0,01; 0,02; 0,03; 0,04; 0,05${NS}m² için ölçüm alın. *Φ*–*A* grafiğini çizin.`,
      acikla: `Akı 2 katına çıkar: *A* = 0,01${NS}m²'de 0,0050${NS}Wb, 0,02${NS}m²'de 0,0100${NS}Wb. *Φ*–*A* grafiği başlangıç noktasından geçen bir doğrudur; eğimi *B*·cos *θ* = 0,5${NS}T. Aynı sonuç *B* 2 katına çıkınca da elde edilir.`,
    },
    {
      tahmin: "Yüzey eğildikçe (θ büyüdükçe) akı nasıl değişir? Hangi açıda akı sıfır, hangisinde en büyüktür?",
      dene: `*B* = 0,5${NS}T ve *A* = 0,02${NS}m² sabitken *θ* = 0°, 15°, 30°, ... 90° için ölçüm alın. *Φ*–*θ* ve *Φ*–cos *θ* grafiklerini çizin.`,
      acikla: `Akı *θ* = 0°'de en büyüktür (0,0100${NS}Wb), *θ* = 60°'de yarıya (0,0050${NS}Wb) iner, *θ* = 90°'de sıfırdır: yüzey alana paralel olunca yüzeyden çizgi geçmez. *Φ*–*θ* grafiği doğru değil, kosinüs eğrisidir; *Φ*–cos *θ* grafiği ise başlangıç noktasından geçen bir doğrudur ve eğimi *B*·*A* = 0,0100${NS}Wb'dir.`,
    },
    {
      tahmin: "Akıyı 2 katına çıkarmak için hangi değişiklikler yapılabilir?",
      dene: `*B* = 0,3${NS}T, *A* = 0,02${NS}m², *θ* = 60° ile ölçüm alın. Sonra ilk duruma göre tek değişiklikle üç ölçüm daha alın: *B* = 0,6${NS}T; *A* = 0,04${NS}m²; *θ* = 0°.`,
      acikla: `*Φ* = *B*·*A*·cos *θ* olduğundan *B* ya da *A* 2 katına çıkarsa akı 2 katına çıkar. *θ* = 60°'den 0°'ye gelirse cos *θ* 0,5'ten 1'e çıkar, akı yine 2 katı olur. İlk ölçüm 0,0030${NS}Wb, diğer üçü 0,0060${NS}Wb çıkar: üç değişiklik birbirinin yerini tutar.`,
    },
    {
      tahmin: "Hangi koşulda yüzeyden geçen akı sıfır olur?",
      dene: `*B* = 1,0${NS}T ve *A* = 0,05${NS}m² gibi büyük değerler verin; *θ* = 90° için ölçüm alın.`,
      acikla: `*θ* = 90° olduğunda (yüzey alana paralel, normal alana dik) cos *θ* = 0 ve akı sıfırdır; *B* ve *A* ne kadar büyük olursa olsun değişmez. Alan çizgileri yüzeyi delmez, yüzeye teğet geçer.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { B: a.B, A: a.A, teta: a.teta, kos: kosinus(a.teta), phi: aki(a.B, a.A, a.teta) };
}
export function olc(ayar) { const k = kurulum(ayar); return { phi: k.phi, kos: k.kos }; }
export function turet(degerler, ayar) { return { ...degerler, kos: kurulum(ayar).kos }; }
export function sure(_ayar) { return OTURMA; }

export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  const pay = x * x * (3 - 2 * x);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay, phi: k.phi * pay };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const okunan = basladi && d.oturdu ? okuma?.phi : null;
  const bic = (v) => (v === 0 ? "0 Wb" : nicelikTR(v, "Wb", 4));
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = bic(d.phi);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = bic(okunan); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, {
    B: k.B, A: k.A, teta: k.teta, phi: k.phi, vurgu,
    ana: "*Φ* = " + gosterge, anaRenk: basladi ? MOR_KOYU : "#151B26", alt: "akı ölçer",
    lab,
  });
}
