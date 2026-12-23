// "Jeneratörü ayarla" oyunu (11. sınıf, İndüksiyon Akımı; web'e özel, 2026-12-23): çerçevenin konumu ve anlık gerilim, dönme hızı ve en büyük gerilim.
// ε = εₑₙ·sin θ (θ: yüzeyin normali ile alan arası açı), εₑₙ = N·B·A·ω.
import { TC, kalem, ok, etiket, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, otur, miknatis, eksenler, sayfaya } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const anlik = (em, aci) => em * Math.sin(aci * Math.PI / 180);
export const gerekenAci = (s) => Math.round(Math.asin(s.e / s.em) * 180 / Math.PI);
export const nba = (s) => s.N * s.B * s.A;
export const gerekenHiz = (s) => s.e / nba(s);

const CX = 176, CY = 224, L = 66;
/** Eksen boyunca bakış: iki kutup, dönen çerçeve (normal yatayla aci). */
function cerceve(ctx, a, akim) {
  miknatis(ctx, 24, CY - 52, 68, 104, true); miknatis(ctx, 260, CY - 52, 68, 104, true); for (const q of [-34, 0, 34]) ok(ctx, 96, CY + q, 256, CY + q, alfaRenk(ALAN, 0.5), 1.8);
  const ux = -Math.sin(a), uy = -Math.cos(a); kalem(ctx, [[CX - ux * L, CY - uy * L], [CX + ux * L, CY + uy * L]], TC.cisim, 7); const y = Math.abs(akim) < 0.04 ? 0 : Math.sign(akim);
  for (const k of [1, -1]) { const X = CX + k * ux * L, Y = CY + k * uy * L; if (y) sayfaya(ctx, X, Y, k * y, 11, AKIM); else kalem(ctx, Array.from({ length: 13 }, (_, i) => [X + 10 * Math.cos(i * Math.PI / 6), Y + 10 * Math.sin(i * Math.PI / 6)]), TC.cizgi, 2); }
  ok(ctx, CX, CY, CX + 56 * Math.cos(a), CY - 56 * Math.sin(a), TC.cizgi, 2.4); return [CX + ux * L, CY + uy * L];
}
const vust = (v) => [5, 10, 20, 40].find((q) => q >= v * 1.05) ?? 60;

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Jeneratörü ayarla", formuller: ["*ε* = *ε*ₑₙ·sin *θ*", "*ε*ₑₙ = *N*·*B*·*A*·*ω*"],
  bolumler: [
    { ad: "Konum", sayilar: [{ em: 10, e: 10 }, { em: 10, e: 5 }, { em: 20, e: 16 }, { em: 10, e: 0 }, { em: 20, e: 12 }],
      gorev: (s) => (s.e === 0 ? "Dönen çerçevede gerilim ne zaman sıfır? Çerçeveyi döndür." : s.e === s.em ? "Gerilim ne zaman en büyük? Çerçeveyi ucundan döndür." : `Gerilim o anda ${nb(s.e, "V")} olsun: çerçeveyi döndür.`), dugme: "ÖLÇ", basari: "Doğru konum!", kart: [372, 66, 254],
      ipucu: (s) => ["*ε*, Δ*Φ*/Δ*t* ile orantılı", `sin *θ* = ${s.e} / ${s.em}`, `sin *θ* = ${say(s.e / s.em)}`], cozum: (s) => `sin *θ* = ${s.e} / ${s.em} = ${say(s.e / s.em)}  →  *θ* = ${gerekenAci(s)}°${s.e === 0 ? ": akı en büyük, değişim sıfır" : s.e === s.em ? ": akı sıfır, değişim en hızlı" : ""}`,
      ilk: () => 15, surukle: (y, px, py) => adimla(Math.atan2(CX - px, CY - py) * 180 / Math.PI, 1, 0, 90), sure: (y) => otur(y, gerekenAci(y.s), 1.8, 3.1), iyi: (y) => Math.abs(y.q - gerekenAci(y.s)) <= 3.1, fark: (y) => `O anda gerilim ${nb(anlik(y.s.em, y.q), "V", 1)}`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, a = y.q * Math.PI / 180, p = o.hazir ? 0 : Math.min(u / 1.3, 1), uc = cerceve(ctx, a, o.hazir ? 0 : 1 * Math.sin(a)), e = eksenler(ctx, { x0: 380, x1: 564, y0: 330, y1: 150, tm: 180, vm: s.em * 1.1, tad: "*θ* (°)", vad: "*ε* (V)", renk: AKIM });
        etiket(ctx, "*B*", CX, CY - 84 - 14, ALAN); etiket(ctx, `*θ* = ${say(y.q)}°`, CX, CY + 96, TC.cizgi); if (o.hazir) tutamak(ctx, ...uc, 2 + o.nefes, TC.cizgi);
        kalem(ctx, [[380, e.py(s.em)], [564, e.py(s.em)]], alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [5, 5] }); etiket(ctx, say(s.em), 372, e.py(s.em), TC.cizgi, "trailing"); for (const q of [90, 180]) etiket(ctx, String(q), e.px(q) - (q === 180 ? 12 : 0), 350, TC.cizgi);
        if (p > 0) { kalem(ctx, Array.from({ length: 61 }, (_, i) => [e.px(180 * p * i / 60), e.py(anlik(s.em, 180 * p * i / 60))]), AKIM, 3); if (180 * p >= y.q) { ctx.beginPath(); ctx.arc(e.px(y.q), e.py(anlik(s.em, y.q)), 7, 0, 7); ctx.fillStyle = TC.konum; ctx.fill(); etiket(ctx, nb(anlik(s.em, y.q), "V", 1), e.px(y.q) + 14, e.py(anlik(s.em, y.q)) - 18, TC.konum, "leading"); } }
        return [CX, CY];
      },
      okuma: (y, b) => [{ ad: "En büyük gerilim", deger: say(y.s.em), birim: "V" }, { ad: "Açı *θ*", deger: say(y.q), birim: "°" }, { ad: "Anlık gerilim", deger: b ? say(anlik(y.s.em, y.q), 1) : "?", birim: "V" }] },
    { ad: "Dönme hızı", sayilar: [{ N: 100, B: 0.1, A: 0.02, e: 6 }, { N: 200, B: 0.1, A: 0.01, e: 8 }, { N: 50, B: 0.2, A: 0.05, e: 10 }, { N: 100, B: 0.2, A: 0.02, e: 20 }, { N: 100, B: 0.1, A: 0.05, e: 5 }],
      gorev: (s) => `Tepe gerilimi ${nb(s.e, "V")} olsun: hız ibresini çek.`, dugme: "ÇEVİR", basari: "Grafikler üst üste!", kart: [372, 66, 254],
      ipucu: (s) => ["*ω* = *ε*ₑₙ / (*N*·*B*·*A*)", `*N*·*B*·*A* = ${say(nba(s))}`, `*ω* = ${s.e} / ${say(nba(s))}`], cozum: (s) => `*ω* = ${s.e} / (${s.N}·${say(s.B)}·${say(s.A)}) = ${nb(gerekenHiz(s), "rad/s")}`,
      ilk: (s) => (gerekenHiz(s) > 35 ? 15 : 55), surukle: (y, px, py) => adimla((1 - Math.atan2(Math.max(376 - py, 0), px - CX) / Math.PI) * 60, 1, 1, 60), sure: (y) => otur(y, gerekenHiz(y.s), 3, 1.01), iyi: (y) => Math.abs(y.q - gerekenHiz(y.s)) <= 1.01, fark: (y) => `Tepe ${nb(nba(y.s) * y.q, "V", 1)} oldu: ${y.q > gerekenHiz(y.s) ? "hızlı" : "yavaş"} döndü`,
      sahne(ctx, w, y, u, o) {
        // 0,1 hızda gösterim; grafik gerçek zamanla: 0,4 s
        const s = y.s, tm = 0.4, k = o.hazir ? 0 : Math.min(u / 2.8, 1), a = y.q * tm * k, em = nba(s) * y.q, vm = vust(Math.max(s.e, o.hazir ? 0 : em)), e = eksenler(ctx, { x0: 384, x1: 564, y0: 236, y1: 130, tm, vm, tad: "*t* (s)", vad: "*ε* (V)", renk: AKIM }), sin = (E, W, T) => Array.from({ length: 121 }, (_, i) => [e.px(T * i / 120), e.py(E * Math.sin(W * T * i / 120))]);
        ctx.save(); ctx.translate(0, -56); cerceve(ctx, a, o.hazir || o.bitti ? 0 : Math.sin(a)); ctx.restore(); kalem(ctx, [[384, 236], [384, 344]], TC.cizgi, 2);
        kalem(ctx, sin(s.e, gerekenHiz(s), tm), alfaRenk(TC.konum, 0.75), 2.2, { kesik: [7, 6] }); if (k > 0) kalem(ctx, sin(em, y.q, tm * k), AKIM, 3); etiket(ctx, say(s.e), 376, e.py(s.e), TC.konum, "trailing"); etiket(ctx, "istenen", 564, 356, TC.konum, "trailing");
        const R = 66, yay = Array.from({ length: 33 }, (_, i) => [CX + R * Math.cos(Math.PI * i / 32), 376 - R * Math.sin(Math.PI * i / 32)]); kalem(ctx, [...yay, yay[0]], TC.cizgi, 2); for (let q = 0; q <= 60; q += 10) { const b = Math.PI * (1 - q / 60); kalem(ctx, [[CX + (R - 8) * Math.cos(b), 376 - (R - 8) * Math.sin(b)], [CX + R * Math.cos(b), 376 - R * Math.sin(b)]], TC.cizgi, 1.6); }
        const b = Math.PI * (1 - y.q / 60), ux = CX + (R - 14) * Math.cos(b), uy = 376 - (R - 14) * Math.sin(b); ok(ctx, CX, 376, ux, uy, TC.konum, 3.6); if (o.hazir) tutamak(ctx, ux, uy, o.nefes, TC.konum); etiket(ctx, `*ω* = ${say(y.q)}`, CX - R - 12, 340, TC.konum, "trailing"); etiket(ctx, "rad/s", CX - R - 12, 366, TC.konum, "trailing");
        etiket(ctx, `*N* = ${s.N},  *B* = ${nb(s.B, "T")},  *A* = ${nb(s.A, "m²")}`, 24, 76, TC.cizgi, "leading");
        return [490, 236];
      },
      okuma: (y, b) => [{ ad: "*N*·*B*·*A*", deger: say(nba(y.s)), birim: "Wb" }, { ad: "Dönme hızı *ω*", deger: say(y.q), birim: "rad/s" }, { ad: "Tepe gerilimi", deger: b ? say(nba(y.s) * y.q, 1) : "?", birim: "V" }] },
  ],
});
