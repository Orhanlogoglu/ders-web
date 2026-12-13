// Çembersel telin merkezindeki alan: loopLab deneyi (11. sınıf, program dışı). Yalnızca web.
// Düzenek: N sarımlı, r yarıçaplı çembersel tel (akım saat yönünün tersine), merkezde alan ölçer. "Ölçüm al" denince ölçer
// 0'dan ölçülen değere çıkar, 1,5 s'de oturur. Ölçülen B (hata %2).
// Fizik: B = 2π·k·N·I/r; I A, r cm alınınca B(μT) = 20π·N·I/r.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { alan, cizSahne } from "../../simulasyonlar/loopLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = "\u202f";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#7A3FB5";

export const tanim = {
  id: "loopLab",
  baslik: "Çembersel telin merkezindeki alan",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "I", ad: "Telden geçen akım", simge: "*I*", birim: "A", aralik: [1, 10], adim: 1, varsayilan: 4 },
    { id: "N", ad: "Sarım sayısı", simge: "*N*", birim: "", aralik: [1, 10], adim: 1, varsayilan: 3 },
    { id: "r", ad: "Çemberin yarıçapı", simge: "*r*", birim: "cm", aralik: [1, 10], adim: 1, varsayilan: 5 },
  ],
  olculen: [
    { id: "B", ad: "Merkezdeki manyetik alan", simge: "*B*", birim: "μT", ondalik: 1, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "I", y: "B", orijin: true },                       // doğru, eğim 20π·N/r
    { x: "N", y: "B", orijin: true },                       // doğru, eğim 20π·I/r
    { x: "r", y: "B" },                                     // hiperbol
    { x: "r", y: "B", xDonusum: "ters", orijin: true },     // doğru, eğim 20π·N·I
  ],
  formuller: ["*B* = 2π·*k*·*N*·*I* / *r*", "*k* = 10⁻⁷ N/A²"],
  sorular: [
    {
      tahmin: "Çemberin yarıçapı yarıya inerse merkezdeki alan nasıl değişir?",
      dene: `*I* = 4${NS}A ve *N* = 1 sabitken *r* = 10, 8, 5, 4, 2 ve 1${NS}cm için ölçüm alın. *B*–*r* ve *B*–1/*r* grafiklerini çizin.`,
      acikla: `Alan 2 katına çıkar: *r* = 10${NS}cm'de 25,1${NS}μT, 5${NS}cm'de 50,3${NS}μT. *B*–*r* grafiği eğri (hiperbol), *B*–1/*r* grafiği başlangıç noktasından geçen bir doğrudur; eğimi 2π*k*·*N*·*I* = 251${NS}μT·cm.`,
    },
    {
      tahmin: "Aynı yarıçapta sarım sayısı 2 katına çıkarsa merkezdeki alan ne olur?",
      dene: `*I* = 4${NS}A ve *r* = 5${NS}cm sabitken *N* = 1, 2, 3, ... 10 için ölçüm alın. *B*–*N* grafiğini çizin.`,
      acikla: `Alan 2 katına çıkar: her sarım merkezde aynı yönde katkı verir. *N* = 1'de 50,3${NS}μT, *N* = 2'de 100,5${NS}μT. *B*–*N* grafiği başlangıç noktasından geçen bir doğrudur; eğimi 20π·*I*/*r* = 50,3${NS}μT.`,
    },
    {
      tahmin: "Akım ters çevrilirse merkezdeki alanın büyüklüğü ve yönü nasıl değişir?",
      dene: `Serbest modda "Akımın yönü"nü değiştirin; ölçerin değerine ve alan sembolüne (⊙ / ⊗) bakın.`,
      acikla: `Büyüklük değişmez, çünkü *B* = 2π*k*·*N*·*I*/*r* akımın büyüklüğüne bağlıdır. Yön zıt olur: saat yönünün tersindeki akımda alan okuyucuya (⊙), saat yönündeki akımda sayfaya (⊗) doğrudur; sağ el kuralı.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { I: a.I, N: Math.round(a.N), r: a.r, B: alan(a.I, Math.round(a.N), a.r) };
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
  else if (!d.oturdu) gosterge = nicelikTR(d.B, "μT", 1);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "μT", 1); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, {
    I: k.I, N: k.N, r: k.r, ters: true, B: k.B, vurgu,
    ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer",
    lab,
  });
}
