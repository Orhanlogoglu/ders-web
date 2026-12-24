// "Mercekle görüntü" oyunu (11. sınıf Optik; web'e özel, 2026-12-24).
import { TC, etiket, olcuYatay } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { perde, yerlestir } from "./_goruntuOyunu.js";
import { eleman } from "../sahneler/_goruntu.js";
import { isin } from "../sahneler/_optik.js";
const Y = 215, X1 = 130, S6 = 8;
/** İki merceğin ardından eksenle eğim (px/px): giriş yüksekliği v, ara L (cm). */
export const cikisEgimi = (v, f1, f2, L) => { const y2 = v - v * L / f1; return { y2, k: -v / (f1 * S6) - y2 / (f2 * S6) }; };
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Mercekle görüntü", formuller: ["1/*f* = 1/*d*ₒ + 1/*d*ᵢ", "*h*ᵢ / *h*ₒ = *d*ᵢ / *d*ₒ"],
  bolumler: [
    perde("mercek", { x: 300, s: 6.5, h: 30 }, [{ f: 12, d: 20 }, { f: 10, d: 30 }, { f: 10, d: 15 }, { f: 15, d: 30 }, { f: 8, d: 12 }]),
    yerlestir("mercek", "gercek", { x: 300, s: 6.5, h: 30, ad: "Projeksiyon", gorev: (k) => `Ters görüntü cismin ${k} katı boyda olsun: cismi taşı.`, kart: [350, 62, 276] }, [{ f: 10, k: 2 }, { f: 12, k: 3 }, { f: 12, k: 0.5 }, { f: 15, k: 2 }, { f: 15, k: 1 }]),
    yerlestir("mercek", "sanal", { x: 400, s: 6.5, h: 30, ad: "Büyüteç", gorev: (k) => `Düz görüntü ${k} kat büyük olsun: cismi yaklaştır.` }, [{ f: 20, k: 2 }, { f: 24, k: 3 }, { f: 12, k: 2 }, { f: 16, k: 4 }, { f: 30, k: 2 }]),
    yerlestir("mercek", "kucuk", { x: 400, s: 7.8, h: 60, ad: "Iraksak", gorev: (k) => `Görüntü cismin ${k} boyunda olsun: cismi yerleştir.` }, [{ f: 10, k: 3 }, { f: 15, k: 2 }, { f: 10, k: 4 }, { f: 20, k: 3 }, { f: 12, k: 2 }]),
    { ad: "İki mercek", sayilar: [{ a: 10, b: 30 }, { a: 8, b: 16 }, { a: 12, b: 36 }, { a: 20, b: 20 }, { a: 10, b: 20 }], gorev: "Işınlar yine paralel çıksın: ikinci merceği yerleştir.", dugme: "IŞIĞI AÇ", basari: "Işınlar paralel çıktı!", kart: [350, 62, 276], ipucu: (s) => ["F noktaları çakışsın", `*L* = *f*₁ + *f*₂ = ${s.a} + ${s.b}`], cozum: (s) => `*L* = *f*₁ + *f*₂ = ${s.a} + ${s.b} = ${nb(s.a + s.b, "cm")}`, ilk: () => 18,
      surukle: (y, px) => adimla((px - X1) / S6, 0.5, 5, 56), sure: (y) => otur(y, y.s.a + y.s.b, 1.6, 0.8), iyi: (y) => Math.abs(y.q - y.s.a - y.s.b) <= 0.8, fark: (y) => (y.q > y.s.a + y.s.b ? "Uzak: ışınlar toplanıyor" : "Yakın: ışınlar dağılıyor"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, X2 = X1 + y.q * S6; eleman(ctx, { tur: "mercek", x: X1, y: Y, s: S6, f: s.a, H: 60 }, 12, 628, false); eleman(ctx, { tur: "mercek", x: X2, y: Y, s: S6, f: s.b, H: 108 }, X2, X2 + 1, false); etiket(ctx, `*f*₁ = ${nb(s.a, "cm")}`, X1, 140, TC.cizgi); etiket(ctx, `*f*₂ = ${nb(s.b, "cm")}`, Math.min(X2, 570), 92, TC.cizgi);
        if (!o.hazir) for (const v of [-28, -14, 14, 28]) { const { y2, k } = cikisEgimi(v, s.a, s.b, y.q); if (Math.abs(y2) > 108) { const L = (120 + Math.abs(v)) * s.a * S6 / Math.abs(v); isin(ctx, [[14, Y - v], [X1, Y - v], [X1 + L, Y - v + v * L / (s.a * S6)]], o.bitti ? 1 : u / 1.6); continue; } let L = 620 - X2; if (k) L = Math.min(L, ((k * y2 > 0 ? 125 - Math.abs(y2) : 125 + Math.abs(y2)) / Math.abs(k))); isin(ctx, [[14, Y - v], [X1, Y - v], [X2, Y - y2], [X2 + L, Y - y2 - k * L]], o.bitti ? 1 : u / 1.6); }
        olcuYatay(ctx, 350, X1, X2, TC.hiz); etiket(ctx, `*L* = ${nb(y.q, "cm")}`, (X1 + X2) / 2, 372, TC.hiz); if (o.hazir) tutamak(ctx, X2, Y, o.nefes, TC.hiz); return [X2, Y];
      },
      okuma: (y, b) => [{ ad: "Mercekler arası *L*", deger: say(y.q), birim: "cm" }, { ad: "*f*₁ + *f*₂", deger: b ? say(y.s.a + y.s.b) : "?", birim: "cm" }, { ad: "Demet kaç kat genişler", deger: b ? say(y.s.b / y.s.a) : "?", birim: "" }] },
  ],
});
