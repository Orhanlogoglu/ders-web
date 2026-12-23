// "Nerede, ne zaman karşılaşırlar?" oyunu (11. sınıf, Serbest Düşme; web'e özel, 2026-12-23): A yukarıdan, B yerden yukarı doğru.
// Yukarı +, g = 10 m/s². İkisinin ivmesi aynı olduğundan aradaki uzaklık H, vA + vB sabit hızıyla kapanır: t = H/(vA + vB). gec: B'nin geç atılma süresi (s).
import { TC, kalem, ok, etiket, yaz, alfaRenk, top, yorunge, yerCizgisi, olcuDusey } from "../anim/teknikCizim.js";
import { taraliBlok } from "./targetShotGame.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";

// ---------- Fizik ----------
export const yA = (s, t) => s.H - s.vA * t - 5 * t * t;
export const yB = (s, t) => Math.max(s.vB * Math.max(t, 0) - 5 * Math.max(t, 0) ** 2, 0);
/** B atıldıktan sonra geçen süre. */
export const karsilasma = (s) => { const g = s.gec ?? 0; return (s.H - s.vA * g - 5 * g * g) / (s.vA + 10 * g + s.vB); };
export const yer = (s) => yB(s, karsilasma(s));

const YER = 356, PX = 5.3, Y = (m) => YER - PX * m, XA = 262, XB = 300, TX = 410, TP = 66, sureT = (t) => 1 + 0.8 * t;
/** t: B'nin saati (gec varsa A daha önce bırakılmıştır). */
function sahne(ctx, w, s, t, { hiz = true, vB = s.vB } = {}) {
  const g = s.gec ?? 0, S = { ...s, vB }, a = Math.max(yA(s, t + g), 0), b = yB(S, t);
  yerCizgisi(ctx, 14, 626, YER); for (let m = 10; m <= 50; m += 10) { kalem(ctx, [[118, Y(m)], [126, Y(m)]], TC.soluk, 1.4); yaz(ctx, String(m), 110, Y(m), { capa: "trailing", renk: TC.soluk }); } kalem(ctx, [[126, YER], [126, Y(50)]], TC.soluk, 1.4); yaz(ctx, "m", 142, Y(50), { renk: TC.soluk });
  taraliBlok(ctx, 138, Y(s.H) + 8, 76, YER - Y(s.H) - 8); yorunge(ctx, [], [[XA, Y(s.H)], [XA, Y(a)]], TC.konum); yorunge(ctx, [], [[XB, YER], [XB, Y(b)]], TC.hiz);
  top(ctx, XA, Y(a) - 2, 9); top(ctx, XB, Y(b) - 2, 9); yaz(ctx, "A", XA - 24, Y(a), { ag: 700, renk: TC.konum, capa: "center" }); yaz(ctx, "B", XB + 22, Y(b) - (b < 2 ? 8 : 0), { ag: 700, renk: TC.hiz, capa: "center" });
  if (hiz) { if (s.vA) ok(ctx, XA, Y(a), XA, Y(a) + 2.2 * s.vA, TC.konum, 3.6); if (vB) ok(ctx, XB, Y(b), XB, Y(b) - 2.2 * vB, TC.hiz, 3.6); }
  return [(XA + XB) / 2, (Y(a) + Y(b)) / 2, a - b];
}
const bilgi = (ctx, s, n = 0) => { [[`*h* = ${nb(s.H, "m")}`, TC.cizgi], [s.vA ? `A: ${nb(s.vA, "m/s")} aşağı` : "A: bırakılıyor", TC.konum], ...(n === 1 ? [] : [[`B: ${nb(s.vB, "m/s")} yukarı`, TC.hiz]])].forEach(([m, r], i) => etiket(ctx, m, 440, 84 + 30 * i, r, "leading")); };
function saat(ctx, q, o, t) { kalem(ctx, [[TX, 236], [TX + 3 * TP, 236]], TC.cizgi, 2.4); for (let i = 0; i <= 6; i++) kalem(ctx, [[TX + i * TP / 2, 229], [TX + i * TP / 2, 243]], TC.cizgi, 1.6); for (const i of [0, 1, 2, 3]) yaz(ctx, String(i), TX + i * TP, 260, { capa: "center" }); const x = TX + TP * q; if (o.hazir) tutamak(ctx, x, 236, o.nefes, TC.ivme); else kalem(ctx, [[TX, 236], [TX + TP * t, 236]], TC.ivme, 5); ok(ctx, x, 204, x, 226, TC.ivme, 3.4); etiket(ctx, `*t* = ${nb(q, "s")}`, Math.min(Math.max(x, 440), 580), 190, TC.ivme); }
const an = (b) => ({ kart: [384, 278, 242], ilk: () => 0.5, surukle: (y, px) => adimla((px - TX) / TP, 0.05, 0.1, 3), sure: (y) => otur(y, karsilasma(y.s), sureT(y.q), 0.051), iyi: (y) => Math.abs(y.q - karsilasma(y.s)) <= 0.051,
  fark: (y) => (y.q > karsilasma(y.s) ? "Geç: toplar birbirini geçti" : "Erken: daha karşılaşmadılar"), dugme: "BIRAK", basari: "Tam o anda karşılaştılar!",
  sahne(ctx, w, y, u, o) { const t = o.hazir ? 0 : y.q * Math.min(u / sureT(y.q), 1); const r = sahne(ctx, w, y.s, t, { hiz: o.hazir }); bilgi(ctx, y.s); saat(ctx, y.q, o, t); return r; },
  okuma: (y, bt) => { const g = y.s.gec ?? 0; return [{ ad: "Süre *t*", deger: say(y.q), birim: "s" }, { ad: "A'nın yüksekliği", deger: bt ? say(Math.max(yA(y.s, y.q + g), 0)) : "?", birim: "m" }, { ad: "B'nin yüksekliği", deger: bt ? say(yB(y.s, y.q)) : "?", birim: "m" }]; }, ...b });
const d = (H, vA, vB, gec) => ({ H, vA, vB, gec });
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Karşılaşma", formuller: ["A: *y* = *h* − *v*_A·*t* − ½·*g*·*t*²".replace("_A", "ₐ"), "B: *y* = *v*₀·*t* − ½·*g*·*t*²", "Karşılaşınca iki *y* eşittir."],
  bolumler: [
    an({ ad: "Ne zaman?", sayilar: [d(40, 0, 20), d(30, 0, 20), d(45, 5, 25), d(20, 0, 20), d(40, 10, 30)], gorev: "Toplar hangi anda karşılaşır? Saati ayarla.",
      ipucu: (s) => ["½·*g*·*t*² sadeleşir", s.vA ? "*h* = (*v*ₐ + *v*₀)·*t*" : "*h* = *v*₀·*t*", `${say(s.H)} = ${say(s.vA + s.vB)}·*t*`], cozum: (s) => `*t* = ${say(s.H)} / ${s.vA ? `(${say(s.vA)} + ${say(s.vB)})` : say(s.vB)} = ${nb(karsilasma(s), "s")}` }),
    { ad: "Nerede?", sayilar: [d(40, 0, 20), d(45, 0, 30), d(20, 0, 20), d(30, 0, 15), d(40, 10, 30)], gorev: "Toplar hangi yükseklikte karşılaşır? Bayrağı sürükle.", dugme: "BIRAK", basari: "Tam bayrakta karşılaştılar!", kart: [384, 222, 242],
      ipucu: (s) => [`Önce süre: *t* = ${nb(karsilasma(s), "s")}`, "*y* = *v*₀·*t* − 5·*t*²", `*y* = ${say(s.vB)}·${say(karsilasma(s))} − 5·${say(karsilasma(s))}²`], cozum: (s) => `*t* = ${nb(karsilasma(s), "s")},  *y* = ${say(s.vB * karsilasma(s))} − ${say(5 * karsilasma(s) ** 2)} = ${nb(yer(s), "m")}`,
      ilk: () => 5, surukle: (y, px, py) => adimla((YER - py) / PX, 0.25, 0, y.s.H), sure: (y) => otur(y, yer(y.s), sureT(karsilasma(y.s)), 0.51), iyi: (y) => Math.abs(y.q - yer(y.s)) <= 0.51, fark: (y) => `Bayrak ${nb(Math.abs(y.q - yer(y.s)), "m")} ${y.q > yer(y.s) ? "yukarıda" : "aşağıda"} kaldı`,
      sahne(ctx, w, y, u, o) { const T = karsilasma(y.s), t = o.hazir ? 0 : T * Math.min(u / sureT(T), 1), r = sahne(ctx, w, y.s, t, { hiz: o.hazir }), f = Y(y.q); bilgi(ctx, y.s); kalem(ctx, [[126, f], [350, f]], TC.ivme, 2, { kesik: [7, 5] }); if (o.hazir) tutamak(ctx, 350, f, o.nefes, TC.ivme); etiket(ctx, nb(y.q, "m"), 370, f, TC.ivme, "leading"); return r; },
      okuma: (y, b) => [{ ad: "Bayrak", deger: say(y.q), birim: "m" }, { ad: "Karşılaşma anı", deger: b ? say(karsilasma(y.s)) : "?", birim: "s" }, { ad: "Karşılaşma yeri", deger: b ? say(yer(y.s)) : "?", birim: "m" }] },
    { ad: "Hangi hızla?", sayilar: [{ ...d(40, 0, 20), t: 2 }, { ...d(30, 0, 30), t: 1 }, { ...d(45, 0, 30), t: 1.5 }, { ...d(50, 5, 20), t: 2 }, { ...d(20, 0, 25), t: 0.8 }], gorev: (s) => `${nb(s.t, "s")} sonra karşılaşsınlar: B'nin hız okunu çek.`, dugme: "BIRAK", basari: "Tam zamanında karşılaştılar!", kart: [384, 222, 242],
      ipucu: (s) => [s.vA ? "*h* = (*v*ₐ + *v*₀)·*t*" : "*h* = *v*₀·*t*", `${say(s.H)} = ${s.vA ? `(${say(s.vA)} + *v*₀)` : "*v*₀"}·${say(s.t)}`], cozum: (s) => `*v*₀ = ${say(s.H)} / ${say(s.t)}${s.vA ? ` − ${say(s.vA)}` : ""} = ${nb(s.vB, "m/s")}`,
      ilk: () => 10, surukle: (y, px, py) => adimla((YER - py) / 4, 0.5, 2, 45), sure: (y) => otur(y, y.s.vB, sureT(y.s.t), 0.51), iyi: (y) => Math.abs(y.q - y.s.vB) <= 0.51, fark: (y) => (y.q > y.s.vB ? "Hızlı: önce karşılaştılar" : "Yavaş: daha karşılaşmadılar"),
      sahne(ctx, w, y, u, o) { const t = o.hazir ? 0 : y.s.t * Math.min(u / sureT(y.s.t), 1), r = sahne(ctx, w, y.s, t, { hiz: false, vB: y.q }); bilgi(ctx, y.s, 1); if (o.hazir) { ok(ctx, XB, YER, XB, YER - 4 * y.q, TC.hiz, 4.4); tutamak(ctx, XB, YER - 4 * y.q, o.nefes, TC.hiz); } etiket(ctx, `*v*₀ = ${nb(y.q, "m/s")}`, 440, 144, TC.hiz, "leading"); etiket(ctx, `*t* = ${nb(o.hazir ? y.s.t : t, "s")}`, 440, 176, TC.ivme, "leading"); return r; },
      okuma: (y, b) => [{ ad: "B'nin ilk hızı", deger: say(y.q), birim: "m/s" }, { ad: "A'nın yüksekliği", deger: b ? say(yA(y.s, y.s.t)) : "?", birim: "m" }, { ad: "B'nin yüksekliği", deger: b ? say(yB({ vB: y.q }, y.s.t)) : "?", birim: "m" }] },
    an({ ad: "Geç atılan", sayilar: [d(35, 0, 20, 1), d(45, 0, 30, 1), d(50, 0, 20, 1), d(35, 0, 10, 1)], gorev: "B, 1 s sonra atılıyor. Atıldıktan kaç saniye sonra?", kart: [384, 278, 242],
      ipucu: (s) => ["1 s'de A: 5 m, 10 m/s", `Kalan ara: ${nb(s.H - 5, "m")}`, `${say(s.H - 5)} = (10 + ${say(s.vB)})·*t*`], cozum: (s) => `*t* = (${say(s.H)} − 5) / (10 + ${say(s.vB)}) = ${nb(karsilasma(s), "s")}` }),
  ],
});
