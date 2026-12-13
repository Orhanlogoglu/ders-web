// Düz telin manyetik alanı: straightWireLab deneyi (11. sınıf, "Manyetik alan ve manyetik kuvvet"). Yalnızca web.
// Düzenek: düşey tel (akım içeri), telden d uzakta alan ölçer + pusula. "Ölçüm al" denince ölçer 0'dan ölçülen değere çıkar,
// pusula iğnesi salınıp alan yönünde durur (1,5 s). Ölçülen B (hata %2); B·d türetilmiştir (hata 0).
// Fizik: B = 2·k·I/d; I A, d cm alınınca B(μT) = 20·I/d.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { alan, cizSahne, igneAcisi } from "../../simulasyonlar/straightWireLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = "\u202f";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#7A3FB5";

export const tanim = {
  id: "straightWireLab",
  baslik: "Düz telin manyetik alanı",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "I", ad: "Telden geçen akım", simge: "*I*", birim: "A", aralik: [1, 20], adim: 1, varsayilan: 10 },
    { id: "d", ad: "Tele uzaklık", simge: "*d*", birim: "cm", aralik: [1, 10], adim: 1, varsayilan: 5 },
  ],
  olculen: [
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "μT", ondalik: 1, bagilHata: 0.02 },
    // Hesaplanan: B·d (hata 0; turet tablodaki B'den yeniden hesaplar).
    { id: "Bd", ad: "Alan ile uzaklığın çarpımı", simge: "*B*·*d*", birim: "μT·cm", ondalik: 1, bagilHata: 0 },
  ],
  grafikler: [
    { x: "I", y: "B", orijin: true },                       // doğru, eğim 20/d (μT/A)
    { x: "d", y: "B" },                                       // hiperbol
    { x: "d", y: "B", xDonusum: "ters", orijin: true },       // doğru, eğim 20·I (μT·cm)
    { x: "I", y: "Bd", orijin: true },                        // doğru, eğim 20 (μT·cm/A)
  ],
  formuller: ["*B* = 2*k*·*I* / *d*", "*k* = 10⁻⁷ N/A²"],
  sorular: [
    {
      tahmin: "Alan ölçeri telden iki kat uzağa alırsak ölçülen alan nasıl değişir?",
      dene: `*I* = 10${NS}A sabitken *d* = 1, 2, 3, ... 10${NS}cm için ölçüm alın. *B*–*d* ve *B*–1/*d* grafiklerini çizin.`,
      acikla: `Alan yarıya iner: *d* = 5${NS}cm'de 40${NS}μT, 10${NS}cm'de 20${NS}μT. *B*–*d* grafiği eğri (hiperbol), *B*–1/*d* grafiği başlangıç noktasından geçen bir doğrudur; eğimi 2*k*·*I* = 200${NS}μT·cm.`,
    },
    {
      tahmin: "Telden geçen akım 2 katına çıkarsa, aynı noktadaki alan ne olur?",
      dene: `*d* = 5${NS}cm sabitken *I* = 2, 4, 6, ... 20${NS}A yapıp ölçüm alın. *B*–*I* grafiğini çizin.`,
      acikla: `Alan 2 katına çıkar: 10${NS}A'de 40${NS}μT, 20${NS}A'de 80${NS}μT. *B*–*I* grafiği başlangıç noktasından geçen bir doğrudur; eğimi 2*k*/*d* = 4${NS}μT/A.`,
    },
    {
      tahmin: "Düz telin alanı neden uzaklığın karesiyle değil, uzaklıkla ters orantılı azalır?",
      dene: `*I* = 5, 10, 15 ve 20${NS}A için *d* = 2, 4 ve 8${NS}cm'de ölçüm alıp *B*·*d* sütununa bakın; *B*·*d*–*I* grafiğini çizin.`,
      acikla: `*B*·*d* çarpımı her uzaklıkta aynı akım için aynı kalır (*I* = 10${NS}A için 200${NS}μT·cm); yani *B* ∝ 1/*d*. Alanı üreten tel çok uzun olduğundan alan çizgileri yalnızca çember doğrultusunda yayılır: çevre 2π*d* ile büyür, alan 1/*d* ile azalır. Nokta yükte olduğu gibi küre yüzeyine (4π*d*²) yayılmaz. *B*·*d*–*I* grafiği doğrudur; eğimi 2*k* = 20${NS}μT·cm/A.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { I: a.I, d: a.d, B: alan(a.I, a.d) };
}

export function olc(ayar) {
  const k = kurulum(ayar);
  return { B: k.B, Bd: k.B * k.d };
}

export function turet(degerler, ayar) {
  const r = { ...degerler };
  const k = kurulum(ayar);
  if (Number.isFinite(degerler.B)) r.Bd = degerler.B * k.d;
  return r;
}

export function sure(_ayar) { return OTURMA; }

export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  const pay = x * x * (3 - 2 * x);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay, B: k.B * pay };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const okunan = basladi && d.oturdu ? okuma?.B : null;
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = nicelikTR(d.B, "μT", 1);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "μT", 1); vurgu = true; }
  else gosterge = "…";
  // Pusula iğnesi: başlamadan önce 40° sapmış; sönümlü salınımla alan yönüne oturur.
  const hedef = igneAcisi(true), t = d.zaman;
  const igne = basladi ? hedef + 0.7 * Math.exp(-3.2 * t) * Math.cos(9 * t) : hedef + 0.7;
  cizSahne(ctx, w, h, {
    I: k.I, d: k.d, ic: true, B: k.B, p: basladi ? d.pay : 0, igne, vurgu,
    ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer",
    lab,
  });
}
