// "Balondan paket" oyunu (11. sınıf, İki Boyutta Hareket; web'e özel, 2026-12-23): sabit hızla yükselen ya da alçalan gezi balonundan bırakma, düşey ve yatay atış.
// Yukarı +, g = 10. Paketin yere göre ilk hızı = balonun hızı + balona göre atış hızı.
import { TC, kalem, ok, etiket, yaz, bilye, yorunge, yerCizgisi, olcuDusey, kutu, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { balon, yukseklik, ucus } from "../sahneler/_balon.js";

// ---------- Fizik ----------
export const birakmaYuksekligi = (s) => 5 * s.t * s.t - s.u * s.t;
export const gorecelHiz = (s) => (5 * s.t * s.t - s.h) / s.t - s.u;
export const menzil = (s) => s.v * ucus(s.h, s.u);

const YER = 356, PX = 4, Y = (m) => YER - PX * m, sr = (t) => 0.6 + 0.75 * t;
const yon = (v) => (v > 0 ? "yukarı" : "aşağı"), hizYaz = (v) => `${nb(Math.abs(v), "m/s")} ${yon(v)}`;
/** Balon ve paket. xb: balonun x'i (px), v0: yere göre düşey ilk hız. Paket yere varınca durur. */
function olay(ctx, xb, h, u, v0, vx, t, hazir) {
  const T = ucus(h, v0), s = Math.min(t, T), yol = (q) => [xb + PX * vx * q, Y(yukseklik(h, v0, q))], yb = Y(h + u * t); yerCizgisi(ctx, 14, 626, YER);
  if (yb > 145) balon(ctx, xb, Math.min(yb, YER)); else yaz(ctx, "balon yukarıda", xb, 76, { capa: "center", renk: TC.soluk }); if (!hazir) yorunge(ctx, [], Array.from({ length: 41 }, (_, i) => yol(s * i / 40))); const [x, y] = yol(s); bilye(ctx, x, y - (hazir ? 7 : 4), 6); return [x, y];
}
const bilgi = (ctx, x, l) => l.forEach(([m, r], i) => etiket(ctx, m, x, 84 + 31 * i, r, "leading"));
const balonHizi = (ctx, xb, h, u) => { ok(ctx, xb + 38, Y(h) - 40, xb + 38, Y(h) - 40 - 4 * u, TC.ivme, 3.6); };
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Balondan paket", formuller: ["Paketin hızı = balonun hızı + atış hızı", "*y* = *h* + *v*₀·*t* − ½·*g*·*t*²  (yukarı +)", "*x* = *v*ₓ·*t*".replace("*v*ₓ", "*vₓ*")],
  bolumler: [
    { ad: "Bırak", sayilar: [{ u: 10, t: 4 }, { u: 5, t: 3 }, { u: 10, t: 3 }, { u: -5, t: 2 }, { u: 5, t: 2 }], gorev: (s) => `Paket ${nb(s.t, "s")}'de yere varsın: bırakma yüksekliğini ayarla.`, dugme: "BIRAK", basari: "Paket tam zamanında indi!", kart: [350, 226, 276],
      ipucu: (s) => [`Paketin ilk hızı ${hizYaz(s.u)}`, "0 = *h* + *v*₀·*t* − 5·*t*²", `*h* = 5·${say(s.t)}² ${s.u > 0 ? "−" : "+"} ${say(Math.abs(s.u))}·${say(s.t)}`], cozum: (s) => `*h* = ${say(5 * s.t * s.t)} ${s.u > 0 ? "−" : "+"} ${say(Math.abs(s.u) * s.t)} = ${nb(birakmaYuksekligi(s), "m")}`,
      ilk: (s) => (birakmaYuksekligi(s) > 25 ? 12 : 48), surukle: (y, px, py) => adimla((YER - py) / PX, 0.5, 5, 50), sure: (y) => { otur(y, birakmaYuksekligi(y.s), 1, 0.51); return sr(ucus(y.q, y.s.u)); }, iyi: (y) => Math.abs(y.q - birakmaYuksekligi(y.s)) <= 0.51, fark: (y) => `${nb(ucus(y.q, y.s.u), "s")}'de indi: ${y.q > birakmaYuksekligi(y.s) ? "yüksek" : "alçak"}`,
      sahne(ctx, w, y, u, o) { const T = ucus(y.q, y.s.u), t = o.hazir ? 0 : T * Math.min(u / sr(T), 1), r = olay(ctx, 200, y.q, y.s.u, y.s.u, 0, t, o.hazir); if (o.hazir) { balonHizi(ctx, 200, y.q, y.s.u); tutamak(ctx, 200, Y(y.q) - 7, 2 + o.nefes, TC.konum); } olcuDusey(ctx, 120, Y(y.q), YER, TC.konum); etiket(ctx, nb(y.q, "m", 1), 108, Y(y.q / 2), TC.konum, "trailing"); bilgi(ctx, 350, [[`balon: ${hizYaz(y.s.u)}`, TC.ivme], [`istenen süre: ${nb(y.s.t, "s")}`, TC.cizgi], ...(o.hazir ? [] : [[`*t* = ${nb(t, "s")}`, TC.konum]])]); return r; },
      okuma: (y, b) => [{ ad: "Yükseklik *h*", deger: say(y.q, 1), birim: "m" }, { ad: "Tepe yüksekliği", deger: b ? say(y.q + Math.max(y.s.u, 0) ** 2 / 20) : "?", birim: "m" }, { ad: "Yere varma süresi", deger: b ? say(ucus(y.q, y.s.u)) : "?", birim: "s" }] },
    { ad: "Düşey at", sayilar: [{ h: 40, u: 10, t: 2 }, { h: 40, u: 5, t: 4 }, { h: 15, u: 5, t: 3 }, { h: 30, u: 5, t: 2 }, { h: 45, u: 10, t: 2.5 }], gorev: (s) => `${nb(s.t, "s")}'de yere varsın: atış okunu yukarı ya da aşağı çek.`, dugme: "AT", basari: "Paket tam zamanında indi!", kart: [350, 226, 276],
      ipucu: (s) => [`0 = ${s.h} + *v*₀·${say(s.t)} − ${say(5 * s.t * s.t)}`, `Yere göre *v*₀ = ${nb(gorecelHiz(s) + s.u, "m/s")}`, "Balonun hızını çıkar"], cozum: (s) => `yere göre ${nb(gorecelHiz(s) + s.u, "m/s")};  balona göre ${say(gorecelHiz(s) + s.u)} − ${say(s.u)} = ${nb(gorecelHiz(s), "m/s")}`,
      ilk: (s) => (gorecelHiz(s) > 0 ? -5 : 5), surukle: (y, px, py) => adimla((Y(y.s.h) - 7 - py) / 4, 0.5, -30, 15), sure: (y) => { otur(y, gorecelHiz(y.s), 1, 0.51); return sr(ucus(y.s.h, y.q + y.s.u)); }, iyi: (y) => Math.abs(y.q - gorecelHiz(y.s)) <= 0.51, fark: (y) => `${nb(ucus(y.s.h, y.q + y.s.u), "s")}'de indi`,
      sahne(ctx, w, y, u, o) { const s = y.s, v = y.q + s.u, T = ucus(s.h, v), t = o.hazir ? 0 : T * Math.min(u / sr(T), 1), r = olay(ctx, 200, s.h, s.u, v, 0, t, o.hazir), y0 = Y(s.h) - 7; if (o.hazir) { balonHizi(ctx, 200, s.h, s.u); if (y.q) ok(ctx, 200, y0, 200, y0 - 4 * y.q, TC.hiz, 4.4); tutamak(ctx, 200, y0 - 4 * y.q, o.nefes, TC.hiz); } olcuDusey(ctx, 120, Y(s.h), YER, TC.konum); etiket(ctx, nb(s.h, "m"), 108, Y(s.h / 2), TC.konum, "trailing"); bilgi(ctx, 350, [[`balon: ${hizYaz(s.u)}`, TC.ivme], [`atış: ${y.q ? hizYaz(y.q) : "0"}`, TC.hiz], [o.hazir ? `istenen süre: ${nb(s.t, "s")}` : `*t* = ${nb(t, "s")}`, TC.cizgi]]); return r; },
      okuma: (y, b) => [{ ad: "Balona göre hız", deger: say(y.q, 1), birim: "m/s" }, { ad: "Yere göre hız", deger: b ? say(y.q + y.s.u, 1) : "?", birim: "m/s" }, { ad: "Yere varma süresi", deger: b ? say(ucus(y.s.h, y.q + y.s.u)) : "?", birim: "s" }] },
    { ad: "Yatay at", sayilar: [{ h: 40, u: 10, v: 15 }, { h: 15, u: 10, v: 20 }, { h: 30, u: 5, v: 20 }, { h: 30, u: -5, v: 25 }, { h: 10, u: -5, v: 40 }], gorev: "Paket sepete düşsün: sepeti doğru yere sürükle.", dugme: "AT", basari: "Paket sepete düştü!", kart: [350, 178, 276],
      ipucu: (s) => [`Düşey ilk hız: ${hizYaz(s.u)}`, `0 = ${s.h} ${s.u > 0 ? "+" : "−"} ${say(Math.abs(s.u))}·*t* − 5·*t*²`, `*t* = ${nb(ucus(s.h, s.u), "s")},  *x* = *vₓ*·*t*`], cozum: (s) => `*t* = ${nb(ucus(s.h, s.u), "s")},  *x* = ${s.v}·${say(ucus(s.h, s.u))} = ${nb(menzil(s), "m")}`,
      ilk: (s) => (menzil(s) > 50 ? 25 : 75), surukle: (y, px) => adimla((px - 120) / PX, 1, 5, 120), sure: (y) => otur(y, menzil(y.s), sr(ucus(y.s.h, y.s.u)), 2.1), iyi: (y) => Math.abs(y.q - menzil(y.s)) <= 2.1, fark: (y) => `Paket ${nb(Math.abs(menzil(y.s) - y.q), "m")} ${menzil(y.s) > y.q ? "öteye" : "beriye"} düştü`,
      sahne(ctx, w, y, u, o) { const s = y.s, T = ucus(s.h, s.u), t = o.hazir ? 0 : T * Math.min(u / sr(T), 1), X = 120 + PX * y.q; kutu(ctx, X - 15, YER - 18, 30, 18, { renk: TC.konum, dolgu: alfaRenk(TC.konum, 0.3), r: 3 }); const r = olay(ctx, 120, s.h, s.u, s.u, s.v, t, o.hazir); if (o.hazir) { balonHizi(ctx, 120, s.h, s.u); ok(ctx, 120, Y(s.h) - 7, 120 + 3 * s.v, Y(s.h) - 7, TC.hiz, 4); tutamak(ctx, X, YER - 9, 4 + o.nefes, TC.konum); } olcuDusey(ctx, 72, Y(s.h), YER, TC.cizgi); etiket(ctx, nb(s.h, "m"), 64, Y(s.h / 2), TC.cizgi, "trailing"); etiket(ctx, `*x* = ${nb(y.q, "m")}`, Math.min(X, 560), YER - 42, TC.konum); bilgi(ctx, 350, [[`balon: ${hizYaz(s.u)}`, TC.ivme], [`atış: ${nb(s.v, "m/s")} yatay`, TC.hiz], ...(o.hazir ? [] : [[`*t* = ${nb(t, "s")}`, TC.cizgi]])]); return r; },
      okuma: (y, b) => [{ ad: "Sepetin yeri *x*", deger: say(y.q), birim: "m" }, { ad: "Uçuş süresi", deger: b ? say(ucus(y.s.h, y.s.u)) : "?", birim: "s" }, { ad: "Paketin düştüğü yer", deger: b ? say(menzil(y.s)) : "?", birim: "m" }] },
  ],
});
