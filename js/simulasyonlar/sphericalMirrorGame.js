// "Küresel aynayla görüntü" oyunu (11. sınıf Optik; web'e özel, 2026-12-24).
import { TC, etiket, olcuYatay, kalem, kutu, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { perde, yerlestir } from "./_goruntuOyunu.js";
import { eleman } from "../sahneler/_goruntu.js";
import { isin } from "../sahneler/_optik.js";
const X = 560, Y = 215, SC = 7.8;
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Küresel aynayla görüntü", formuller: ["*f* = *R* / 2", "1/*f* = 1/*d*ₒ + 1/*d*ᵢ", "*h*ᵢ / *h*ₒ = *d*ᵢ / *d*ₒ"],
  bolumler: [
    { ad: "Güneş ocağı", sayilar: [{ R: 40 }, { R: 60 }, { R: 24 }, { R: 50 }, { R: 36 }], gorev: "Su ısınsın: kabı ışığın toplandığı yere koy.", dugme: "IŞIĞI AÇ", basari: "Bütün ışık kapta toplandı!", kart: [20, 62, 262], ipucu: (s) => ["Işık F'de toplanır", `*f* = *R* / 2 = ${s.R} / 2`], cozum: (s) => `*f* = ${s.R} / 2 = ${nb(s.R / 2, "cm")}: kap F'de olmalı`, ilk: (s) => (s.R === 24 ? 40 : 45),
      surukle: (y, px) => adimla((X - px) / SC, 0.5, 4, 66), sure: (y) => otur(y, y.s.R / 2, 1.6, 0.8), iyi: (y) => Math.abs(y.q - y.s.R / 2) <= 0.8, fark: (y) => (y.q > y.s.R / 2 ? "Kap odaktan uzakta" : "Kap odağa varmadan önde"),
      sahne(ctx, w, y, u, o) {
        const f = y.s.R / 2, D = { tur: "ayna", x: X, y: Y, s: SC, f, H: 105 }, xk = X - y.q * SC; eleman(ctx, D, 12, 628, false); etiket(ctx, `*R* = ${nb(y.s.R, "cm")}`, X - 30, 84, TC.cizgi, "trailing");
        if (!o.hazir) for (const v of [-84, -46, 46, 84]) { const L = Math.min(1.7 * f * SC, X - 14); isin(ctx, [[14, Y + v], [X - 15 * (v / 105) ** 2, Y + v], [X - f * SC, Y], [X - L, Y - v * (L / (f * SC) - 1)]], o.bitti ? 1 : Math.min(u / 1.6, 1)); }
        kutu(ctx, xk - 13, Y - 13, 26, 26, { r: 4, dolgu: alfaRenk(o.iyi ? TC.konum : TC.hiz, o.iyi ? 0.9 : 0.3) }); if (o.iyi) for (const k of [-7, 0, 7]) kalem(ctx, Array.from({ length: 9 }, (_, i) => [xk + k + 3 * Math.sin(i * 1.2), Y - 18 - 3 * i]), TC.cizgi, 1.6);
        olcuYatay(ctx, 350, xk, X, TC.hiz); etiket(ctx, nb(y.q, "cm"), (xk + X) / 2, 372, TC.hiz); if (o.hazir) tutamak(ctx, xk, Y, 4 + o.nefes, TC.hiz); return [xk, Y];
      },
      okuma: (y, b) => [{ ad: "Eğrilik yarıçapı *R*", deger: say(y.s.R), birim: "cm" }, { ad: "Kabın aynaya uzaklığı", deger: say(y.q), birim: "cm" }, { ad: "Odak uzaklığı *f*", deger: b ? say(y.s.R / 2) : "?", birim: "cm" }] },
    perde("ayna", { x: X, s: SC, h: 30 }, [{ f: 15, d: 20 }, { f: 10, d: 30 }, { f: 12, d: 18 }, { f: 20, d: 30 }, { f: 10, d: 15 }]),
    yerlestir("ayna", "gercek", { x: X, s: SC, h: 30, ad: "Büyütme", gorev: (k) => `Ters görüntü cismin ${k} katı boyda olsun: cismi taşı.` }, [{ f: 20, k: 2 }, { f: 12, k: 3 }, { f: 15, k: 0.5 }, { f: 10, k: 2 }, { f: 18, k: 1 }]),
    yerlestir("ayna", "sanal", { x: 340, s: SC, h: 30, ad: "Makyaj aynası", gorev: (k) => `Düz görüntü ${k} kat büyük olsun: cismi yaklaştır.` }, [{ f: 20, k: 2 }, { f: 15, k: 3 }, { f: 12, k: 4 }, { f: 24, k: 2 }, { f: 30, k: 2 }]),
    yerlestir("ayna", "kucuk", { x: 440, s: SC, h: 60, ad: "Güvenlik aynası", gorev: (k) => `Görüntü cismin ${k} boyunda olsun: cismi yerleştir.` }, [{ f: 10, k: 3 }, { f: 15, k: 2 }, { f: 10, k: 4 }, { f: 20, k: 3 }, { f: 12, k: 2 }]),
  ],
});
