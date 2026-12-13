// Transformatör: transformerLab deneyi (11. sınıf Elektrik: Transformatörler). Yalnızca web.
// Düzenek: demir çekirdekli ideal transformatör, alternatif kaynak, iki voltmetre, iki ampermetre, ikincilde lamba (yük direnci R).
// "Ölçüm al" denince göstergeler 0'dan ölçülen değerlere yumuşakça çıkar (0,2–1,2 s), 1,6 s'de oturur; çekirdekte akı alternatif salınır.
// Fizik (ideal): V₂ = V₁·N₂/N₁; I₂ = V₂/R; I₁ = I₂·N₂/N₁ (V₁·I₁ = V₂·I₂). Ölçüm hatası V₂, I₁, I₂ okumalarındadır (%2); V₁ kaynaktan ayarlanır.
// Sarım oranı N₂/N₁ öğrencinin hesabıdır (turet, hata 0): V₂–(N₂/N₁) grafiği için.
import { nicelikTR } from "../../anim/cizim.js";
import { ayarSik } from "../oturum.js";
import { hesapla, parlaklik, cizSahne, satirlar } from "../../simulasyonlar/transformerLab.js";
export { ekSahneKur } from "../../anim/elektrik3d.js";      // görünüş: düzenek 3B (Enerji deneyleri gibi)

const NS = " ";
const BASLAMA = 0.2, YUKSELME_SONU = 1.2, OTURMA = 1.6, PERIYOT = 1.2;

export const tanim = {
  id: "transformerLab",
  baslik: "Transformatörün nitelikleri",
  konular: ["g11-elektrik-transformatorler"],
  parametreler: [
    { id: "N1", ad: "Birincil sarım sayısı", simge: "*N*₁", birim: "", aralik: [50, 600], adim: 50, varsayilan: 200 },
    { id: "N2", ad: "İkincil sarım sayısı", simge: "*N*₂", birim: "", aralik: [50, 600], adim: 50, varsayilan: 400 },
    { id: "V1", ad: "Kaynak gerilimi", simge: "*V*₁", birim: "V", aralik: [2, 12], adim: 1, varsayilan: 6 },
    { id: "R", ad: "Yük direnci", simge: "*R*", birim: "Ω", aralik: [10, 100], adim: 10, varsayilan: 60 },
  ],
  olculen: [
    { id: "V2", ad: "İkincil voltmetrenin gösterdiği gerilim", simge: "*V*₂", birim: "V", ondalik: 2, bagilHata: 0.02 },
    { id: "I1", ad: "Birincil ampermetrenin gösterdiği akım", simge: "*I*₁", birim: "A", ondalik: 3, bagilHata: 0.02 },
    { id: "I2", ad: "İkincil ampermetrenin gösterdiği akım", simge: "*I*₂", birim: "A", ondalik: 3, bagilHata: 0.02 },
    // Öğrencinin hesabı (hata 0): sarım oranı.
    { id: "oran", ad: "Sarım sayıları oranı", simge: "*N*₂/*N*₁", birim: "", ondalik: 3, bagilHata: 0 },
  ],
  grafikler: [
    { x: "N2", y: "V2", orijin: true },    // doğru, eğim V₁/N₁ (V/sarım)
    { x: "N1", y: "V2" },                  // eğri (hiperbol): V₂ ∝ 1/N₁
    { x: "V1", y: "V2", orijin: true },    // doğru, eğim N₂/N₁
    { x: "oran", y: "V2", orijin: true },  // doğru, eğim V₁
    { x: "I2", y: "I1", orijin: true },    // doğru, eğim N₂/N₁
  ],
  formuller: ["*V*₂ / *V*₁ = *N*₂ / *N*₁", "*I*₁ / *I*₂ = *N*₂ / *N*₁", "*V*₁·*I*₁ = *V*₂·*I*₂"],
  sorular: [
    {
      tahmin: "İkincil sarım sayısını 2 katına çıkarırsak ikincil gerilim ve lambadaki güç nasıl değişir?",
      dene: `*N*₁ = 200, *V*₁ = 6${NS}V, *R* = 60${NS}Ω sabitken *N*₂ = 100, 200, 300, 400, 500 ve 600 için ölçüm alın. *V*₂–*N*₂ grafiğini çizin.`,
      acikla: `Gerilim 2 katına çıkar: *N*₂ = 200'de 6${NS}V, *N*₂ = 400'de 12${NS}V. Sarım başına gerilim sabittir; *V*₂–*N*₂ grafiği başlangıçtan geçen bir doğrudur, eğimi *V*₁/*N*₁ = 0,03${NS}V (sarım başına). Gerilim 2 katına çıkınca lambadaki güç *V*₂²/*R* olduğundan 4 katına çıkar (*N*₂ = 200'de 0,6${NS}W, 400'de 2,4${NS}W).`,
    },
    {
      tahmin: "Birincil sarım sayısını 2 katına çıkarırsak ikincil gerilim nasıl değişir?",
      dene: `*N*₂ = 400, *V*₁ = 6${NS}V sabitken *N*₁ = 100, 200, 300, 400 ve 600 için ölçüm alın. *V*₂–*N*₁ grafiğini çizin; sonra *V*₂'yi sarım oranı *N*₂/*N*₁ ile de çizin.`,
      acikla: `Gerilim yarıya iner: *N*₁ = 100'de 24${NS}V, *N*₁ = 200'de 12${NS}V. *V*₂–*N*₁ grafiği bir eğridir (*V*₂ = *V*₁·*N*₂/*N*₁, ters orantı); *V*₂–(*N*₂/*N*₁) grafiği başlangıçtan geçen bir doğrudur ve eğimi kaynak gerilimi *V*₁ = 6${NS}V'tur.`,
    },
    {
      tahmin: "Yük direncini yarıya indirirsek (lamba daha çok akım çeker) iki bobindeki akımlar ve *V*₂ nasıl değişir?",
      dene: `*N*₁ = 200, *N*₂ = 400, *V*₁ = 6${NS}V iken *R* = 60${NS}Ω ve 30${NS}Ω ile ölçüm alın. Sonra *R*'yi 10…100${NS}Ω arasında değiştirip *I*₁–*I*₂ grafiğini çizin.`,
      acikla: `*V*₂ değişmez (12${NS}V), ikincil akım 2 katına çıkar: 0,2${NS}A → 0,4${NS}A. Birincil akım da 2 katına çıkar: 0,4${NS}A → 0,8${NS}A; güç korunur (*V*₁·*I*₁ = 6·0,8 = 4,8${NS}W = *V*₂·*I*₂). *I*₁–*I*₂ grafiği başlangıçtan geçen bir doğrudur; eğimi *N*₂/*N*₁ = 2: gerilimi büyük olan ikincilde akım küçüktür.`,
    },
    {
      tahmin: "İki bobinin sarım sayısı eşitse gerilimler ve akımlar nasıl olur?",
      dene: `*N*₁ = *N*₂ = 300 yapıp *V*₁'i 2…12${NS}V arasında değiştirerek ölçüm alın. *V*₂–*V*₁ grafiğini çizin; sonra *N*₂ = 600 ile tekrarlayıp eğimleri karşılaştırın.`,
      acikla: `*V*₂ = *V*₁ ve *I*₁ = *I*₂ olur (örneğin *V*₁ = 6${NS}V, *R* = 60${NS}Ω iken ikisi de 0,1${NS}A). *V*₂–*V*₁ grafiğinin eğimi *N*₂/*N*₁ = 1; *N*₂ = 600 ile eğim 2 olur. Eşit sarımlı transformatör gerilimi ve akımı değiştirmez, yalnızca devreleri birbirinden ayırır.`,
    },
  ],
};

export function kurulum(ayar) {
  const a = ayarSik(tanim, ayar);
  const s = { N1: Math.round(a.N1), N2: Math.round(a.N2), V1: a.V1, R: a.R };
  return { ...s, ...hesapla(s, false) };
}
export function olc(ayar) { const k = kurulum(ayar); return { V2: k.V2, I1: k.I1, I2: k.I2, oran: k.oran }; }
export function turet(degerler, ayar) { const k = kurulum(ayar); return { ...degerler, oran: k.N2 / k.N1 }; }
export function sure(_ayar) { return OTURMA; }

/** `zaman` saniyedeki durum: göstergeler 0'dan ölçülen değere yumuşakça çıkar. */
export function durum(ayar, zaman) {
  const t = Number.isFinite(zaman) ? Math.min(Math.max(zaman, 0), OTURMA) : 0;
  const x = Math.min(Math.max((t - BASLAMA) / (YUKSELME_SONU - BASLAMA), 0), 1);
  return { zaman: t, oturdu: t >= OTURMA - 1e-9, pay: x * x * (3 - 2 * x) };
}

export function sahne(ctx, w, h, { ayar, zaman = null, okuma = null, lab = null }) {
  const k = kurulum(ayar), basladi = zaman !== null, d = durum(ayar, zaman ?? 0);
  const bitti = basladi && d.oturdu && okuma?.V2 != null;
  const V2 = bitti ? okuma.V2 : k.V2 * d.pay, I1 = bitti ? okuma.I1 : k.I1 * d.pay, I2 = bitti ? okuma.I2 : k.I2 * d.pay;
  const goster = (v, o, b) => (basladi ? nicelikTR(v, b, o) : "—");
  const P1 = bitti ? nicelikTR(k.V1 * I1, "W", 2) : "—", P2 = bitti ? nicelikTR(V2 * I2, "W", 2) : "—";
  const faz = basladi ? Math.sin((2 * Math.PI * d.zaman) / PERIYOT) * Math.min(1, d.pay * 3) : 0.6;
  cizSahne(ctx, w, h, {
    N1: k.N1, N2: k.N2, V1: k.V1, dc: false, faz, b: basladi ? parlaklik(V2 * I2) : 0, vurgu: bitti,
    yazi: { v1: nicelikTR(k.V1, "V", 1), v2: goster(V2, 1, "V"), i1: goster(I1, 2, "A"), i2: goster(I2, 2, "A") },
    satirlar: satirlar(k.N1, k.N2, false, P1, P2),
    lab,
  });
}
