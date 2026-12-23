// `umbrellaWeight` sahnesi (11. sınıf, Limit Hız; web'e özel, 2026-12-23): yüzey alanı aynı (1 m²), ağırlık farklı (8 N ve 32 N). Limit hız 4 ve 8 m/s.
import { TC } from "../anim/teknikCizim.js";
import { sahne } from "./_semsiye.js";
export { fazlar } from "./_semsiye.js";
export const ciz = sahne({
  baslik: { tanit: "Aynı şemsiye, farklı ağırlık", dusus: "Aynı anda bırakılıyor", denge: "Limit hızda", grafik: "Hız–zaman grafiği" }, PX: 12, YM: 20, CET: 5, VM: 10, OK: 6, agirlik: true,
  cisimler: [{ ad: "yüksüz", P: 8, A: 1, acik: true }, { ad: "yüklü", P: 32, A: 1, acik: true, yuk: true }],
  tanit: [["Alanlar eşit: 1 m²", TC.hiz], ["Ağırlıklar farklı:"], ["yüksüz: 8 N", TC.konum], ["yüklü: 32 N", TC.ivme]],
  denge: [["Direnç = ağırlık", TC.surtunme], ["yüksüz: 4 m/s", TC.konum], ["yüklü: 8 m/s", TC.ivme], ["Ağırlık 4 kat,"], ["limit hız 2 kat."]],
  grafik: ["Ağırlık büyükse limit", "hız büyüktür."],
});
