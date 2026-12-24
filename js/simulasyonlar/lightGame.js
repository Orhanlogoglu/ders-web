// "Aydınlanmayı ayarla" oyunu (11. sınıf Optik; web'e özel, 2026-12-24): E = Φ/A, E = I/d², iki lamba arasında eşit aydınlanma.
import { TC, kalem, ok, etiket, kutu, alfaRenk, yerCizgisi, olcuDusey, olcuYatay } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { lamba, isin } from "../sahneler/_optik.js";

// ---------- Fizik ----------
export const genislik = (s) => s.F / (s.E * s.h);
export const uzaklik = (s) => Math.sqrt(s.I / s.E);
export const denge = (s) => s.L * Math.sqrt(s.a) / (Math.sqrt(s.a) + Math.sqrt(s.b));

const P1 = 90, X1 = 60, Y1 = 130, P2 = 120, X2 = 230, Y2 = 350, X3 = 70, W3 = 500, Y3 = 240, px3 = (y) => X3 + W3 * y.q / y.s.L;
const isik = (u, o) => (o.hazir ? 0 : Math.min(u / 0.8, 1));
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Aydınlanmayı ayarla", formuller: ["*E* = *Φ* / *A*", "*E* = *I* / *d*²"],
  bolumler: [
    { ad: "Alan", sayilar: [{ F: 1800, h: 1.2, E: 500 }, { F: 1200, h: 1, E: 300 }, { F: 900, h: 1.5, E: 300 }, { F: 2000, h: 1, E: 400 }, { F: 600, h: 1, E: 400 }], gorev: (s) => `Pano ${nb(s.E, "lx")} aydınlansın: genişliği ayarla.`, dugme: "IŞIĞI AÇ", basari: "Tam istenen aydınlanma!", kart: [350, 62, 276],
      ipucu: (s) => ["*A* = *Φ* / *E*", `*A* = ${s.F} / ${s.E} = ${nb(s.F / s.E, "m²")}`, `Genişlik = *A* / ${nb(s.h, "m")}`], cozum: (s) => `*A* = ${s.F} / ${s.E} = ${nb(s.F / s.E, "m²")},  genişlik = ${nb(genislik(s), "m")}`,
      ilk: () => 0.8, surukle: (y, px) => adimla((px - X1) / P1, 0.1, 0.5, 5.8), sure: (y) => otur(y, genislik(y.s), 1.2, 0.06), iyi: (y) => Math.abs(y.q - genislik(y.s)) <= 0.06, fark: (y) => `Pano ${nb(y.s.F / (y.s.h * y.q), "lx", 0)} aydınlandı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, W = P1 * y.q, H = P1 * s.h, g = isik(u, o), E = s.F / (s.h * y.q); kutu(ctx, X1, Y1, W, H, { r: 3, dolgu: alfaRenk(TC.konum, 0.06 + g * Math.min(E / 900, 0.8)) }); if (g > 0) for (const q of [0.05, 0.35, 0.65, 0.95]) isin(ctx, [[X1 + W / 2, 344], [X1 + W * q, Y1 + H]], g);
        kutu(ctx, X1 + W / 2 - 22, 344, 44, 26, { r: 5, dolgu: TC.alt }); etiket(ctx, `*Φ* = ${nb(s.F, "lm")}`, X1 + W / 2 + 34, 357, TC.konum, "leading"); olcuYatay(ctx, Y1 - 16, X1, X1 + W, TC.hiz); etiket(ctx, nb(y.q, "m"), X1 + W / 2, Y1 - 38, TC.hiz); olcuDusey(ctx, X1 - 22, Y1, Y1 + H, TC.soluk); etiket(ctx, nb(s.h, "m"), 8, Y1 + H + 20, TC.soluk, "leading");
        if (o.hazir) tutamak(ctx, X1 + W, Y1 + H / 2, o.nefes, TC.hiz); return [X1 + W / 2, Y1 + H / 2];
      },
      okuma: (y, b) => [{ ad: "Genişlik", deger: say(y.q), birim: "m" }, { ad: "Alan *A*", deger: say(y.q * y.s.h), birim: "m²" }, { ad: "Aydınlanma *E*", deger: b ? say(y.s.F / (y.q * y.s.h), 0) : "?", birim: "lx" }] },
    { ad: "Uzaklık", sayilar: [{ I: 180, E: 500 }, { I: 200, E: 50 }, { I: 225, E: 100 }, { I: 400, E: 100 }, { I: 90, E: 1000 }], gorev: (s) => `Kitap ${nb(s.E, "lx")} aydınlansın: lambayı yerleştir.`, dugme: "IŞIĞI AÇ", basari: "Tam istenen aydınlanma!", kart: [350, 76, 276],
      ipucu: (s) => ["*d*² = *I* / *E*", `*d*² = ${s.I} / ${s.E} = ${say(s.I / s.E)}`], cozum: (s) => `*d*² = ${s.I} / ${s.E} = ${say(s.I / s.E)},  *d* = ${nb(uzaklik(s), "m")}`, ilk: () => 1.2, surukle: (y, px, py) => adimla((Y2 - 12 - py) / P2, 0.1, 0.2, 2.2), sure: (y) => otur(y, uzaklik(y.s), 1.2, 0.06), iyi: (y) => Math.abs(y.q - uzaklik(y.s)) <= 0.06, fark: (y) => `Kitap ${nb(y.s.I / (y.q * y.q), "lx", 0)} aydınlandı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, Yk = Y2 - 12, yl = Yk - P2 * y.q, g = isik(u, o), E = s.I / (y.q * y.q); yerCizgisi(ctx, 40, 340, Y2); if (g > 0) for (let i = -2; i <= 2; i++) isin(ctx, [[X2, yl], [X2 + 24 * i, Yk]], g, { okla: y.q > 0.5 }); kutu(ctx, X2 - 56, Yk, 112, 12, { r: 2, dolgu: alfaRenk(TC.konum, 0.1 + g * Math.min(E / 700, 0.85)) }); kalem(ctx, [[X2, 62], [X2, yl]], TC.soluk, 1.6); lamba(ctx, X2, yl, 13, 0.35 + 0.65 * g);
        olcuDusey(ctx, 132, yl, Yk, TC.hiz); etiket(ctx, `*d* = ${nb(y.q, "m")}`, 120, Math.min((yl + Yk) / 2, 318), TC.hiz, "trailing"); etiket(ctx, `*I* = ${nb(s.I, "cd")}`, X2 + 30, Math.max(yl, 80), TC.konum, "leading"); if (o.hazir) tutamak(ctx, X2, yl, 4 + o.nefes, TC.konum); return [X2, Yk];
      },
      okuma: (y, b) => [{ ad: "Işık şiddeti *I*", deger: say(y.s.I), birim: "cd" }, { ad: "Uzaklık *d*", deger: say(y.q), birim: "m" }, { ad: "Aydınlanma *E*", deger: b ? say(y.s.I / (y.q * y.q), 0) : "?", birim: "lx" }] },
    { ad: "İki lamba", sayilar: [{ a: 400, b: 100, L: 3 }, { a: 100, b: 900, L: 4 }, { a: 100, b: 400, L: 6 }, { a: 900, b: 100, L: 2 }, { a: 400, b: 900, L: 5 }], gorev: "İki yüzü eşit aydınlansın: kartı doğru yere koy.", dugme: "IŞIĞI AÇ", basari: "İki yüz eşit aydınlandı!", kart: [190, 66, 290],
      ipucu: (s) => ["*I*₁ / *d*₁² = *I*₂ / *d*₂²", `*d*₁ / *d*₂ = ${say(Math.sqrt(s.a) / 10)} / ${say(Math.sqrt(s.b) / 10)}`, `*d*₁ + *d*₂ = ${nb(s.L, "m")}`], cozum: (s) => `*d*₁ / *d*₂ = √${s.a} / √${s.b},  *d*₁ = ${nb(denge(s), "m")},  *d*₂ = ${nb(s.L - denge(s), "m")}`,
      ilk: (s) => s.L * 0.5, surukle: (y, px) => adimla((px - X3) / W3 * y.s.L, 0.1, 0.2, y.s.L - 0.2), sure: (y) => otur(y, denge(y.s), 1.2, 0.06), iyi: (y) => Math.abs(y.q - denge(y.s)) <= 0.06, fark: (y) => (y.q > denge(y.s) ? "Sağ yüz daha aydınlık" : "Sol yüz daha aydınlık"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, X = px3(y), g = isik(u, o), E1 = s.a / (y.q * y.q), E2 = s.b / ((s.L - y.q) ** 2), m = Math.max(E1, E2); yerCizgisi(ctx, 30, 610, Y3 + 50); if (g > 0) for (const i of [-1, 0, 1]) { isin(ctx, [[X3, Y3], [X - 8, Y3 + 26 * i]], g); isin(ctx, [[X3 + W3, Y3], [X + 8, Y3 + 26 * i]], g); }
        kutu(ctx, X - 8, Y3 - 44, 8, 92, { r: 1, dolgu: alfaRenk(TC.konum, 0.05 + 0.9 * g * E1 / m) }); kutu(ctx, X, Y3 - 44, 8, 92, { r: 1, dolgu: alfaRenk(TC.konum, 0.05 + 0.9 * g * E2 / m) }); lamba(ctx, X3, Y3, 9 + Math.sqrt(s.a) / 4, 0.35 + 0.65 * g); lamba(ctx, X3 + W3, Y3, 9 + Math.sqrt(s.b) / 4, 0.35 + 0.65 * g);
        etiket(ctx, `*I*₁ = ${nb(s.a, "cd")}`, 24, Y3 - 48, TC.konum, "leading"); etiket(ctx, `*I*₂ = ${nb(s.b, "cd")}`, 616, Y3 - 48, TC.konum, "trailing"); olcuYatay(ctx, 322, X3, X, TC.hiz); olcuYatay(ctx, 322, X, X3 + W3, TC.ivme); etiket(ctx, `*d*₁ = ${nb(y.q, "m")}`, Math.max((X3 + X) / 2, 90), 350, TC.hiz); etiket(ctx, `*d*₂ = ${nb(s.L - y.q, "m")}`, Math.min((X + X3 + W3) / 2, 552), 350, TC.ivme); if (o.hazir) tutamak(ctx, X, Y3 - 58, o.nefes, TC.hiz); return [X, Y3];
      },
      okuma: (y, b) => [{ ad: "Sol yüz *E*₁", deger: b ? say(y.s.a / (y.q * y.q), 0) : "?", birim: "lx" }, { ad: "Sağ yüz *E*₂", deger: b ? say(y.s.b / ((y.s.L - y.q) ** 2), 0) : "?", birim: "lx" }, { ad: "Lambalar arası", deger: say(y.s.L), birim: "m" }] },
  ],
});
