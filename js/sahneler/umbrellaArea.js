// `umbrellaArea` sahnesi (11. sınıf, Limit Hız; web'e özel, 2026-12-23): ağırlık aynı (8 N), yüzey alanı farklı: açık (1 m²) ve kapalı (0,04 m²) şemsiye. Limit hız 4 ve 20 m/s.
import { TC } from "../anim/teknikCizim.js";
import { sahne } from "./_semsiye.js";
export { fazlar } from "./_semsiye.js";
export const ciz = sahne({
  baslik: { tanit: "Aynı şemsiye: açık ve kapalı", dusus: "Aynı anda bırakılıyor", denge: "Limit hızda", grafik: "Hız–zaman grafiği" }, PX: 7.2, YM: 35, CET: 5, VM: 24, OK: 3.4,
  cisimler: [{ ad: "açık", P: 8, A: 1, acik: true }, { ad: "kapalı", P: 8, A: 0.04, acik: false }],
  tanit: [["Ağırlıklar eşit: 8 N", TC.kuvvet], ["Yüzey alanları farklı:"], ["açık: 1 m²", TC.konum], ["kapalı: 0,04 m²", TC.ivme]],
  denge: [["Direnç = ağırlık", TC.surtunme], ["İkisinde de 8 N!", TC.surtunme], ["açık: 4 m/s", TC.konum], ["kapalı: 20 m/s", TC.ivme], ["Alan 25'te bir,"], ["limit hız 5 kat."]],
  grafik: ["Alan büyükse limit", "hız küçüktür."],
});
