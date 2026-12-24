// "Rotayı çiz" oyunu, 9. sınıf Vektörler (web'e özel, 2026-12-24).
import { TC, kalem, ok, etiket, disk, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, say, nb, adimla, tutamak } from "./oyunCati.js";
import { g, kaydir } from "./_devreOyun.js";
import { secBolum } from "./_secimOyun.js";
import { kutucuk, dolu, cember, insan } from "../sahneler/_enerjiMavi.js";
import { araba, bayrak } from "../sahneler/_yol.js";
import { kafes, vek, P } from "../sahneler/_vektor.js";
const K = { x: 320, y: 228, b: 30 }, AD = (a, c) => [a && `${Math.abs(a)} ${a > 0 ? "sağa" : "sola"}`, c && `${Math.abs(c)} ${c > 0 ? "yukarı" : "aşağı"}`].filter(Boolean).join(", ") || "sıfır";
const tut = (y, px, py) => [adimla((px - K.x) / K.b, 1, -8, 8), adimla((K.y - py) / K.b, 1, -4, 4)], es = (a, c) => a[0] === c[0] && a[1] === c[1], izgara = (ctx) => kafes(ctx, K, -8, 8, -4, 4);
const T = (a, c) => [a[0] + c[0], a[1] + c[1]], F = (a, c) => [a[0] - c[0], a[1] - c[1]], KAT = (s) => s.A.map((c) => c * s.k), KY = (k) => ({ "0.5": "½", "-1": "−" })[k] ?? say(k), EK = (a) => (a < 0 ? `(${say(a)})` : `${a}`);
const kont = (ctx, y, o, renk, ad) => { vek(ctx, K, [0, 0], y.q, renk, ad, { kal: 6, yan: -1 }); if (o.hazir) tutamak(ctx, ...P(K, y.q), o.nefes, renk); };
const oku = () => (y) => [{ ad: "Yatay", deger: say(y.q[0]), birim: "kare" }, { ad: "Düşey", deger: say(y.q[1]), birim: "kare" }];
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Rotayı çiz", formuller: ["Uç uca ekle: ilk başlangıçtan son uca", "Yatay ve düşey bileşenler ayrı toplanır"],
  bolumler: [
    { ad: "Kaç katı?", sayilar: [{ A: [2, 1], k: 2 }, { A: [2, 0], k: -3 }, { A: [-1, 2], k: -2 }, { A: [4, -2], k: 0.5 }, { A: [1, 1], k: 3 }], gorev: (s) => `Sarı oku ${KY(s.k)}A olacak biçimde çiz.`, dugme: "KONTROL", basari: "Tam kat!", kart: [392, 52, 236], ipucu: (s) => [s.k < 0 ? "Eksi: yön ters döner" : "Artı: yön aynı kalır", `Boyu ${say(Math.abs(s.k))} katı olur`], cozum: (s) => `${KY(s.k)}A: ${AD(...KAT(s))}`,
      ilk: () => [0, 2], surukle: tut, sure: () => 1.2, iyi: (y) => es(y.q, KAT(y.s)), fark: () => "Bu kat değil",
      sahne(ctx, w, y, u, o) { const s = y.s, k = g(u, o, 1.2); izgara(ctx); vek(ctx, K, [0, 0], s.A, TC.hiz, "A", { yan: 1 }); kont(ctx, y, o, TC.konum, ""); if (k && !o.iyi) vek(ctx, K, [0, 0], KAT(s), alfaRenk(TC.cizgi, 0.6), "", { q: k }); return P(K, KAT(s)); }, okuma: oku() },
    { ad: "Uç uca ekle", sayilar: [{ K: [5, 1], L: [-1, 2] }, { K: [3, -2], L: [2, 4] }, { K: [-4, 1], L: [1, 3] }, { K: [4, 3], L: [2, -4] }, { K: [-3, -1], L: [-2, 3] }], gorev: "K + L bileşkesinin ucunu yerine sürükle.", dugme: "TOPLA", basari: "Bileşkeyi buldun!", kart: [392, 52, 236], ipucu: (s) => ["L'yi K'nın ucuna taşı", `Yatay: ${EK(s.K[0])} + ${EK(s.L[0])}`], cozum: (s) => `R: ${AD(...T(s.K, s.L))}`,
      ilk: () => [0, -3], surukle: tut, sure: () => 1.8, iyi: (y) => es(y.q, T(y.s.K, y.s.L)), fark: () => "Uçlar buluşmadı",
      sahne(ctx, w, y, u, o) { const s = y.s, k = g(u, o, 1.8); izgara(ctx); vek(ctx, K, [0, 0], s.K, TC.hiz, "K"); vek(ctx, K, [s.K[0] * k, s.K[1] * k], s.L, TC.ivme, "L"); kont(ctx, y, o, TC.konum, "R"); return P(K, T(s.K, s.L)); }, okuma: oku() },
    { ad: "Gemiyi yönlendir", sayilar: [{ R: [6, 0], K: [3, 2] }, { R: [0, 4], K: [-3, 1] }, { R: [5, 1], K: [2, 3] }, { R: [-4, 2], K: [-1, 3] }, { R: [6, -2], K: [4, 1] }], gorev: "Gemi bayrağa gitsin: ikinci römorkörün L okunu ayarla.", dugme: "ÇEK", basari: "Gemi limanda!", kart: [16, 56, 236], ipucu: (s) => ["K + L = bayrağa giden ok", `Yatay: ${EK(s.R[0])} − ${EK(s.K[0])}`], cozum: (s) => `L: ${AD(...F(s.R, s.K))}`,
      ilk: () => [1, -3], surukle: tut, sure: () => 2, iyi: (y) => es(T(y.q, y.s.K), y.s.R), fark: () => "Gemi rotadan çıktı",
      sahne(ctx, w, y, u, o) { const s = y.s, k = g(u, o, 2), R1 = T(y.q, s.K), c = Math.min(1, 4.6 / Math.max(Math.abs(R1[1]), 0.1), 9 / Math.max(Math.abs(R1[0]), 0.1)), G = P(K, [R1[0] * k * c, R1[1] * k * c]), H = P(K, s.R); izgara(ctx); bayrak(ctx, ...H, TC.konum, 40); vek(ctx, K, [0, 0], s.K, TC.hiz, "K"); vek(ctx, K, [0, 0], y.q, TC.ivme, "L", { yan: -1, kal: 5 }); if (k) kalem(ctx, [[K.x, K.y], G], TC.konum, 2.4, { kesik: [7, 6] }); disk(ctx, ...G, 13, TC.soluk); cember(ctx, ...G, 13, TC.cizgi, 3); if (o.hazir) tutamak(ctx, ...P(K, y.q), o.nefes, TC.ivme); return H; }, okuma: oku() },
    { ad: "Halkayı dengele", sayilar: [{ K: [4, 1], L: [-1, 3] }, { K: [-5, 2], L: [2, 1] }, { K: [3, -3], L: [2, 1] }, { K: [-2, -3], L: [-3, 1] }, { K: [6, 2], L: [-2, -4] }], gorev: "Ek bilgi: halka oynamasın. M okunu ayarla.", dugme: "BIRAK", basari: "Halka dengede!", kart: [16, 56, 236], ipucu: (s) => ["Üçünün toplamı sıfır olmalı", `K + L: ${AD(...T(s.K, s.L))}`], cozum: (s) => `M: ${AD(...F([0, 0], T(s.K, s.L)))}`,
      ilk: () => [1, -2], surukle: tut, sure: () => 1.6, iyi: (y) => es(T(T(y.s.K, y.s.L), y.q), [0, 0]), fark: () => "Halka kaydı",
      sahne(ctx, w, y, u, o) { const s = y.s, k = g(u, o, 1.6), n = T(T(s.K, s.L), y.q), c = Math.min(0.5, 1.5 / Math.max(Math.hypot(...n), 0.1)), d = [n[0] * c * k * k, n[1] * c * k * k]; izgara(ctx); vek(ctx, K, d, s.K, TC.hiz, "K"); vek(ctx, K, d, s.L, TC.ivme, "L"); vek(ctx, K, d, y.q, TC.kuvvet, "M", { kal: 5 }); cember(ctx, ...P(K, d), 13, TC.konum, 5); if (o.hazir) tutamak(ctx, ...P(K, y.q), o.nefes, TC.kuvvet); return [K.x, K.y]; }, okuma: oku() },
  ],
});
