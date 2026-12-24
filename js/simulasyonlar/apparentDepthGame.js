// "Gerçekte nerede?" oyunu (11. sınıf Optik, Görünür Derinlik, ek bilgi; web'e özel, 2026-12-24). Dik bakış: h' = h·n(göz) / n(cisim).
import { TC, kalem, etiket, olcuDusey, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { goz, isin } from "../sahneler/_optik.js";
import { ortamAlani, yuzey } from "../sahneler/_kirilma.js";
import { balik, kus } from "../sahneler/whoSeesWhere.js";
import { para } from "../sahneler/apparentDepth.js";
const X = 290, Y1 = 122, SC = 72, Y2 = 306, S2 = 66, nY = (n) => (Math.abs(n - 4 / 3) < 0.01 ? "4/3" : say(n)), SURE = 1.2;
const kepce = (ctx, x, y) => { kalem(ctx, Array.from({ length: 17 }, (_, i) => [x + 36 * Math.cos(i * Math.PI / 16), y + 22 * Math.sin(i * Math.PI / 16)]), TC.ivme, 2.6); kalem(ctx, [[x - 36, y], [x + 36, y]], TC.ivme, 2.6); kalem(ctx, [[x + 36, y], [x + 36, 70]], TC.ivme, 2.6); };
const bak = (ctx, y0, y1) => { for (const k of [-6, 6]) isin(ctx, [[X, y0], [X + k, y1]], 1, { ince: true, okla: false }); };
const ortak = { sure: (y) => otur(y, y.b.coz(y.s), SURE, 0.06), iyi: (y) => Math.abs(y.q - y.b.coz(y.s)) <= 0.06 };
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Gerçekte nerede", formuller: ["*h*′ = *h*·*n*(göz) / *n*(cisim)", "Hava: *n* = 1;  su: *n* = 4/3"],
  bolumler: [
    { ...ortak, ad: "Balık", coz: (s) => s.g * s.n, sayilar: [{ g: 1.5, n: 4 / 3 }, { g: 2, n: 1.5 }, { g: 0.9, n: 4 / 3 }, { g: 2.4, n: 4 / 3 }, { g: 1.2, n: 1.5 }], gorev: "Kepçeyi balığın gerçekte olduğu derinliğe indir.", dugme: "BAK", basari: "Balık kepçede!", kart: [380, 66, 246], ipucu: (s) => ["*h*′ = *h* / *n*", `*h* = *n*·*h*′ = ${nY(s.n)}·${say(s.g)}`], cozum: (s) => `*h* = *n*·*h*′ = ${nY(s.n)}·${say(s.g)} = ${nb(s.g * s.n, "m")}`, ilk: (s) => s.g, surukle: (y, px, py) => adimla((py - Y1) / SC, 0.1, 0.2, 3.5), fark: (y) => (y.q < y.s.g * y.s.n ? "Kepçe balığın üstünde kaldı" : "Kepçe balığın altında kaldı"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, yg = Y1 + SC * s.g, yh = Y1 + SC * s.g * s.n; ortamAlani(ctx, 12, Y1, 616, 262); yuzey(ctx, 12, 628, Y1); etiket(ctx, `*n* = ${nY(s.n)}`, 24, Y1 + 24, TC.hiz, "leading"); goz(ctx, X, 78, 1, 1.3); bak(ctx, 92, yg - 12); balik(ctx, X, yg, TC.hiz, 0.8); olcuDusey(ctx, 200, Y1, yg, TC.hiz); etiket(ctx, `*h*′ = ${nb(s.g, "m")}`, 190, (Y1 + yg) / 2, TC.hiz, "trailing"); if (!o.hazir) balik(ctx, X, yh, TC.cizgi, Math.max(Math.min(u / SURE, 0.999), 0.01)); const yk = Y1 + SC * y.q; kepce(ctx, X, yk); etiket(ctx, nb(y.q, "m"), X + 50, yk + 6, TC.ivme, "leading"); if (o.hazir) tutamak(ctx, X + 36, yk, o.nefes, TC.ivme); return [X, yh];
      },
      okuma: (y, b) => [{ ad: "Görünür derinlik *h*′", deger: say(y.s.g), birim: "m" }, { ad: "Kepçe", deger: say(y.q), birim: "m" }, { ad: "Gerçek derinlik *h*", deger: b ? say(y.s.g * y.s.n) : "?", birim: "m" }] },
    { ...ortak, ad: "Kuş", coz: (s) => s.h * 4 / 3, sayilar: [{ h: 1.5 }, { h: 1.2 }, { h: 2.1 }, { h: 1.8 }, { h: 0.9 }], gorev: "Dalgıç kuşu nerede görür? Görüntüyü yerleştir.", dugme: "BAK", basari: "Tam orada görür!", kart: [380, 66, 246], ipucu: (s) => ["Göz suda: *h*′ = *h*·*n*", `*h*′ = ${say(s.h)}·4/3`], cozum: (s) => `*h*′ = ${say(s.h)}·4/3 = ${nb(s.h * 4 / 3, "m")}`, ilk: (s) => s.h, surukle: (y, px, py) => adimla((Y2 - py) / S2, 0.1, 0.2, 3.4), fark: (y) => (y.q < y.s.h * 4 / 3 ? "Daha yukarıda görür" : "Daha aşağıda görür"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, yh = Y2 - S2 * s.h, yg = Y2 - S2 * s.h * 4 / 3, yq = Y2 - S2 * y.q; ortamAlani(ctx, 12, Y2, 616, 78); yuzey(ctx, 12, 628, Y2); etiket(ctx, "su: *n* = 4/3", 24, Y2 + 24, TC.hiz, "leading"); goz(ctx, X, Y2 + 44, 1, 1.3); bak(ctx, Y2 + 30, yh + 8); kus(ctx, X, yh); olcuDusey(ctx, 200, yh, Y2, TC.cizgi); etiket(ctx, `*h* = ${nb(s.h, "m")}`, 190, (yh + Y2) / 2, TC.cizgi, "trailing"); if (!o.hazir) kus(ctx, X, yg, TC.hiz, Math.max(Math.min(u / SURE, 1), 0.01)); kalem(ctx, [[X - 60, yq], [X + 60, yq]], TC.ivme, 1.8, { kesik: [6, 5] }); etiket(ctx, nb(y.q, "m"), X + 70, Math.max(yq, 72), TC.ivme, "leading"); if (o.hazir) tutamak(ctx, X + 60, yq, o.nefes, TC.ivme); return [X, yg];
      },
      okuma: (y, b) => [{ ad: "Gerçek yükseklik *h*", deger: say(y.s.h), birim: "m" }, { ad: "Tahmin", deger: say(y.q), birim: "m" }, { ad: "Görünür yükseklik *h*′", deger: b ? say(y.s.h * 4 / 3) : "?", birim: "m" }] },
    { ...ortak, ad: "İki sıvı", coz: (s) => s.a / 1.5 + s.b * 0.75, sayilar: [{ a: 1.5, b: 2 }, { a: 0.6, b: 1.2 }, { a: 1.2, b: 1.6 }, { a: 0.9, b: 2.4 }, { a: 1.8, b: 0.8 }], gorev: "Dipteki para kaç metre derinde görünür?", dugme: "BAK", basari: "Tam orada görünür!", kart: [380, 66, 246], ipucu: (s) => ["Katman katman:", `*h*′ = ${say(s.a)} / 1,5 + ${say(s.b)} / (4/3)`], cozum: (s) => `*h*′ = ${say(s.a)}/1,5 + ${say(s.b)}·3/4 = ${say(s.a / 1.5)} + ${say(s.b * 0.75)} = ${nb(s.a / 1.5 + s.b * 0.75, "m")}`, ilk: (s) => s.a + s.b, surukle: (y, px, py) => adimla((py - Y1) / SC, 0.1, 0.2, y.s.a + y.s.b), fark: (y) => (y.q > y.s.a / 1.5 + y.s.b * 0.75 ? "Daha sığda görünür" : "Daha derinde görünür"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, ya = Y1 + SC * s.a, yb = ya + SC * s.b, yg = Y1 + SC * (s.a / 1.5 + s.b * 0.75), yq = Y1 + SC * y.q; ortamAlani(ctx, 60, Y1, 480, SC * s.a, TC.konum, 0.16); ortamAlani(ctx, 60, ya, 480, SC * s.b); yuzey(ctx, 60, 540, Y1); yuzey(ctx, 60, 540, ya); kalem(ctx, [[60, 104], [60, yb + 6], [540, yb + 6], [540, 104]], TC.cizgi, 3); etiket(ctx, `yağ: ${nb(s.a, "m")}, *n* = 1,5`, 74, (Y1 + ya) / 2, TC.konum, "leading"); etiket(ctx, `su: ${nb(s.b, "m")}, *n* = 4/3`, 74, (ya + yb) / 2, TC.hiz, "leading"); goz(ctx, X + 20, 78, 1, 1.3); para(ctx, X + 20, yb); if (!o.hazir) para(ctx, X + 20, yg, TC.hiz, Math.max(Math.min(u / SURE, 0.95), 0.01));
        kalem(ctx, [[X - 20, yq], [X + 90, yq]], TC.ivme, 1.8, { kesik: [6, 5] }); etiket(ctx, nb(y.q, "m"), X + 108, yq, TC.ivme, "leading"); if (o.hazir) tutamak(ctx, X + 90, yq, o.nefes, TC.ivme); return [X + 20, yg];
      },
      okuma: (y, b) => [{ ad: "Gerçek derinlik", deger: say(y.s.a + y.s.b), birim: "m" }, { ad: "Tahmin", deger: say(y.q), birim: "m" }, { ad: "Görünür derinlik *h*′", deger: b ? say(y.s.a / 1.5 + y.s.b * 0.75) : "?", birim: "m" }] },
  ],
});
