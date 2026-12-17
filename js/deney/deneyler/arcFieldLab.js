// Çember yayının merkezindeki alan: arcFieldLab deneyi (11. sınıf, "Manyetik alan"). Yalnızca web.
// Düzenek: N sarımlı, r yarıçaplı, α açılı çember yayı (akım saat yönünün tersine), merkezde alan ölçer. "Ölçüm al" denince ölçer 0'dan
// ölçülen değere çıkar (1,5 s). Ölçülen B (hata %2).
// Fizik: B = 2π·k·N·I/r · α/360; I A, r cm alınınca B(μT) = 20π·N·I/r · α/360.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { alan, tamCember, cizSahne } from "../../simulasyonlar/arcFieldLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#5A2A8A";

export const tanim = {
  id: "arcFieldLab",
  baslik: "Çember yayının merkezindeki alan",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "I", ad: "Telden geçen akım", simge: "*I*", birim: "A", aralik: [1, 10], adim: 1, varsayilan: 4 },
    { id: "N", ad: "Sarım sayısı", simge: "*N*", birim: "", aralik: [1, 5], adim: 1, varsayilan: 1 },
    { id: "r", ad: "Yarıçap", simge: "*r*", birim: "cm", aralik: [2, 8], adim: 1, varsayilan: 5 },
    { id: "alfa", ad: "Yay açısı", simge: "*α*", birim: "°", aralik: [30, 360], adim: 30, varsayilan: 180 },
  ],
  olculen: [
    { id: "B", ad: "Merkezdeki manyetik alan", simge: "*B*", birim: "μT", ondalik: 2, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "alfa", y: "B", orijin: true },                    // doğru, eğim 20π·N·I/(360·r)
    { x: "I", y: "B", orijin: true },                       // doğru
    { x: "r", y: "B", xDonusum: "ters", orijin: true },     // doğru, eğim 20π·N·I·α/360
    { x: "N", y: "B", orijin: true },                       // doğru
  ],
  formuller: ["*B* = 2π·*k*·*N*·*I* / *r* · *α*/360", "*k* = 10⁻⁷ N/A²"],
  sorular: [
    {
      tahmin: "Yarım çemberin merkezindeki alan, aynı akım ve yarıçaplı tam çemberin alanının kaçta kaçıdır?",
      dene: `*I* = 4${NS}A, *N* = 1, *r* = 5${NS}cm sabitken *α* = 90, 180, 270 ve 360° için ölçüm alın. *B*–*α* grafiğini çizin.`,
      acikla: `Yarısıdır: *α* = 360°'de 50,27${NS}μT, 180°'de 25,13${NS}μT, 90°'de 12,57${NS}μT. Her yay parçası merkeze aynı yönde ve eşit katkı verir; alan açıyla orantılıdır: *B*–*α* grafiği başlangıç noktasından geçen doğrudur, eğimi 20π·*N*·*I*/(360·*r*) = 0,14${NS}μT/°. Yayın uçlarındaki radyal düz parçalar merkezde alan oluşturmaz.`,
    },
    {
      tahmin: "Yay açısı sabitken yarıçap 2 katına çıkarsa merkezdeki alan ne olur?",
      dene: `*I* = 4${NS}A, *N* = 1, *α* = 180° sabitken *r* = 2, 4, 5, 8${NS}cm için ölçüm alın. *B*–*r* ve *B*–1/*r* grafiklerini çizin.`,
      acikla: `Alan yarıya iner: *r* = 4${NS}cm'de 31,42${NS}μT, 8${NS}cm'de 15,71${NS}μT. *B*–*r* grafiği eğri (hiperbol), *B*–1/*r* grafiği başlangıç noktasından geçen doğrudur; eğimi 20π·*N*·*I*·*α*/360 = 125,7${NS}μT·cm.`,
    },
    {
      tahmin: "Aynı yarıçaplı iki yarım çember birleştirilip tam çember yapılırsa (aynı akım) merkezdeki alan nasıl değişir?",
      dene: `*I* = 6${NS}A, *N* = 1, *r* = 4${NS}cm sabitken *α* = 180° ve *α* = 360° için ölçüm alıp karşılaştırın.`,
      acikla: `Alan 2 katına çıkar: 47,12${NS}μT → 94,25${NS}μT. Aynı yönlü iki yarım çemberin katkıları toplanır; sonuç tam çemberin 2π·*k*·*I*/*r* değeriyle aynıdır.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const I = Math.round(a.I), N = Math.round(a.N), alfa = Math.round(a.alfa / 30) * 30;
  return { I, N, r: a.r, alfa, ters: true, B: alan(I, N, a.r, alfa), Btam: tamCember(I, N, a.r) };
}
export function olc(ayar) { return { B: kurulum(ayar).B }; }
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
  else if (!d.oturdu) gosterge = nicelikTR(d.B, "μT", 2);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "μT", 2); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, { ...k, vurgu, gizle: true, ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer", lab });
}
