// "Yumuşak iniş" oyunu (11. sınıf, Limit Hız; web'e özel, 2026-12-23): limit hızı hesapla, kütleyle karşılaştır, paraşütü seç, doğru yükseklikte aç.
// Fₕ = k·A·v² (k·A birlikte, kg/m); g = 10 m/s². Dördüncü bölümde paraşütün açılma süresi önemsenmez.
import { TC, tebesirCiz, tebesir, kalem, ok, etiket, yaz, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

const G = 10;
// ---------- Fizik ----------
export const limit = (m, ka) => Math.sqrt(m * G / ka);
/** v0 hızıyla inerken hava direnciyle hız (kapalı biçim). */
export function hizi(t, vl, v0 = 0) { const q = Math.tanh(G * t / vl); return vl * (v0 + vl * q) / (vl + v0 * q); }
export const inisSuresi = (H, h) => (H - h) / 50 + h / 5;
export const acma = (H, T) => (50 * T - H) / 9; // (H−h)/50 + h/5 = T → h = (50T − H)/9

// ---------- Çizim ----------
const GR = { x0: 350, x1: 596, y0: 350, y1: 104 };
function bulutlar(ctx, akis) {
  for (const [x, y, r] of [[60, 0, 16], [210, 130, 13], [110, 250, 15], [250, 330, 12]]) { const Y = 60 + ((((y - akis) % 400) + 400) % 400) * 0.75; if (Y > 345) continue; ctx.beginPath(); ctx.arc(x, Y, r, Math.PI, 0); ctx.arc(x + r * 1.5, Y, r * 0.7, Math.PI * 1.2, 0); ctx.closePath(); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.22), 1.2); }
}
/** Paraşütçü; gen: kanopi yarı genişliği (0: kapalı). */
function insan(ctx, x, y, gen) {
  const k = (n, c = 5) => kalem(ctx, n, TC.cisim, c);
  if (gen) {
    const Y = y - 74, yk = Math.min(gen * 0.75, 62);
    ctx.beginPath(); ctx.ellipse(x, Y, gen, yk, 0, Math.PI, 0); for (let i = 3; i >= 0; i--) { const a = x - gen + gen * i / 2; ctx.quadraticCurveTo(a + gen / 4, Y - 9, a, Y); }
    ctx.closePath(); ctx.fillStyle = alfaRenk(TC.konum, 0.22); ctx.fill(); tebesirCiz(ctx, TC.konum, 2.4);
    for (const q of [-1, -0.5, 0, 0.5, 1]) kalem(ctx, [[x + q * gen, Y], [x, y - 14]], alfaRenk(TC.cizgi, 0.7), 1.1);
    ctx.beginPath(); ctx.arc(x, y - 16, 6, 0, 7); ctx.fillStyle = TC.cisim; ctx.fill(); k([[x, y - 10], [x, y + 10]], 8); k([[x, y + 8], [x - 4, y + 24]]); k([[x, y + 8], [x + 4, y + 24]]); k([[x, y - 6], [x - 9, y - 16]], 4); k([[x, y - 6], [x + 9, y - 16]], 4);
  } else { ctx.beginPath(); ctx.arc(x + 20, y - 4, 6, 0, 7); ctx.fillStyle = TC.cisim; ctx.fill(); k([[x + 13, y - 2], [x - 10, y]], 9); k([[x - 10, y], [x - 28, y - 7]]); k([[x - 10, y + 1], [x - 27, y + 3]]); k([[x + 8, y], [x + 16, y + 12]], 4); k([[x + 6, y - 3], [x + 14, y - 14]], 4); }
}
function kuvvetler(ctx, x, y, oran, ustPay = 34) {
  ok(ctx, x, y + 28, x, y + 82, TC.kuvvet, 4); etiket(ctx, "*m*·*g*", x + 12, y + 70, TC.kuvvet, "leading");
  if (oran > 0.04) { const L = Math.min(54 * oran, 86); ok(ctx, x, y - ustPay, x, y - ustPay - L, TC.kuvvet, 4); etiket(ctx, "*F*ₕ", x + 12, y - ustPay - L / 2, TC.kuvvet, "leading"); }
}
const vust = (v) => [10, 20, 40, 60, 80].find((q) => q >= v * 1.15) ?? 100;
function grafik(ctx, tm, vm) {
  const px = (t) => GR.x0 + (GR.x1 - GR.x0) * t / tm, py = (v) => GR.y0 + (GR.y1 - GR.y0) * v / vm;
  for (let i = 1; i <= 4; i++) { kalem(ctx, [[GR.x0, py(vm * i / 4)], [GR.x1, py(vm * i / 4)]], alfaRenk(TC.cizgi, 0.18), 1); if (i % 2 === 0) yaz(ctx, say(vm * i / 4), GR.x0 - 8, py(vm * i / 4), { renk: TC.cizgi, capa: "trailing" }); }
  ok(ctx, GR.x0, GR.y0, GR.x0, GR.y1 - 12, TC.cizgi, 2); ok(ctx, GR.x0, GR.y0, GR.x1 + 16, GR.y0, TC.cizgi, 2);
  yaz(ctx, "*v* (m/s)", GR.x0 + 12, GR.y1 - 14, { ag: 700, renk: TC.hiz }); yaz(ctx, "*t*", GR.x1 + 14, GR.y0 + 16, { ag: 700, renk: TC.cizgi, capa: "trailing" });
  return { px, py };
}
function egri(ctx, e, f, tm, renk, kal = 3.2, kesik) { if (!(tm > 0)) return; kalem(ctx, Array.from({ length: 61 }, (_, i) => [e.px(tm * i / 60), e.py(f(tm * i / 60))]), renk, kal, kesik ? { kesik } : {}); }
/** Grafikte sürüklenen tahmin çizgisi (bölüm 1–2). */
function tahminCizgisi(ctx, e, y, o) {
  const Y = e.py(y.q); kalem(ctx, [[GR.x0, Y], [GR.x1, Y]], TC.konum, 2.2, { kesik: [8, 6] });
  if (o.hazir) { tutamak(ctx, GR.x1 - 20, Y, o.nefes, TC.konum); for (const k of [-1, 1]) ok(ctx, GR.x1 + 14, Y + k * 5, GR.x1 + 14, Y + k * 24, alfaRenk(TC.konum, 0.75), 2); }
  etiket(ctx, nb(y.q, "m/s"), GR.x0 + 160, Y - 17, TC.konum);
}
const grafiktenHiz = (py, vm) => adimla((GR.y0 - py) / (GR.y0 - GR.y1) * vm, 1, 1, vm);
const OYNAT = 4.2; // her düşüş bu kadar saniyede canlandırılır

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Yumuşak iniş", formuller: ["*F*ₕ = *k*·*A*·*v*²", "*m*·*g* = *k*·*A*·*v*ₗᵢₘ²"],
  bolumler: [
    { ad: "Limit hız", sayilar: [{ m: 80, ka: 0.32 }, { m: 60, ka: 1.5 }, { m: 50, ka: 0.8 }, { m: 45, ka: 0.5 }, { m: 90, ka: 0.25 }],
      gorev: "Limit hızı hesapla, sarı çizgiyi oraya sürükle.", dugme: "ATLA", basari: "Limit hızı buldun!", kart: [24, 98, 274],
      ipucu: (s) => ["Limit hızda *F*ₕ = *m*·*g*", `${say(s.ka)}·*v*² = ${say(s.m * G)}`, `*v*² = ${say(s.m * G / s.ka)}`], cozum: (s) => `*v*² = ${say(s.m * G)} / ${say(s.ka)} = ${say(s.m * G / s.ka)},  *v* = ${nb(limit(s.m, s.ka), "m/s")}`,
      ilk: () => 8, surukle: (y, px, py) => grafiktenHiz(py, vust(limit(y.s.m, y.s.ka))), sure: () => OYNAT, iyi: (y) => Math.abs(y.q - limit(y.s.m, y.s.ka)) <= 1.01, fark: (y) => `Limit hız ${nb(limit(y.s.m, y.s.ka), "m/s")} oldu`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, vl = limit(s.m, s.ka), tm = 3.2 * vl / G, t = tm * u / OYNAT, v = hizi(t, vl), e = grafik(ctx, tm, vust(vl));
        bulutlar(ctx, vl * vl / G * Math.log(Math.cosh(G * t / vl)) * 3); insan(ctx, 150, 210, 0); kuvvetler(ctx, 150, 210, (v / vl) ** 2, 22);
        etiket(ctx, `*m* = ${nb(s.m, "kg")},  *k*·*A* = ${nb(s.ka, "kg/m")}`, 24, 78, TC.cizgi, "leading"); tahminCizgisi(ctx, e, y, o); egri(ctx, e, (q) => hizi(q, vl), t, TC.hiz);
        return [e.px(tm), e.py(vl)];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "kg" }, { ad: "*k*·*A*", deger: say(y.s.ka), birim: "kg/m" }, { ad: "Limit hız", deger: b ? say(limit(y.s.m, y.s.ka)) : "?", birim: "m/s" }] },
    { ad: "Kütle", sayilar: [{ v: 20, n: 4 }, { v: 10, n: 9 }, { v: 30, n: 4 }, { v: 15, n: 4 }, { v: 20, n: 9 }],
      gorev: (s) => `Aynı boyda ama ${s.n} kat ağır top: limit hızı ne olur?`, dugme: "BIRAK", basari: "Doğru hesap!", kart: [24, 98, 274],
      ipucu: (s) => ["*k*·*A* iki topta da aynı", "*v*ₗᵢₘ² kütleyle doğru orantılı", `Kütle ${s.n} kat → *v*² de ${s.n} kat`], cozum: (s) => `*v*² ${s.n} kat → *v* ${Math.sqrt(s.n)} kat:  ${Math.sqrt(s.n)}·${s.v} = ${nb(Math.sqrt(s.n) * s.v, "m/s")}`,
      ilk: (s) => s.v, surukle: (y, px, py) => grafiktenHiz(py, vust(Math.sqrt(y.s.n) * y.s.v)), sure: () => OYNAT, iyi: (y) => Math.abs(y.q - Math.sqrt(y.s.n) * y.s.v) <= 1.01, fark: (y) => `Limit hız ${nb(Math.sqrt(y.s.n) * y.s.v, "m/s")} oldu`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, vl = Math.sqrt(s.n) * s.v, tm = 3.2 * vl / G, t = tm * u / OYNAT, e = grafik(ctx, tm, vust(vl));
        const yol = (V) => V * V / G * Math.log(Math.cosh(G * t / V)), k = 190 / yol2(vl, tm), dolu = (x, V, m, d) => { const Y = 116 + yol(V) * k; ctx.beginPath(); ctx.arc(x, Y, 17, 0, 7); ctx.fillStyle = d ? tebesir(ctx, TC.cisim, "yazi") : TC.kart; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.4); etiket(ctx, m, x + 26, Y, TC.cizgi, "leading"); };
        kalem(ctx, [[80, 116], [80, 320]], alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [4, 5] }); kalem(ctx, [[200, 116], [200, 320]], alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [4, 5] });
        dolu(80, s.v, "*m*", false); dolu(200, vl, `${s.n}*m*`, true); etiket(ctx, `*m* için limit hız ${nb(s.v, "m/s")}`, 24, 78, TC.cizgi, "leading");
        egri(ctx, e, (q) => hizi(q, s.v), o.hazir ? tm : tm, alfaRenk(TC.cizgi, 0.55), 2.2); yaz(ctx, "*m*", GR.x1 - 4, e.py(s.v) + 16, { renk: TC.cizgi, capa: "trailing" });
        tahminCizgisi(ctx, e, y, o); egri(ctx, e, (q) => hizi(q, vl), t, TC.hiz);
        return [e.px(tm), e.py(vl)];
      },
      okuma: (y, b) => [{ ad: "*m* için *v*ₗᵢₘ", deger: say(y.s.v), birim: "m/s" }, { ad: "Kütle oranı", deger: String(y.s.n), birim: "" }, { ad: "Yeni limit hız", deger: b ? say(Math.sqrt(y.s.n) * y.s.v) : "?", birim: "m/s" }] },
    { ad: "Paraşüt", sayilar: [{ m: 80, v: 5 }, { m: 60, v: 5 }, { m: 100, v: 5 }, { m: 40, v: 4 }, { m: 90, v: 6 }],
      gorev: (s) => `${nb(s.v, "m/s")} ile insin: paraşütü kenarından çekip büyüt.`, dugme: "AÇ", basari: "Yumuşak iniş!", kart: [296, 66, 330],
      ipucu: (s) => ["*k*·*A* = *m*·*g* / *v*²", `*m*·*g* = ${nb(s.m * G, "N")}`, `*v*² = ${s.v * s.v}`], cozum: (s) => `*k*·*A* = ${say(s.m * G)} / ${s.v * s.v} = ${nb(s.m * G / (s.v * s.v), "kg/m")}`,
      ilk: () => 8, surukle: (y, px) => adimla((Math.max(px - 160, 20) / 19) ** 2, 1, 2, 50), sure: () => OYNAT, iyi: (y) => Math.abs(y.q - y.s.m * G / (y.s.v ** 2)) <= 1.01,
      fark: (y) => { const v = limit(y.s.m, y.q); return `${nb(v, "m/s", 1)} ile indi: ${v > y.s.v ? "çok hızlı" : "gereğinden yavaş"}`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, vl = limit(s.m, y.q), tm = 4, t = tm * u / OYNAT, v = hizi(t, vl, 50), e = grafik(ctx, tm, 60), gen = Math.sqrt(y.q) * 19;
        bulutlar(ctx, t * 30 + (50 - v)); insan(ctx, 160, 250, gen); etiket(ctx, `*k*·*A* = ${nb(y.q, "kg/m")}`, 160, 338, TC.konum);
        etiket(ctx, `*m* = ${nb(s.m, "kg")}`, 24, 78, TC.cizgi, "leading");
        if (o.hazir) { tutamak(ctx, 160 + gen, 176, o.nefes, TC.konum); ok(ctx, 160 + gen + 18, 176, 160 + gen + 38, 176, alfaRenk(TC.konum, 0.75), 2); }
        kalem(ctx, [[GR.x0, e.py(s.v)], [GR.x1, e.py(s.v)]], TC.konum, 2, { kesik: [8, 6] }); etiket(ctx, `istenen ${nb(s.v, "m/s")}`, GR.x1 - 70, e.py(s.v) - 20, TC.konum);
        if (!o.hazir) egri(ctx, e, (q) => hizi(q, vl, 50), t, TC.hiz);
        return [160, 250];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "kg" }, { ad: "Seçilen *k*·*A*", deger: say(y.q), birim: "kg/m" }, { ad: "İniş hızı", deger: b ? say(limit(y.s.m, y.q), 1) : "?", birim: "m/s" }] },
    { ad: "Açma anı", sayilar: [{ H: 1100, T: 40 }, { H: 650, T: 40 }, { H: 1000, T: 65 }, { H: 1200, T: 60 }],
      gorev: (s) => `Yere tam ${nb(s.T, "s")}'de var: paraşütü hangi yükseklikte açmalı?`, dugme: "ATLA", basari: "Tam zamanında indi!", kart: [286, 66, 340],
      ipucu: (s) => ["Kapalı 50 m/s, açık 5 m/s", `50·*t*₁ + 5·*t*₂ = ${s.H}`, `*t*₁ + *t*₂ = ${s.T}`], cozum: (s) => { const h = acma(s.H, s.T); return `*t*₁ = ${nb((s.H - h) / 50, "s")},  *t*₂ = ${nb(h / 5, "s")}:  *h* = 5·${say(h / 5)} = ${nb(h, "m")}`; },
      ilk: (s) => s.H / 2, surukle: (y, px, py) => adimla((340 - py) / 250 * y.s.H, 10, 10, y.s.H - 50), sure: (y) => inisSuresi(y.s.H, y.q) / Math.max(inisSuresi(y.s.H, y.q) / 7, 1), iyi: (y) => Math.abs(y.q - acma(y.s.H, y.s.T)) <= 10.01,
      fark: (y) => { const f = inisSuresi(y.s.H, y.q) - y.s.T; return `${nb(Math.abs(f), "s", 1)} ${f > 0 ? "geç" : "erken"} indi`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, top = inisSuresi(s.H, y.q), t = u * Math.max(top / 7, 1), t1 = (s.H - y.q) / 50, z = Math.max(t < t1 ? s.H - 50 * t : y.q - 5 * (t - t1), 0), Y = (q) => 340 - 250 * q / s.H;
        kalem(ctx, [[12, 340], [w - 12, 340]], TC.cizgi, 2); for (let x = 18; x < w - 12; x += 11) kalem(ctx, [[x, 340], [x - 7, 348]], alfaRenk(TC.cizgi, 0.5), 1);
        kalem(ctx, [[96, 340], [96, 90]], TC.konum, 2); for (let q = 0; q <= s.H; q += 100) kalem(ctx, [[96, Y(q)], [q % 500 ? 90 : 84, Y(q)]], TC.konum, 1.6); etiket(ctx, nb(s.H, "m"), 80, 90, TC.konum, "trailing");
        kalem(ctx, [[96, Y(y.q)], [300, Y(y.q)]], TC.konum, 2.2, { kesik: [8, 6] }); etiket(ctx, `aç: ${nb(y.q, "m")}`, 316, Y(y.q), TC.konum, "leading"); if (o.hazir) tutamak(ctx, 296, Y(y.q), o.nefes, TC.konum);
        kalem(ctx, [[200, 90], [200, 340]], alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [4, 5] }); const acik = !o.hazir && t >= t1, py = Math.min(Y(z), 340 - (acik ? 26 : 12));
        ctx.save(); ctx.translate(200, py); ctx.scale(0.8, 0.8); insan(ctx, 0, 0, acik ? 40 : 0); ctx.restore();
        etiket(ctx, `*t* = ${nb(t, "s", 1)}`, 548, 250, TC.cizgi); etiket(ctx, `istenen ${nb(s.T, "s")}`, 548, 282, TC.konum); if (!o.hazir && !o.bitti) etiket(ctx, `*v* = ${nb(acik ? 5 : 50, "m/s")}`, 548, 218, TC.hiz);
        return [200, 325];
      },
      okuma: (y, b) => [{ ad: "Atlama yüksekliği", deger: say(y.s.H), birim: "m" }, { ad: "İstenen süre", deger: say(y.s.T), birim: "s" }, { ad: "İniş süresi", deger: b ? say(inisSuresi(y.s.H, y.q), 1) : "?", birim: "s" }] },
  ],
});
function yol2(V, t) { return V * V / G * Math.log(Math.cosh(G * t / V)); }
