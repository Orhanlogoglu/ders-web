// "Hareket eden araçtan at" oyunu (11. sınıf, İki Boyutta Sabit İvmeli Hareket; web'e özel, 2026-12-23).
// Top araca göre düşey atılır; yatayda aracın atış anındaki hızını korur. Süre T = 2·v / g; araç ivmeliyse fark ½·a·T².
import { TC, kalem, ok, top, etiket, alfaRenk, yorunge, yerCizgisi, olcuYatay, tebesirCiz } from "../anim/teknikCizim.js";
import { kaykayci } from "../sahneler/throwScenes.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

const G = 10, M = 40, ZY = 356, HY = 280, V = 12;
export const sure = (v) => 2 * v / G;
export const fark = (s) => s.a * sure(s.v) ** 2 / 2;
const yolu = (x0, u, v, t) => Array.from({ length: 41 }, (_, i) => { const z = t * i / 40; return [x0 + u * z * M, HY - (v * z - 5 * z * z) * M]; });
function sepet(ctx, x, y, renk) { kalem(ctx, [[x - 19, y - 8], [x - 13, y + 12], [x + 13, y + 12], [x + 19, y - 8]], renk, 3); ctx.beginPath(); ctx.ellipse(x, y - 8, 19, 5, 0, 0, 7); tebesirCiz(ctx, renk, 2); }
const ivmeli = (ad, yon) => ({
  ad, gorev: yon > 0 ? "Kaykay hızlanıyor: sepeti topun düşeceği yere koy." : "Kaykay yavaşlıyor: sepeti topun düşeceği yere koy.", dugme: "GÖNDER", basari: "Tam sepete!",
  sayilar: yon > 0 ? [{ v: 5, a: 2, u: 2 }, { v: 10, a: 2, u: 2 }, { v: 10, a: 1, u: 2 }, { v: 5, a: 4, u: 2 }, { v: 10, a: 1.5, u: 2 }] : [{ v: 5, a: 4, u: 6 }, { v: 10, a: 1, u: 4 }, { v: 10, a: 2, u: 5 }, { v: 5, a: 2, u: 6 }, { v: 10, a: 1.5, u: 4 }],
  ipucu: (s) => [`Havada kalma: 2·${s.v}/10 = ${nb(sure(s.v), "s")}`, "Top yatayda sabit hızla gider", "Kaykayla farkı: ½·*a*·*t*²"], cozum: (s) => `½·${say(s.a)}·${say(sure(s.v))}² = ${nb(fark(s), "m")} ${yon > 0 ? "arkaya" : "öne"}`,
  ilk: () => 2.5, surukle: (y, px) => adimla((px - bas(yon)) / M * -yon, 0.25, 0.25, 5), sure: (y) => sure(y.s.v) * 1.6, iyi: (y) => Math.abs(y.q - fark(y.s)) < 0.26, fark: (y) => (y.q > fark(y.s) ? "Sepet fazla uzak" : "Sepet fazla yakın"),
  sahne(ctx, w, y, u, o) {
    const s = y.s, T = sure(s.v), t = Math.min(u / 1.6, T), x0 = bas(yon), ax = x0 + (s.u * t + yon * s.a * t * t / 2) * M, k = yolu(x0, s.u, s.v, t), [bx, by] = k.at(-1), sx = ax - yon * y.q * M; yerCizgisi(ctx, 14, w - 14, ZY);
    etiket(ctx, `Yukarı ${nb(s.v, "m/s")},  ivme ${nb(s.a, "m/s²")}`, 24, 78, TC.cizgi, "leading"); kalem(ctx, [[ax - 26, HY + 34], [sx, HY + 34], [sx, HY + 14]], alfaRenk(TC.cizgi, 0.7), 2.4); kaykayci(ctx, ax, HY, ZY, (ax - x0) / 7.5);
    sepet(ctx, sx, HY, TC.konum); if (!o.hazir) yorunge(ctx, yolu(x0, s.u, s.v, T), k, TC.cizgi); top(ctx, bx, o.hazir ? HY - 6 : by, 9);
    if (o.hazir) { ok(ctx, ax, HY - 10, ax, HY - 10 - s.v * 6, TC.hiz, 3.4); tutamak(ctx, sx, HY - 2, o.nefes, TC.konum); etiket(ctx, nb(y.q, "m"), sx, HY - 34, TC.konum); } else if (!o.bitti) ok(ctx, ax - 40, ZY - 132, ax - 40 + yon * s.a * 16, ZY - 132, TC.ivme, 3.4);
    return [bx, by];
  },
  okuma: (y, b) => [{ ad: "Havada kalma", deger: b ? say(sure(y.s.v)) : "?", birim: "s" }, { ad: "Sepetin uzaklığı", deger: say(y.q), birim: "m" }, { ad: "Topun farkı", deger: b ? say(fark(y.s)) : "?", birim: "m" }] });
const bas = (yon) => (yon > 0 ? 260 : 90);

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Hareket eden araçtan at", formuller: ["*t* = 2·*v* / *g*", "*x* = *u*·*t*", "fark = ½·*a*·*t*²"],
  bolumler: [
    { ad: "Bayrakta tut", sayilar: [{ u: 4, d: 4 }, { u: 5, d: 8 }, { u: 6, d: 12 }, { u: 4, d: 8 }, { u: 5, d: 10 }], gorev: "Ali topu tam bayrakta tutsun: atış hızını ayarla.", dugme: "GÖNDER", basari: "Tam bayrakta tuttu!",
      ipucu: (s) => ["Top yatayda Ali'yle gider", `Bayrağa varış: ${s.d}/${s.u} = ${nb(s.d / s.u, "s")}`, "Havada kalma: *t* = 2·*v* / *g*"], cozum: (s) => `*t* = ${s.d}/${s.u} = ${nb(s.d / s.u, "s")},  *v* = 10·${say(s.d / s.u)}/2 = ${nb(5 * s.d / s.u, "m/s")}`,
      ilk: () => 3, surukle: (y, px, py) => adimla((HY - 10 - py) / V, 0.5, 1, 11), sure: (y) => sure(y.q) * 1.6, iyi: (y) => Math.abs(sure(y.q) * y.s.u - y.s.d) < 0.1, fark: (y) => { const f = sure(y.q) * y.s.u - y.s.d; return `Bayrağın ${nb(Math.abs(f), "m", 1)} ${f > 0 ? "ilerisinde" : "gerisinde"} tuttu`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, T = sure(y.q), t = Math.min(u / 1.6, T), x0 = 76, k = yolu(x0, s.u, y.q, t), [bx, by] = k.at(-1), fx = x0 + s.d * M; yerCizgisi(ctx, 14, w - 14, ZY);
        etiket(ctx, `*u* = ${nb(s.u, "m/s")}`, 24, 78, TC.hiz, "leading"); kalem(ctx, [[fx, ZY], [fx, ZY - 128]], TC.konum, 2.6); kalem(ctx, [[fx, ZY - 128], [fx + 24, ZY - 118], [fx, ZY - 108]], TC.konum, 2.4); etiket(ctx, nb(s.d, "m"), fx, ZY - 146, TC.konum);
        kaykayci(ctx, bx, HY, ZY, (bx - x0) / 7.5); if (!o.hazir) yorunge(ctx, yolu(x0, s.u, y.q, T), k, TC.cizgi); top(ctx, bx, o.hazir ? HY - 4 : by, 9);
        if (o.hazir) { const uy = HY - 10 - y.q * V; ok(ctx, bx, HY - 10, bx, uy, TC.hiz, 4); tutamak(ctx, bx, uy, o.nefes, TC.hiz); etiket(ctx, nb(y.q, "m/s"), bx + 22, uy, TC.hiz, "leading"); }
        return [bx, by];
      },
      okuma: (y, b) => [{ ad: "Kaykayın hızı *u*", deger: say(y.s.u), birim: "m/s" }, { ad: "Bayrağın uzaklığı", deger: say(y.s.d), birim: "m" }, { ad: "Gereken atış hızı", deger: b ? say(5 * y.s.d / y.s.u) : "?", birim: "m/s" }] },
    ivmeli("Hızlanan", 1), ivmeli("Yavaşlayan", -1),
  ],
});
