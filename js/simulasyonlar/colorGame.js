// "Renk ustası" oyunu, Işık ve cisim renkleri (12. sınıf Dalgalar, Maarif; web'e özel, 2026-12-25).
import { TC, kalem, ok, etiket, disk, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, say, nb, adimla, tutamak } from "./oyunCati.js";
import { g, kaydir } from "./_devreOyun.js";
import { secBolum } from "./_secimOyun.js";
import { kutucuk, dolu } from "../sahneler/_enerjiMavi.js";
import { YESIL, daire, PI2 } from "../sahneler/_gok.js";
import { KIR, TUR, SAR, YES, MAV, MRR, GOKK, kirp, yayC, aralikDalga, ikiKaynak, serit, cift } from "../sahneler/_isikDalga.js";
const M3 = [[240, 142], [196, 220], [284, 220]], AC = ["#FF3B30", "#30D158", "#2F6BFF"], AD = { 1: "kırmızı", 2: "yeşil", 3: "sarı", 4: "mavi", 5: "macenta", 6: "cam göbeği", 7: "beyaz" };
const YER = { 1: [240, 112], 2: [166, 240], 3: [204, 172], 4: [314, 240], 5: [276, 172], 6: [240, 246], 7: [240, 196] };
const enYakin = (px, py) => Object.entries(YER).map(([k, [x, y]]) => [Math.hypot(px - x, py - y), +k]).sort((a, b) => a[0] - b[0])[0][1];
const RGB = (n) => `#${n & 1 ? "FF" : "20"}${n & 2 ? "E6" : "30"}${n & 4 ? "FF" : "30"}`;
const NM = { kırmızı: [700, KIR], turuncu: [620, TUR], sarı: [580, SAR], yeşil: [530, YES], mavi: [470, MAV], mor: [410, MRR] };
const RN = (n) => (n > 640 ? KIR : n > 595 ? TUR : n > 560 ? SAR : n > 495 ? YES : n > 435 ? MAV : MRR);
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Renk ustası", formuller: ["kırmızı + yeşil + mavi = beyaz", "cisim, yansıttığı renkte görünür"],
  bolumler: [
    secBolum({ ad: "Ne renk görünür?", L: ["kırmızı", "mavi", "siyah", "beyaz"], gorev: "Doğru rengi seç.", basari: "Doğru!", yanlis: "Cisim hangi ışığı yansıtır?", sayilar: [{ r: "top", m: "Kırmızı top mavi ışıkta", d: 2, n: "Mavi ışığı soğurur" }, { r: "top", m: "Beyaz top mavi ışıkta", d: 1, n: "Beyaz bütün renkleri yansıtır" }, { r: "elma", m: "Kırmızı elma beyaz ışıkta", d: 0, n: "Beyaz ışıkta kırmızı da vardır" }, { r: "top", m: "Siyah top kırmızı ışıkta", d: 2, n: "Siyah bütün ışığı soğurur" }, { r: "ampul", m: "Kırmızı, yeşil ve mavi ışık birlikte", d: 3, n: "Üç ana ışık rengi" }] }),
    { ad: "Işığı karıştır", sayilar: [{ h: 3 }, { h: 6 }, { h: 5 }, { h: 7 }, { h: 2 }], gorev: (s) => `Işıklar üst üste biniyor. Noktayı ${AD[s.h]} görünen bölgeye taşı.`, dugme: "IŞIK AÇ", basari: "Tam istenen renk!", kart: [392, 56, 236], ipucu: () => ["kırmızı + yeşil = sarı", "kırmızı + mavi = macenta; yeşil + mavi = cam göbeği"], cozum: (s) => `${[1, 2, 4].filter((b) => s.h & b).map((b) => AD[b]).join(" + ")} = ${AD[s.h]}`.replace(/^(\S+) = \1$/, "yalnızca $1 ışık"),
      ilk: (s) => (s.h === 1 ? 4 : 1), surukle: (y, px, py) => enYakin(px, py), sure: () => 1.4, iyi: (y) => y.q === y.s.h, fark: (y) => `Orası ${AD[y.q]} göründü`,
      sahne(ctx, w, y, u, o) { const z = g(u, o, 1.4); if (z > 0) { ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = z; M3.forEach(([x, yy], i) => { ctx.beginPath(); ctx.arc(x, yy, 70, 0, 7); ctx.fillStyle = AC[i]; ctx.fill(); }); ctx.restore(); } M3.forEach(([x, yy], i) => daire(ctx, x, yy, 70, [KIR, YES, MAV][i], 3)); etiket(ctx, "kırmızı", 240, 60, KIR); etiket(ctx, "yeşil", 96, 262, YES); etiket(ctx, "mavi", 382, 262, MAV); const P = YER[y.q]; disk(ctx, ...P, 9, "#0B2347"); daire(ctx, ...P, 9, TC.cizgi, 3); if (o.hazir) tutamak(ctx, ...P, o.nefes, TC.cizgi); kutucuk(ctx, 450, 236, 110, 60, z > 0 ? RGB(y.q) : TC.soluk, z > 0 ? 0.9 : 0.15, 2.8); etiket(ctx, "noktanın rengi", 505, 318, TC.cizgi); return P; },
      okuma: (y, b) => [{ ad: "İstenen", deger: AD[y.s.h], birim: "" }, { ad: "Görünen", deger: b ? AD[y.q] : "?", birim: "" }] },
    { ad: "Tayfta yerini bul", sayilar: Object.keys(NM).filter((k) => k !== "turuncu").map((k) => ({ k })), gorev: (s) => `Prizmadan çıkan ${s.k} ışığın dalga boyunu tayfta işaretle.`, dugme: "DENE", basari: "Doğru renk!", kart: [392, 56, 236], ipucu: () => ["Kırmızı en uzun: 700 nm", "Mor en kısa: 400 nm"], cozum: (s) => `${s.k}: yaklaşık ${nb(NM[s.k][0], "nm")}`,
      ilk: (s) => (NM[s.k][0] > 540 ? 430 : 660), surukle: (y, px) => adimla(700 - (px - 80) * 0.625, 10, 400, 700), sure: () => 1.4, iyi: (y) => RN(y.q) === NM[y.s.k][1], fark: (y) => (y.q < NM[y.s.k][0] ? "Dalga boyu daha uzun olmalı" : "Dalga boyu daha kısa olmalı"),
      sahne(ctx, w, y, u, o) { const z = g(u, o, 1.4), X = 80 + (700 - y.q) * 1.6, T = [[320, 74], [372, 162], [268, 162]]; dolu(ctx, T, TC.hiz, 0.16); kalem(ctx, [...T, T[0]], TC.cizgi, 2.8); kalem(ctx, [[120, 150], [296, 116]], TC.cizgi, 4); if (z > 0) kalem(ctx, [[344, 116], [X, 236]], RN(y.q), 5, { oran: z }); serit(ctx, 80, 240, 480, 44, () => 1, (q) => alfaRenk(z >= 1 ? RN(700 - (q + 240) * 0.625) : TC.soluk, z >= 1 ? 0.85 : 0.18)); etiket(ctx, "700 nm", 80, 226, TC.soluk, "leading"); etiket(ctx, "400 nm", 530, 226, TC.soluk); kaydir(ctx, 344, o, X, 480, `*λ* = ${nb(y.q, "nm")}`, TC.konum); return [X, 344]; },
      okuma: (y, b) => [{ ad: "Aranan", deger: y.s.k, birim: "" }, { ad: "Dalga boyu", deger: `${y.q}`, birim: "nm" }] },
  ],
});
