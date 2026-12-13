// Akım makarasının merkezindeki alan: solenoidLab deneyi (11. sınıf, "Manyetik alan ve manyetik kuvvet"). Yalnızca web.
// Düzenek: N sarımlı, ℓ boylu makara (demir çekirdeksiz), eksende alan ölçer. "Ölçüm al" denince ölçer 0'dan ölçülen değere çıkar
// (1,5 s). Ölçülen B (hata %2).
// Fizik: B = 4π·k·N·I/ℓ; I A, ℓ cm alınınca B(mT) = 4π·10⁻²·N·I/ℓ.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { alan, cizSahne } from "../../simulasyonlar/solenoidLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.5;
const MOR = "#7A3FB5";

export const tanim = {
  id: "solenoidLab",
  baslik: "Akım makarasının merkezindeki alan",
  konular: ["g11-elektrik-manyetik-alan-ve-manyetik-kuvvet"],
  parametreler: [
    { id: "I", ad: "Makaradan geçen akım", simge: "*I*", birim: "A", aralik: [0.5, 5], adim: 0.5, varsayilan: 2 },
    { id: "N", ad: "Sarım sayısı", simge: "*N*", birim: "", aralik: [50, 500], adim: 50, varsayilan: 100 },
    { id: "l", ad: "Makaranın boyu", simge: "ℓ", birim: "cm", aralik: [10, 50], adim: 5, varsayilan: 25 },
  ],
  olculen: [
    { id: "B", ad: "Merkezdeki manyetik alan", simge: "*B*", birim: "mT", ondalik: 3, bagilHata: 0.02 },
  ],
  grafikler: [
    { x: "N", y: "B", orijin: true },                       // doğru, eğim 4π·10⁻²·I/ℓ
    { x: "I", y: "B", orijin: true },                       // doğru, eğim 4π·10⁻²·N/ℓ
    { x: "l", y: "B" },                                     // hiperbol
    { x: "l", y: "B", xDonusum: "ters", orijin: true },     // doğru, eğim 4π·10⁻²·N·I
  ],
  formuller: ["*B* = 4π·*k*·*N*·*I* / ℓ", `*k* = 10⁻⁷${NS}N/A²`],
  sorular: [
    {
      tahmin: "Makaranın sarım sayısı 2 katına çıkarsa (boy ve akım aynı) merkezdeki alan nasıl değişir?",
      dene: `*I* = 2${NS}A ve ℓ = 25${NS}cm sabitken *N* = 50, 100, 200, 300, 400 ve 500 için ölçüm alın. *B*–*N* grafiğini çizin.`,
      acikla: `Alan 2 katına çıkar: *N* = 100'de 1,005${NS}mT, *N* = 200'de 2,011${NS}mT. *B*–*N* grafiği başlangıç noktasından geçen bir doğrudur; eğimi 4π*k*·*I*/ℓ = 0,01${NS}mT (sarım başına).`,
    },
    {
      tahmin: "Aynı sarımlar 2 kat uzunluğa yayılırsa (boy 2 katına çıkarsa) merkezdeki alan ne olur?",
      dene: `*I* = 2${NS}A ve *N* = 100 sabitken ℓ = 10, 20, 25, 40 ve 50${NS}cm için ölçüm alın. *B*–ℓ ve *B*–1/ℓ grafiklerini çizin.`,
      acikla: `Alan yarıya iner: ℓ = 25${NS}cm'de 1,005${NS}mT, 50${NS}cm'de 0,503${NS}mT. Sarım yoğunluğu *N*/ℓ yarıya iner. *B*–ℓ grafiği eğri (hiperbol), *B*–1/ℓ grafiği başlangıç noktasından geçen bir doğrudur; eğimi 4π*k*·*N*·*I* = 25,1${NS}mT·cm.`,
    },
    {
      tahmin: "Sarım sayısı ve boy birlikte 2 katına çıkarsa merkezdeki alan ne olur?",
      dene: `*I* = 2${NS}A iken (*N*, ℓ) = (100, 25${NS}cm) ve (200, 50${NS}cm) için ölçüm alıp karşılaştırın.`,
      acikla: `Alan değişmez (her ikisinde de 1,005${NS}mT). Alan sarım sayısının kendisine değil sarım yoğunluğuna, *N*/ℓ oranına bağlıdır; oran aynı kalmıştır.`,
    },
    {
      tahmin: "Makaradan geçen akım ters çevrilirse merkezdeki alanın büyüklüğü ve yönü nasıl değişir?",
      dene: `Serbest modda "Akımın yönü"nü değiştirin; ölçerin değerine ve N, S kutuplarının yerine bakın.`,
      acikla: `Büyüklük değişmez, çünkü *B* akımın büyüklüğüne bağlıdır. Yön zıt olur: N ve S kutupları yer değiştirir (sağ el kuralı).`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  return { I: a.I, N: Math.round(a.N), l: a.l, B: alan(a.I, Math.round(a.N), a.l, false) };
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
  else if (!d.oturdu) gosterge = nicelikTR(d.B, "mT", 3);
  else if (okunan != null && Number.isFinite(okunan)) { gosterge = nicelikTR(okunan, "mT", 3); vurgu = true; }
  else gosterge = "…";
  cizSahne(ctx, w, h, {
    I: k.I, N: k.N, l: k.l, cekirdek: false, solda: false, B: k.B, vurgu,
    ana: "*B* = " + gosterge, anaRenk: basladi ? MOR : "#151B26", alt: "alan ölçer",
    lab,
  });
}
