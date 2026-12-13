// Çerçeveye etki eden döndürme momenti: torqueLab deneyi (11. sınıf, program dışı). Yalnızca web.
// Düzenek: düzgün alanda dönebilen, N sarımlı dikdörtgen çerçeve (10 cm × 6 cm). "Ölçüm al" denince moment ölçer
// 0'dan ölçülen değere çıkar, 1,5 s'de oturur. Ölçülen τ (hata %2).
// Fizik: τ = N·B·I·A·cos α, A = 0,006 m².
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { moment, kuvvet, cizSahne } from "../../simulasyonlar/torqueLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#7A3FB5";

export const tanim = {
  id: "torqueLab",
  baslik: "Çerçeveye etki eden döndürme momenti",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "alfa", ad: "Çerçeve düzlemi ile alan arasındaki açı", simge: "*α*", birim: "°", aralik: [0, 90], adim: 5, varsayilan: 30 },
    { id: "I", ad: "Çerçeveden geçen akım", simge: "*I*", birim: "A", aralik: [0.5, 5], adim: 0.5, varsayilan: 2 },
    { id: "B", ad: "Manyetik alan", simge: "*B*", birim: "T", aralik: [0.1, 1], adim: 0.1, varsayilan: 0.5 },
    { id: "N", ad: "Sarım sayısı", simge: "*N*", birim: "", aralik: [1, 50], adim: 1, varsayilan: 10 },
  ],
  olculen: [
    { id: "tau", ad: "Döndürme momenti", simge: "τ", birim: "N·m", ondalik: 4, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "I", y: "tau", orijin: true },        // doğru, eğim N·B·A·cos α
    { x: "B", y: "tau", orijin: true },        // doğru, eğim N·I·A·cos α
    { x: "N", y: "tau", orijin: true },        // doğru, eğim B·I·A·cos α
    { x: "alfa", y: "tau" },                   // kosinüs eğrisi (doğru değil)
  ],
  formuller: ["τ = *N*·*B*·*I*·*A*·cos *α*", "*A* = 60 cm²"],
  sorular: [
    {
      tahmin: "Çerçeveden geçen akım 2 katına çıkarsa döndürme momenti nasıl değişir?",
      dene: `*α* = 30°, *B* = 0,5${NS}T, *N* = 10 sabitken *I* = 0,5, 1, 2, 3, 4 ve 5${NS}A için ölçüm alın. τ–*I* grafiğini çizin.`,
      acikla: `Moment 2 katına çıkar: *I* = 2${NS}A'de 0,0520${NS}N·m, 4${NS}A'de 0,1039${NS}N·m. τ–*I* grafiği başlangıç noktasından geçen bir doğrudur; eğimi *N*·*B*·*A*·cos *α* = 0,0260${NS}N·m/A.`,
    },
    {
      tahmin: "Çerçevenin düzlemi alana dik olunca (α = 90°) döndürme momenti ne olur?",
      dene: `*I* = 2${NS}A, *B* = 0,5${NS}T, *N* = 10 sabitken *α* = 0, 15, 30, 45, 60, 75 ve 90° için ölçüm alın. τ–*α* grafiğine bakın.`,
      acikla: `Moment sıfır olur: iki kuvvet aynı doğru üzerinde kalır, kol *b*·cos 90° = 0'dır. *α* = 0'da (düzlem alana paralel) moment en büyüktür, 0,0600${NS}N·m. τ–*α* grafiği doğru değil, kosinüs eğrisidir; en uygun doğrunun R²'si düşüktür.`,
    },
    {
      tahmin: "Akımın yönü ters çevrilirse çerçeveye etki eden moment nasıl değişir?",
      dene: `Serbest modda "Akımın yönü"nü "ters" yapın; kuvvet oklarına ve dönme yönüne bakın.`,
      acikla: `Büyüklük değişmez, yön zıt olur: kuvvetler tersine döner, çerçeve saat yönünün tersi yerine saat yönünde dönmeye çalışır (sağ el kuralı). Bu yüzden motorda komütatör her yarım turda akımı çevirir.`,
    },
    {
      tahmin: "Sarım sayısı 10'dan 20'ye çıkarsa moment nasıl değişir?",
      dene: `*α* = 30°, *I* = 2${NS}A, *B* = 0,5${NS}T sabitken *N* = 5, 10, 20, 30, 40 ve 50 için ölçüm alın. τ–*N* grafiğini çizin.`,
      acikla: `Moment 2 katına çıkar: her sarım aynı katkıyı verir. *N* = 10'da 0,0520${NS}N·m, *N* = 20'de 0,1039${NS}N·m. τ–*N* grafiği başlangıç noktasından geçen bir doğrudur; eğimi *B*·*I*·*A*·cos *α* = 0,0052${NS}N·m.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const N = Math.round(a.N);
  return { alfa: a.alfa, I: a.I, B: a.B, N, F: kuvvet(N, a.B, a.I), tau: moment(N, a.B, a.I, a.alfa) };
}
export function olc(ayar) { return { tau: kurulum(ayar).tau }; }
export function sure(_ayar) { return OTURMA; }

export function durum(ayar, zaman) {
  const k = kurulum(ayar);
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  const pay = x * x * (3 - 2 * x);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay, tau: k.tau * pay };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar);
  const basladi = zaman !== null;
  const d = durum(ayar, zaman ?? 0);
  const okunan = basladi && d.oturdu ? okuma?.tau : null;
  let gosterge, vurgu = false;
  if (!basladi) gosterge = "—";
  else if (!d.oturdu) gosterge = nicelikTR(d.tau, "N·m", 3);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "N·m", 4); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, {
    ...k, ters: false, vurgu,
    ana: "τ = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "moment ölçer",
    lab,
  });
}
