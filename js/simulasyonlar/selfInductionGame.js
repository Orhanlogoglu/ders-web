// "Akım değişirken" oyunu (11. sınıf, karşılıklı ve öz indüksiyon, ek bilgi; web'e özel, 2026-12-23): komşu makarada akım yönü, öz indüksiyon emk'sı için gereken süre.
// Lenz: birinci makarada akım artarken ikincide zıt yönlü, azalırken aynı yönlü akım. Öz indüksiyon: |ε| = L·|ΔI|/Δt.
import { TC, kalem, ok, etiket, alfaRenk, kutu } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, otur, galvanometre, eksenler } from "./manyetikOrtak.js";

// ---------- Fizik ----------
/** Öndeki sarımlarda 2. makaranın akımı (birincininki hep yukarı, +1): artarken −1, azalırken +1. */
export const ikinciYon = (s) => -s.d || 0;
export const sure = (s) => s.L * Math.abs(s.i2 - s.i1) / s.e;

const YON = { 1: "yukarı", "-1": "aşağı", 0: "yok" }, CY = 214;
function makara(ctx, x0, n, renk) { kutu(ctx, x0 - 8, CY - 44, n * 24 + 16, 88, { renk: alfaRenk(TC.cizgi, 0.5), dolgu: alfaRenk(TC.cizgi, 0.07), kal: 1.4 }); for (let i = 0; i < n; i++) { const x = x0 + 12 + 24 * i; kalem(ctx, Array.from({ length: 17 }, (_, k) => { const t = -Math.PI / 2 + Math.PI * k / 16; return [x + 7 * Math.cos(t), CY + 50 * Math.sin(t)]; }), renk, 3.2); } }

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Akım değişirken", formuller: ["*ε*₂ = −*N*₂·Δ*Φ* / Δ*t*", "Öz indüksiyon: *ε* = −*L*·Δ*I* / Δ*t*"],
  bolumler: [
    { ad: "Komşu makara", sayilar: [{ d: 1, ad: "anahtar kapanıyor" }, { d: -1, ad: "anahtar açılıyor" }, { d: 0, ad: "akım sabit" }, { d: 1, ad: "reostanın direnci azalıyor" }, { d: -1, ad: "reostanın direnci artıyor" }],
      gorev: "2. makarada akım nereye? Oku çek; yoksa ortada bırak.", dugme: "BAŞLAT", basari: "Lenz yasasına uygun!", kart: [356, 292, 270],
      ipucu: (s) => [s.d ? `1. akım ${s.d > 0 ? "artıyor" : "azalıyor"}` : "1. akım değişmiyor", s.d ? `2. makarada akı ${s.d > 0 ? "artıyor" : "azalıyor"}` : "2. makarada akı sabit", s.d ? `Akım 1. akımla ${s.d > 0 ? "zıt" : "aynı"} yönlü` : "Akım oluşmaz"],
      cozum: (s) => (s.d ? `1. akım ${s.d > 0 ? "artıyor: 2. akım zıt yönlü, aşağı" : "azalıyor: 2. akım aynı yönlü, yukarı"}` : "Akım sabit: akı değişmez, ikinci makarada akım oluşmaz"),
      ilk: (s) => (s.d === 0 ? 1 : 0), surukle: (y, px, py) => adimla((CY - py) / 46, 1, -1, 1), sure: () => 2.6, iyi: (y) => y.q === ikinciYon(y.s), fark: (y) => (y.s.d ? `İkinci akım ${YON[ikinciYon(y.s)]} doğru` : "İkinci makarada akım yok"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, k = o.hazir ? 0 : Math.min(u / 2.4, 1), I = s.d > 0 ? 0.25 + 0.75 * k : s.d < 0 ? 1 - 0.75 * k : 0.7, g = ikinciYon(s), t = o.hazir || o.bitti ? 0 : Math.sin(Math.PI * k), X = 474;
        makara(ctx, 90, 5, AKIM); makara(ctx, 402, 6, TC.cizgi); for (const q of [-26, 0, 26]) ok(ctx, 560, CY + q, 66, CY + q, alfaRenk(ALAN, 0.25 + 0.6 * I), 1.4 + 1.6 * I);
        ok(ctx, 150, CY + 46 * I + 6, 150, CY - 46 * I - 6, AKIM, 5); etiket(ctx, "*I*₁", 170, CY - 66, AKIM, "leading"); if (s.d) ok(ctx, 214, CY + 26 * s.d + 60, 214, CY - 26 * s.d + 60, AKIM, 2.6); etiket(ctx, s.d ? (s.d > 0 ? "artıyor" : "azalıyor") : "sabit", 150, CY + 76, AKIM);
        etiket(ctx, `birinci makara: ${s.ad}`, 24, 78, TC.cizgi, "leading"); etiket(ctx, "*B*", 314, CY - 48, ALAN); etiket(ctx, "ikinci makara: pil yok", 474, 128, TC.cizgi);
        if (o.hazir) { if (y.q) ok(ctx, X, CY + 10 * y.q, X, CY - 46 * y.q, AKIM, 5); tutamak(ctx, X, CY - 46 * y.q, 2 + o.nefes, AKIM); etiket(ctx, y.q ? `akım ${YON[y.q]}` : "akım yok", X + 26, CY - 46 * y.q, AKIM, "leading"); }
        else if (g && (t > 0.1 || o.bitti)) ok(ctx, X, CY + 46 * g, X, CY - 46 * g, AKIM, 5.5);
        kalem(ctx, [[402, CY + 44], [402, 352], [264, 352]], alfaRenk(TC.cizgi, 0.7), 2); kalem(ctx, [[546, CY + 44], [546, 372], [210, 372], [210, 356]], alfaRenk(TC.cizgi, 0.7), 2); galvanometre(ctx, 236, 360, 42, g * t);
        return [X, CY];
      },
      okuma: (y, b) => [{ ad: "Birinci akım", deger: y.s.d > 0 ? "artıyor" : y.s.d < 0 ? "azalıyor" : "sabit", birim: "" }, { ad: "İkincide akı", deger: b ? (y.s.d > 0 ? "artıyor" : y.s.d < 0 ? "azalıyor" : "değişmiyor") : "?", birim: "" }, { ad: "İkinci akım", deger: b ? YON[ikinciYon(y.s)] : "?", birim: "" }] },
    { ad: "Öz indüksiyon", sayilar: [{ L: 0.5, i1: 0, i2: 4, e: 10 }, { L: 0.2, i1: 5, i2: 0, e: 20 }, { L: 0.4, i1: 1, i2: 4, e: 6 }, { L: 0.5, i1: 4, i2: 0, e: 20 }, { L: 0.3, i1: 0, i2: 5, e: 5 }],
      gorev: (s) => `Öz indüksiyon emk'sı ${nb(s.e, "V")} olsun: grafiğin ucunu çek.`, dugme: "BAŞLAT", basari: "Tam istenen emk!", kart: [410, 66, 216],
      ipucu: (s) => ["Δ*t* = *L*·Δ*I* / *ε*", `Δ*I* = ${nb(Math.abs(s.i2 - s.i1), "A")}`, `Δ*t* = ${say(s.L)}·${Math.abs(s.i2 - s.i1)} / ${s.e}`], cozum: (s) => `Δ*t* = ${say(s.L)}·${Math.abs(s.i2 - s.i1)} / ${s.e} = ${nb(sure(s), "s")}`,
      ilk: () => 0.38, surukle: (y, px) => adimla((px - 90) / 750, 0.01, 0.02, 0.4), sure: (y) => otur(y, sure(y.s), 2, 0.011), iyi: (y) => Math.abs(y.q - sure(y.s)) <= 0.011, fark: (y) => `${nb(y.s.L * Math.abs(y.s.i2 - y.s.i1) / y.q, "V", 1)} oluştu: ${y.q > sure(y.s) ? "yavaş" : "hızlı"} değişti`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, e = eksenler(ctx, { x0: 90, x1: 390, y0: 344, y1: 116, tm: 0.4, vm: 6, tad: "*t* (s)", vad: "*I* (A)", renk: AKIM }), k = o.hazir ? 0 : Math.min(u / 1.8, 1), V = s.L * Math.abs(s.i2 - s.i1) / y.q, art = s.i2 > s.i1;
        for (const v of [1, 2, 3, 4, 5]) { kalem(ctx, [[90, e.py(v)], [390, e.py(v)]], alfaRenk(TC.cizgi, 0.18), 1); etiket(ctx, String(v), 80, e.py(v), TC.cizgi, "trailing"); } for (const t of [0.1, 0.2, 0.3, 0.4]) etiket(ctx, say(t), e.px(t), 364, TC.cizgi);
        kalem(ctx, [[e.px(0), e.py(s.i1)], [e.px(y.q), e.py(s.i2)]], AKIM, o.hazir ? 3 : 1.6, o.hazir ? {} : { kesik: [6, 6] }); if (k > 0) kalem(ctx, [[e.px(0), e.py(s.i1)], [e.px(y.q * k), e.py(s.i1 + (s.i2 - s.i1) * k)]], AKIM, 4.5); if (o.hazir) tutamak(ctx, e.px(y.q), e.py(s.i2), o.nefes, AKIM); etiket(ctx, `Δ*t* = ${nb(y.q, "s")}`, e.px(y.q) + (art && y.q > 0.22 ? -18 : 18), e.py(s.i2) - 24, AKIM, art && y.q > 0.22 ? "trailing" : "leading");
        // bobin ve emk: akım sağa; artarken emk sola (akıma zıt), azalırken sağa
        for (let i = 0; i < 5; i++) kalem(ctx, Array.from({ length: 13 }, (_, q) => [466 + 26 * i - 13 * Math.cos(Math.PI * q / 12), 262 - 16 * Math.sin(Math.PI * q / 12)]), TC.cisim, 3.4); kalem(ctx, [[426, 262], [453, 262]], TC.cisim, 3); kalem(ctx, [[583, 262], [610, 262]], TC.cisim, 3);
        ok(ctx, 488, 292, 548, 292, AKIM, 3.6); etiket(ctx, "*I*", 474, 292, AKIM, "trailing"); if (k > 0) { ok(ctx, art ? 552 : 484, 226, art ? 484 : 552, 226, TC.kuvvet, 4); etiket(ctx, `*ε* = ${nb(V, "V", 1)}`, 518, 200, TC.kuvvet); etiket(ctx, art ? "akıma zıt" : "akımla aynı yönde", 518, 168, TC.kuvvet); } else etiket(ctx, `istenen ${nb(s.e, "V")}`, 518, 200, TC.kuvvet); etiket(ctx, `*L* = ${nb(s.L, "H")}`, 518, 320, TC.cizgi);
        return [518, 250];
      },
      okuma: (y, b) => [{ ad: "Akım değişimi Δ*I*", deger: say(Math.abs(y.s.i2 - y.s.i1)), birim: "A" }, { ad: "Süre Δ*t*", deger: say(y.q), birim: "s" }, { ad: "Emk *ε*", deger: b ? say(y.s.L * Math.abs(y.s.i2 - y.s.i1) / y.q, 1) : "?", birim: "V" }] },
  ],
});
