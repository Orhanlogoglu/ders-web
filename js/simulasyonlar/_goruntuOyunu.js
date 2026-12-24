// Küresel ayna ve mercek oyunlarının ortak bölümleri (11. sınıf Optik, 2026-12-24). Fizik: sahneler/_goruntu.js `goruntu`.
import { TC, etiket, olcuYatay, kutu, alfaRenk, kalem } from "../anim/teknikCizim.js";
import { tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { eleman, ozelIsin, goruntuOku, goruntu } from "../sahneler/_goruntu.js";
import { cisimOku } from "../sahneler/_optik.js";
const Y = 215, HB = 105, YO = 350, SURE = 1.6, KART = [20, 62, 262];
const sinir = (D) => [10, 630, 64, 335];
const D_ = (tur, x, s, f) => ({ tur, x, y: Y, s, f, H: HB });
const paralelTepe = (ctx, D, d, h, g, u, S) => { ozelIsin(ctx, D, d, h, "paralel", g, u, TC.konum, S); ozelIsin(ctx, D, d, h, "tepe", g, u, TC.ivme, S); };
const akis = (u, o) => (o.hazir ? 0 : o.bitti ? 1 : Math.min(u / SURE, 1));
/** Perdeyi görüntünün oluştuğu yere koyma: q = di. sayilar: {f, d}. */
export function perde(tur, { x, s, h }, sayilar) {
  const yon = tur === "ayna" ? -1 : 1, coz = (t) => goruntu(t.f, t.d).di;
  return { ad: "Perde", sayilar, gorev: "Net görüntü perdeye düşsün: perdeyi yerleştir.", dugme: "IŞIĞI AÇ", basari: "Görüntü net!", kart: tur === "ayna" ? KART : [350, 62, 276],
    ipucu: (t) => ["1/*f* = 1/*d*ₒ + 1/*d*ᵢ", `1/*d*ᵢ = 1/${say(t.f)} − 1/${say(t.d)}`], cozum: (t) => `1/*d*ᵢ = 1/${say(t.f)} − 1/${say(t.d)} = 1/${say(coz(t))},  *d*ᵢ = ${nb(coz(t), "cm")}`, ilk: (t) => (Math.abs(coz(t) - 24) < 3 ? 40 : 24),
    surukle: (y, px) => adimla(yon * (px - x) / s, 0.5, 6, Math.floor((tur === "ayna" ? x - 14 : 626 - x) / s)), sure: (y) => otur(y, coz(y.s), SURE, 0.8), iyi: (y) => Math.abs(y.q - coz(y.s)) <= 0.8, fark: (y) => (y.q > coz(y.s) ? "Bulanık: perde fazla uzakta" : "Bulanık: perde fazla yakında"),
    sahne(ctx, w, y, u, o) {
      const t = y.s, D = D_(tur, x, s, t.f), X = x + yon * y.q * s, xo = x - t.d * s, S = yon > 0 ? [10, X, 64, 335] : [X, 630, 64, 335]; eleman(ctx, D, 12, 628, false); etiket(ctx, `*f* = ${nb(t.f, "cm")}`, x + (yon > 0 ? 0 : -34), 88, TC.cizgi, yon > 0 ? "center" : "trailing");
      cisimOku(ctx, xo, Y, Y - h); kutu(ctx, X - 3, Y - 8, 6, 116, { r: 1, dolgu: alfaRenk(TC.cizgi, 0.3) }); if (!o.hazir) paralelTepe(ctx, D, t.d, h, akis(u, o), 0, S);
      if (o.bitti && !o.iyi) { const y1 = Y - h + h / t.f * y.q, y2 = Y + h / t.d * y.q; kalem(ctx, [[X, Math.min(y1, 330)], [X, Math.min(y2, 330)]], TC.hiz, 9); } if (o.iyi) goruntuOku(ctx, D, t.d, h);
      olcuYatay(ctx, 136, xo, x, TC.soluk); etiket(ctx, `*d*ₒ = ${nb(t.d, "cm")}`, (xo + x) / 2, 158, TC.soluk); olcuYatay(ctx, YO, Math.min(x, X), Math.max(x, X), TC.hiz); etiket(ctx, `*d*ᵢ = ${nb(y.q, "cm")}`, (x + X) / 2, YO + 22, TC.hiz); if (o.hazir) tutamak(ctx, X, Y + 50, o.nefes, TC.hiz); return [X, Y + 40];
    },
    okuma: (y, b) => [{ ad: "Cisim uzaklığı *d*ₒ", deger: say(y.s.d), birim: "cm" }, { ad: "Perde uzaklığı *d*ᵢ", deger: say(y.q), birim: "cm" }, { ad: "Görüntü boyu / cisim boyu", deger: b && Math.abs(y.q - coz(y.s)) < 1e-6 ? say(y.q / y.s.d) : "?", birim: "" }] };
}
/** Cismi yerleştirme: istenen boy oranı. tip: "gercek" (ters, k kat), "sanal" (düz, k kat), "kucuk" (f < 0; boy 1/k). sayilar: {f (büyüklük), k}. */
export function yerlestir(tur, tip, { x, s, h, ad, gorev, kart = KART }, sayilar) {
  const F = (t) => (tip === "kucuk" ? -t.f : t.f), coz = (t) => (tip === "gercek" ? t.f * (1 + 1 / t.k) : tip === "sanal" ? t.f * (1 - 1 / t.k) : t.f * (t.k - 1)), oran = (t) => (tip === "kucuk" ? `1/${say(t.k)}` : say(t.k));
  const ip = { gercek: (t) => [`Gerçek: *d*ᵢ = ${say(t.k)}·*d*ₒ`, `1/${say(t.f)} = 1/*d*ₒ + 1/(${say(t.k)}·*d*ₒ)`], sanal: (t) => [`Sanal: *d*ᵢ = −${say(t.k)}·*d*ₒ`, `1/${say(t.f)} = 1/*d*ₒ − 1/(${say(t.k)}·*d*ₒ)`], kucuk: (t) => [`*f* eksi alınır, *d*ᵢ = −*d*ₒ/${say(t.k)}`, `−1/${say(t.f)} = 1/*d*ₒ − ${say(t.k)}/*d*ₒ`] }[tip];
  return { ad, sayilar, gorev: (t) => gorev(oran(t)), dugme: "BAK", basari: "Tam istenen görüntü!", kart, ipucu: ip,
    cozum: (t) => (tip === "gercek" ? `*d*ₒ = ${say(t.f)}·(1 + 1/${say(t.k)}) = ${nb(coz(t), "cm")},  *d*ᵢ = ${nb(coz(t) * t.k, "cm")}` : tip === "sanal" ? `*d*ₒ = ${say(t.f)}·(1 − 1/${say(t.k)}) = ${nb(coz(t), "cm")},  *d*ᵢ = −${nb(coz(t) * t.k, "cm")}` : `*d*ₒ = ${say(t.f)}·(${say(t.k)} − 1) = ${nb(coz(t), "cm")},  *d*ᵢ = −${nb(coz(t) / t.k, "cm")}`),
    ilk: (t) => (Math.abs(coz(t) - 25) < 2 ? 32 : tip === "sanal" ? 3 : 25), surukle: (y, px) => adimla((x - px) / s, 0.5, 2, Math.floor((x - 24) / s)), sure: (y) => otur(y, coz(y.s), SURE, 0.55), iyi: (y) => Math.abs(y.q - coz(y.s)) <= 0.55,
    fark: (y) => { const G = goruntu(F(y.s), y.q); return !isFinite(G.di) ? "Cisim F'de: görüntü yok" : `${G.di < 0 ? "Düz" : "Ters"}, boyu cismin ${say(Math.abs(G.m), 1)} katı`; },
    sahne(ctx, w, y, u, o) {
      const t = y.s, D = D_(tur, x, s, F(t)), xo = x - y.q * s, G = goruntu(D.f, y.q), g = akis(u, o); eleman(ctx, D, 12, 628, false); etiket(ctx, `*f* = ${nb(F(t), "cm")}`, x, 88, TC.cizgi); cisimOku(ctx, xo, Y, Y - h);
      if (!o.hazir) paralelTepe(ctx, D, y.q, h, Math.min(g * 1.4, 1), G.di < 0 ? Math.max(g * 3 - 2, 0) : 0, sinir(D)); if (o.bitti && isFinite(G.di) && Math.abs(G.m) * h < 150) goruntuOku(ctx, D, y.q, h);
      olcuYatay(ctx, YO, xo, x, TC.hiz); etiket(ctx, `*d*ₒ = ${nb(y.q, "cm")}`, Math.max((xo + x) / 2, 80), YO + 22, TC.hiz); if (o.hazir) tutamak(ctx, xo, Y - h / 2, o.nefes, TC.konum); const X = x + (tur === "ayna" ? -1 : 1) * G.di * s; return isFinite(X) ? [X, Y - h * G.m / 2] : [xo, Y];
    },
    okuma: (y, b) => { const G = goruntu(F(y.s), y.q); return [{ ad: "Cisim uzaklığı *d*ₒ", deger: say(y.q), birim: "cm" }, { ad: "Görüntü uzaklığı *d*ᵢ", deger: b ? (isFinite(G.di) ? say(G.di, 1) : "yok") : "?", birim: "cm" }, { ad: "Boy oranı", deger: b && isFinite(G.m) ? say(Math.abs(G.m), 2) : "?", birim: "" }]; } };
}
