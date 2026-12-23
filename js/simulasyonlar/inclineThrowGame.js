// "Eğik düzlemde sepet" oyunu (11. sınıf, İki Boyutta Sabit İvmeli Hareket; web'e özel, 2026-12-23): düzlemin tepesinden yatay ve düzleme dik atış.
import { TC, kalem, ok, top, etiket, alfaRenk, yorunge, tebesirCiz, yerCizgisi } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

const G = 10, O = [90, 108], M = 15.2, SC = { 37: [0.6, 0.8], 53: [0.8, 0.6] };
// ---------- Fizik (L: düzlem boyunca uzaklık) ----------
export function yatay(v, a) { const [s, c] = SC[a], t = 2 * v * s / (c * G); return { t, L: v * t / c, yer: (z) => [v * z, G * z * z / 2] }; }
export function dik(v, a) { const [s, c] = SC[a], t = 2 * v / (G * c); return { t, L: G * s * t * t / 2, yer: (z) => [v * s * z, -v * c * z + G * z * z / 2] }; }
const P = (x, y) => [O[0] + x * M, O[1] + y * M], uzerinde = (L, a) => P(L * SC[a][1], L * SC[a][0]);
const yol = (k, t) => Array.from({ length: 49 }, (_, i) => P(...k.yer(t * i / 48)));
function duzlem(ctx, a) { const ZY = 372, L = (ZY - O[1]) / M / SC[a][0], [x] = uzerinde(L, a); kalem(ctx, [[O[0], ZY], O, [x, ZY]], TC.cizgi, 2.6); yerCizgisi(ctx, 14, 626, ZY); ctx.beginPath(); const r = Math.atan2(SC[a][0], SC[a][1]); ctx.arc(x, ZY, 46, Math.PI, Math.PI + r); tebesirCiz(ctx, TC.cizgi, 1.6); etiket(ctx, `${a}°`, x - 70, ZY - 18, TC.cizgi); }
function sepet(ctx, L, a, renk) { const [x, y] = uzerinde(L, a); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(SC[a][0], SC[a][1])); kalem(ctx, [[-19, -20], [-13, -1], [13, -1], [19, -20]], renk, 3); ctx.beginPath(); ctx.ellipse(0, -20, 19, 5, 0, 0, 7); tebesirCiz(ctx, renk, 2); ctx.restore(); return [x, y]; }
const boyunca = (px, py, a) => ((px - O[0]) * SC[a][1] + (py - O[1]) * SC[a][0]) / M;
const ortak = (f, yon) => ({
  dugme: "GÖNDER", basari: "Tam sepete!", kart: [330, 66, 296], ilk: () => 9, surukle: (y, px, py) => adimla(boyunca(px, py, y.s.a), 0.25, 1, y.s.a === 37 ? 28 : 21), sure: (y) => f(y.s.v, y.s.a).t * 1.6, iyi: (y) => Math.abs(y.q - f(y.s.v, y.s.a).L) < 0.51,
  fark: (y) => { const d = y.q - f(y.s.v, y.s.a).L; return `Sepet ${nb(Math.abs(d), "m", 1)} ${d > 0 ? "fazla uzakta" : "fazla yakında"}`; },
  sahne(ctx, w, y, u, o) {
    const s = y.s, k = f(s.v, s.a), t = Math.min(u / 1.6, k.t), [bx, by] = P(...k.yer(t)), [ox, oy] = yon(s.a); duzlem(ctx, s.a); etiket(ctx, `*v*₀ = ${nb(s.v, "m/s")}`, 190, 78, TC.hiz, "leading"); const [x, Y] = sepet(ctx, y.q, s.a, TC.konum);
    if (o.hazir) { ok(ctx, ...O, O[0] + ox * s.v * 6, O[1] + oy * s.v * 6, TC.hiz, 4); tutamak(ctx, x, Y, o.nefes, TC.konum); etiket(ctx, nb(y.q, "m"), x - 34, Y + 26, TC.konum); } else yorunge(ctx, yol(k, k.t), yol(k, t), TC.cizgi);
    if (o.bitti && !o.iyi) { const [a, b] = uzerinde(k.L, s.a); etiket(ctx, nb(k.L, "m"), a - 34, b + 26, TC.cizgi); } top(ctx, bx, by, 9); return [bx, by];
  },
  okuma: (y, b) => [{ ad: "Atış hızı *v*₀", deger: say(y.s.v), birim: "m/s" }, { ad: "Sepetin yeri", deger: say(y.q), birim: "m" }, { ad: "Düştüğü yer", deger: b ? say(f(y.s.v, y.s.a).L) : "?", birim: "m" }] });

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Eğik düzlemde sepet", formuller: ["tan *θ* = *y* / *x*", "*x* = *v*₀·*t*,  *y* = ½·*g*·*t*²", "sin 37° = cos 53° = 0,6"],
  bolumler: [
    { ...ortak(yatay, () => [1, 0]), ad: "Yatay atış", sayilar: [{ v: 8, a: 37 }, { v: 6, a: 53 }, { v: 10, a: 37 }, { v: 12, a: 37 }, { v: 3, a: 53 }], gorev: "Top düzlemin neresine düşer? Sepeti oraya sürükle.",
      ipucu: (s) => [`tan ${s.a}° = *y* / *x* = 5·*t* / ${s.v}`, `*t* = ${nb(yatay(s.v, s.a).t, "s")}`, `*x* = *v*₀·*t*,  uzaklık *x* / ${say(SC[s.a][1])}`], cozum: (s) => { const k = yatay(s.v, s.a); return `*t* = ${nb(k.t, "s")},  *x* = ${nb(s.v * k.t, "m")},  uzaklık ${say(s.v * k.t)}/${say(SC[s.a][1])} = ${nb(k.L, "m")}`; } },
    { ad: "Hızı bul", sayilar: [{ v: 10, a: 37 }, { v: 8, a: 37 }, { v: 6, a: 53 }, { v: 12, a: 37 }, { v: 4, a: 37 }], gorev: "Top sepete düşsün: yatay atış hızını ayarla.", dugme: "GÖNDER", basari: "Tam sepete!", kart: [330, 66, 296],
      ipucu: (s) => { const k = yatay(s.v, s.a); return [`*y* = ${say(k.L)}·${say(SC[s.a][0])} = ${nb(k.L * SC[s.a][0], "m")}`, `*y* = 5·*t*²  →  *t* = ${nb(k.t, "s")}`, `*x* = ${say(k.L)}·${say(SC[s.a][1])} = ${nb(s.v * k.t, "m")}`]; }, cozum: (s) => { const k = yatay(s.v, s.a); return `*t* = ${nb(k.t, "s")},  *v*₀ = ${say(s.v * k.t)} / ${say(k.t)} = ${nb(s.v, "m/s")}`; },
      ilk: () => 5, surukle: (y, px) => adimla((px - O[0]) / 11, 0.5, 1, 15), sure: (y) => yatay(y.q, y.s.a).t * 1.6, iyi: (y) => Math.abs(y.q - y.s.v) < 0.3, fark: (y) => (y.q > y.s.v ? "Sepeti aştı" : "Sepete yetişmedi"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, H = yatay(s.v, s.a), k = yatay(y.q, s.a), cok = Math.min(k.t, Math.sqrt((372 - 9 - O[1]) / M / 5)), t = Math.min(u / 1.6, cok), [bx, by] = P(...k.yer(t)); duzlem(ctx, s.a); const [x, Y] = sepet(ctx, H.L, s.a, TC.konum); etiket(ctx, nb(H.L, "m"), x - 34, Y + 26, TC.konum);
        if (o.hazir) { const ux = O[0] + y.q * 11; ok(ctx, ...O, ux, O[1], TC.hiz, 4); tutamak(ctx, ux, O[1], o.nefes, TC.hiz); etiket(ctx, nb(y.q, "m/s"), ux, O[1] - 30, TC.hiz); } else yorunge(ctx, yol(k, cok), yol(k, t), TC.cizgi); top(ctx, bx, by, 9); return [bx, by];
      },
      okuma: (y, b) => [{ ad: "Sepetin yeri", deger: say(yatay(y.s.v, y.s.a).L), birim: "m" }, { ad: "Seçilen hız", deger: say(y.q), birim: "m/s" }, { ad: "Gereken hız", deger: b ? say(y.s.v) : "?", birim: "m/s" }] },
    { ...ortak(dik, (a) => [SC[a][0], -SC[a][1]]), ad: "Dik atış", sayilar: [{ v: 8, a: 37 }, { v: 6, a: 53 }, { v: 6, a: 37 }, { v: 4, a: 37 }, { v: 10, a: 37 }, { v: 3, a: 53 }], gorev: "Top düzleme dik atılıyor: nereye düşer? Sepeti sürükle.",
      ipucu: (s) => [`Düzleme dik ivme ${nb(10 * SC[s.a][1], "m/s²")}`, `*t* = 2·${s.v} / ${say(10 * SC[s.a][1])} = ${nb(dik(s.v, s.a).t, "s")}`, `Boyunca ivme ${nb(10 * SC[s.a][0], "m/s²")}`], cozum: (s) => { const k = dik(s.v, s.a); return `*t* = ${nb(k.t, "s")},  uzaklık ½·${say(10 * SC[s.a][0])}·${say(k.t)}² = ${nb(k.L, "m")}`; } },
  ],
});
