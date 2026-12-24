// "Kayıp tekneyi bul" oyunu, 9. sınıf Skaler ve Vektörel Nicelikler (web'e özel, 2026-12-24).
import { TC, kalem, ok, etiket, disk, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, say, nb, adimla, tutamak } from "./oyunCati.js";
import { g, kaydir } from "./_devreOyun.js";
import { secBolum } from "./_secimOyun.js";
import { kutucuk, dolu, cember, insan } from "../sahneler/_enerjiMavi.js";
import { araba, bayrak } from "../sahneler/_yol.js";
import { kafes, vek, P } from "../sahneler/_vektor.js";
const K = { x: 320, y: 228, b: 30 }, AD = (a, c) => [a && `${Math.abs(a)} ${a > 0 ? "sağa" : "sola"}`, c && `${Math.abs(c)} ${c > 0 ? "yukarı" : "aşağı"}`].filter(Boolean).join(", ") || "sıfır";
const tut = (y, px, py) => [adimla((px - K.x) / K.b, 1, -8, 8), adimla((K.y - py) / K.b, 1, -4, 4)], es = (a, c) => a[0] === c[0] && a[1] === c[1], izgara = (ctx) => kafes(ctx, K, -8, 8, -4, 4);
const YON = { doğuya: [1, 0], batıya: [-1, 0], kuzeye: [0, 1], güneye: [0, -1] }, OK = (s) => YON[s.y].map((c) => (c * s.F) / s.k);
const TEK = (s) => [s.a && `${Math.abs(s.a)} km ${s.a > 0 ? "doğusunda" : "batısında"}`, `${Math.abs(s.b)} km ${s.b > 0 ? "kuzeyinde" : "güneyinde"}`].filter(Boolean).join(", ");
const TOP = (s) => `${say(s.a)} + ${s.b < 0 ? `(${say(s.b)})` : s.b}`;
const pusula = (ctx) => { for (const [t, x, y] of [["K", 320, 92], ["G", 320, 364], ["D", 582, 229], ["B", 60, 229]]) etiket(ctx, t, x, y, TC.soluk); };
const tekne = (ctx, [x, y], r) => { dolu(ctx, [[x - 20, y + 2], [x + 20, y + 2], [x + 12, y + 13], [x - 12, y + 13]], r, 0.95); kalem(ctx, [[x, y + 2], [x, y - 22], [x + 14, y - 4], [x, y - 4]], r, 2.6); };
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Kayıp tekneyi bul", formuller: ["Skaler: büyüklük ve birim", "Vektörel: büyüklük, birim ve yön"],
  bolumler: [
    secBolum({ ad: "Yön gerekir mi?", gorev: (s) => `Hangisi ${s.d1}?`, basari: "Doğru ayırdın!", yanlis: "Bu o gruptan değil", sayilar: [{ r: "otomobil", m: "Vektörel nicelik", d1: "vektörel nicelik", L: ["kütle", "zaman", "hız", "sıcaklık"], d: 2, n: "Yön söylemeden eksik kalır" }, { r: "saat", m: "Skaler nicelik", d1: "skaler nicelik", L: ["kuvvet", "enerji", "ağırlık", "yer değiştirme"], d: 1, n: "Yönü yoktur" }, { r: "terazi", m: "Vektörel nicelik", d1: "vektörel nicelik", L: ["ağırlık", "kütle", "hacim", "özkütle"], d: 0, n: "Hep aşağı doğrudur" }, { r: "kup", m: "Skaler nicelik", d1: "skaler nicelik", L: ["hız", "kuvvet", "ivme", "alınan yol"], d: 3, n: "Yalnız uzunluğu önemlidir" }, { r: "roket", m: "Vektörel nicelik", d1: "vektörel nicelik", L: ["sürat", "kuvvet", "zaman", "enerji"], d: 1, n: "Hangi yöne ittiğin önemlidir" }] }),
    { ad: "Tekneyi bul", sayilar: [{ a: 4, b: 2 }, { a: -5, b: 3 }, { a: 6, b: -2 }, { a: -3, b: -4 }, { a: 0, b: -3 }], gorev: (s) => `Tekne limanın ${TEK(s)}.`, dugme: "ARA", basari: "Tekne kurtarıldı!", kart: [392, 52, 236], ipucu: () => ["1 kare = 1 km", "Kuzey yukarı, doğu sağ"], cozum: (s) => `Limanın ${TEK(s)}`,
      ilk: () => [2, 1], surukle: tut, sure: () => 1.4, iyi: (y) => es(y.q, [y.s.a, y.s.b]), fark: () => "Tekne burada değil",
      sahne(ctx, w, y, u, o) { const k = g(u, o, 1.4), H = P(K, [y.s.a, y.s.b]), B = P(K, y.q); izgara(ctx); pusula(ctx); disk(ctx, K.x, K.y, 8, TC.konum); etiket(ctx, "liman", K.x, K.y + 22, TC.konum); vek(ctx, K, [0, 0], y.q, alfaRenk(TC.konum, 0.7)); if (o.hazir) tutamak(ctx, ...B, o.nefes, TC.hiz); else cember(ctx, ...B, 8 + 26 * k, TC.hiz, 3); if (o.bitti && o.iyi) tekne(ctx, H, TC.kuvvet); return H; },
      okuma: (y) => [{ ad: "Doğu–batı", deger: say(y.q[0]), birim: "km" }, { ad: "Kuzey–güney", deger: say(y.q[1]), birim: "km" }] },
    { ad: "Dron nerede?", sayilar: [{ a: 3, b: -5 }, { a: 6, b: -2 }, { a: -4, b: 7 }, { a: -5, b: -2 }, { a: 7, b: -7 }], gorev: (s) => `Dron ${Math.abs(s.a)} m ${s.a > 0 ? "doğuya" : "batıya"}, sonra ${Math.abs(s.b)} m ${s.b > 0 ? "doğuya" : "batıya"} uçtu. Nerede?`, dugme: "UÇUR", basari: "Dronu buldun!", kart: [392, 56, 236], ipucu: (s) => ["Doğu +, batı −", `${TOP(s)}`], cozum: (s) => `${TOP(s)} = ${nb(s.a + s.b, "m")}; yol ${nb(Math.abs(s.a) + Math.abs(s.b), "m")}`,
      ilk: () => 1, surukle: (y, px) => adimla((px - 320) / 32, 1, -8, 8), sure: () => 2.2, iyi: (y) => y.q === y.s.a + y.s.b, fark: () => "Dron başka yere indi",
      sahne(ctx, w, y, u, o) { const s = y.s, k = g(u, o, 2.2), X = (a) => 320 + 32 * a, Y = 270; kalem(ctx, [[50, Y], [590, Y]], TC.cizgi, 3); for (let i = -8; i <= 8; i++) { kalem(ctx, [[X(i), Y - 5], [X(i), Y + 5]], TC.soluk, 1.8); if (i % 2 === 0) etiket(ctx, say(i), X(i), Y + 24, TC.soluk); } etiket(ctx, "batı", 70, 210, TC.soluk); etiket(ctx, "doğu", 572, 210, TC.soluk); const q = k < 0.5 ? s.a * 2 * k : s.a + s.b * (2 * k - 1), z = 170 + 8 * Math.sin(20 * k); if (k) { ok(ctx, X(0), 130, X(k < 0.5 ? q : s.a), 130, TC.ivme, 4); if (k > 0.5) ok(ctx, X(s.a), 146, X(q), 146, TC.kuvvet, 4); } const D = k ? X(q) : X(0); kutucuk(ctx, D - 12, z - 6, 24, 12, TC.konum, 0.8); for (const c of [-1, 1]) { kalem(ctx, [[D, z], [D + 26 * c, z - 10]], TC.konum, 2.6); kalem(ctx, [[D + 14 * c, z - 12], [D + 38 * c, z - 12]], TC.cizgi, 3); } bayrak(ctx, X(y.q), Y, TC.hiz, 60); if (o.hazir) tutamak(ctx, X(y.q), Y - 60, o.nefes, TC.hiz); return [X(s.a + s.b), Y - 30]; },
      okuma: (y, b) => [{ ad: "Tahminin", deger: say(y.q), birim: "m" }, { ad: "Yer değiştirme", deger: b ? say(y.s.a + y.s.b) : "?", birim: "m" }, { ad: "Alınan yol", deger: b ? `${Math.abs(y.s.a) + Math.abs(y.s.b)}` : "?", birim: "m" }] },
    { ad: "Oku çiz", sayilar: [{ F: 20, k: 5, y: "batıya" }, { F: 30, k: 10, y: "kuzeye" }, { F: 12, k: 2, y: "doğuya" }, { F: 40, k: 10, y: "güneye" }, { F: 35, k: 5, y: "doğuya" }], gorev: (s) => `1 kare ${nb(s.k, "N")}. Kuvveti çiz: ${nb(s.F, "N")}, ${s.y}.`, dugme: "KONTROL", basari: "Ok doğru!", kart: [392, 52, 236], ipucu: (s) => ["Ok kaç kare olmalı?", `${s.F} / ${s.k} = ${s.F / s.k} kare`], cozum: (s) => `${s.F} / ${s.k} = ${s.F / s.k} kare, ${s.y}`,
      ilk: () => [2, 2], surukle: tut, sure: () => 1, iyi: (y) => es(y.q, OK(y.s)), fark: (y) => (Math.hypot(...y.q) === y.s.F / y.s.k ? "Boyu doğru, yönü yanlış" : "Okun boyu tutmadı"),
      sahne(ctx, w, y, u, o) { izgara(ctx); pusula(ctx); disk(ctx, K.x, K.y, 7, TC.cizgi); vek(ctx, K, [0, 0], y.q, TC.kuvvet, "F", { kal: 6 }); if (o.hazir) tutamak(ctx, ...P(K, y.q), o.nefes, TC.kuvvet); return P(K, OK(y.s)); },
      okuma: (y) => [{ ad: "1 kare", deger: `${y.s.k}`, birim: "N" }, { ad: "Okun boyu", deger: say(Math.hypot(...y.q)), birim: "kare" }] },
  ],
});
