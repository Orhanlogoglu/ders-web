// "Parçacığı yönlendir" oyunu (11. sınıf, Lorentz kuvveti, ek bilgi; web'e özel, 2026-12-23): yarım çemberle algılayıcıya varış, hız seçici.
// r = m·v/(q·B); proton için m/q ≈ 10⁻⁸ kg/C: v (10⁶ m/s), B (T) → r = M·v/B (cm), M: kütle/yük (protona göre). Hız seçici: E = v·B.
import { TC, kalem, ok, etiket, alfaRenk, yukRengi, kutu, yorunge } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { ALAN, alanDokusu, otur } from "./manyetikOrtak.js";
import { yukluKure } from "./coulombGame.js";

// ---------- Fizik ----------
export const yaricap = (M, v, B) => M * v / B;                     // cm
export const gerekenHiz = (s) => (s.D / 2) * s.B / s.M;            // 10⁶ m/s
export const secici = (s) => s.v * s.B * 10;                       // 10⁵ N/C

const X0 = 150, Y0 = 352, P = 4.4, US6 = `·10⁶${"\u202f"}m/s`, US5 = `·10⁵${"\u202f"}N/C`;
const YM = 214, XA = 130, XB = 520;
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Parçacığı yönlendir", formuller: ["*r* = *m*·*v* / (*q*·*B*)", "Protonda *v* (10⁶ m/s), *B* (T) ise *r* = *v* / *B* (cm)", "Hız seçici: *q*·*E* = *q*·*v*·*B*  →  *v* = *E* / *B*"],
  bolumler: [
    { ad: "Algılayıcı", sayilar: [{ M: 1, B: 0.2, D: 20 }, { M: 1, B: 0.1, D: 60 }, { M: 2, B: 0.2, D: 40 }, { M: 1, B: 0.2, D: 50 }, { M: 2, B: 0.1, D: 40 }],
      gorev: "Parçacık algılayıcıya varsın: hız okunu ucundan çek.", dugme: "GÖNDER", basari: "Algılayıcıya vardı!", kart: [330, 66, 296],
      ipucu: (s) => [`Yarım çember: 2*r* = ${nb(s.D, "cm")}`, `*r* = ${nb(s.D / 2, "cm")}`, `*v* = *r*·*B*${s.M > 1 ? " / 2" : ""} = ${s.D / 2}·${say(s.B)}${s.M > 1 ? ` / ${s.M}` : ""}`], cozum: (s) => `*r* = ${s.D / 2} cm,  *v* = ${s.D / 2}·${say(s.B)}${s.M > 1 ? ` / ${s.M}` : ""} = ${say(gerekenHiz(s))}${US6}`,
      ilk: (s) => (gerekenHiz(s) > 2.4 ? 1.5 : gerekenHiz(s) + 0.8), surukle: (y, px) => adimla((px - X0) / 30, 0.1, 0.3, 7), sure: (y) => otur(y, gerekenHiz(y.s), 2.4, 0.11), iyi: (y) => Math.abs(y.q - gerekenHiz(y.s)) <= 0.11,
      fark: (y) => (y.q > gerekenHiz(y.s) ? "Hızlı: çember büyük kaldı" : "Yavaş: çember küçük kaldı"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, r = yaricap(s.M, y.q, s.B) * P, yol = (k) => [X0 + r * Math.sin(Math.PI * k), Y0 - r + r * Math.cos(Math.PI * k)], ust = 66, tm = Math.min(Math.acos(Math.max(-1, 1 - (Y0 - ust) / r)) / Math.PI, 1), k = o.hazir ? 0 : Math.min(u / 2.2, tm), yA = Y0 - s.D * P;
        alanDokusu(ctx, X0, ust, 330, 384, -1); alanDokusu(ctx, 330, 160, 606, 384, -1); kalem(ctx, [[X0, ust], [X0, yA - 15]], TC.cizgi, 4); kalem(ctx, [[X0, yA + 15], [X0, Y0 - 14]], TC.cizgi, 4); kalem(ctx, [[X0, Y0 + 14], [X0, 384]], TC.cizgi, 4);
        kutu(ctx, X0 - 30, yA - 15, 30, 30, { renk: ALAN, dolgu: alfaRenk(ALAN, 0.25) }); etiket(ctx, "algılayıcı", X0 - 38, yA, ALAN, "trailing"); kalem(ctx, [[X0 - 20, yA + 18], [X0 - 20, Y0]], alfaRenk(TC.cizgi, 0.7), 1.5); etiket(ctx, nb(s.D, "cm"), X0 - 30, (yA + Y0) / 2, TC.cizgi, "trailing");
        if (!o.hazir) yorunge(ctx, [], Array.from({ length: 41 }, (_, i) => yol(k * i / 40)), yukRengi(1));
        const [x, Y] = yol(k); if (o.hazir) { ok(ctx, X0, Y0, X0 + 30 * y.q, Y0, TC.cizgi, 4); tutamak(ctx, X0 + 30 * y.q, Y0, o.nefes, TC.cizgi); } else if (!o.bitti) { const a = Math.PI * k; ok(ctx, x, Y, x - 44 * Math.sin(a), Y - 44 * Math.cos(a), TC.kuvvet, 3.6); }
        yukluKure(ctx, x, Y, 1, 10); etiket(ctx, `*v* = ${say(y.q, 1)}${US6}`, X0 + 30 * y.q + 26, Y0 - 24, TC.cizgi, "leading");
        etiket(ctx, `${s.M > 1 ? "döteryum çekirdeği (*m*/*q* 2 kat)" : "proton"},  *B* = ${nb(s.B, "T")}`, 622, 82, TC.cizgi, "trailing");
        return [X0, yA];
      },
      okuma: (y, b) => [{ ad: "Alan *B*", deger: say(y.s.B), birim: "T" }, { ad: "Algılayıcı uzaklığı", deger: say(y.s.D), birim: "cm" }, { ad: "Yarıçap *r*", deger: b ? say(yaricap(y.s.M, y.q, y.s.B), 1) : "?", birim: "cm" }] },
    { ad: "Hız seçici", sayilar: [{ v: 2, B: 0.2 }, { v: 3, B: 0.1 }, { v: 1, B: 0.5 }, { v: 4, B: 0.15 }, { v: 2, B: 0.35 }],
      gorev: "Parçacık hiç sapmadan geçsin: elektrik alan okunu çek.", dugme: "GÖNDER", basari: "Dümdüz geçti!", kart: [140, 108, 330],
      ipucu: (s) => ["Kuvvetler eşit: *q*·*E* = *q*·*v*·*B*", "*E* = *v*·*B*", `*E* = ${s.v}·10⁶·${say(s.B)}`], cozum: (s) => `*E* = *v*·*B* = ${s.v}·10⁶·${say(s.B)} = ${say(secici(s))}${US5}`,
      ilk: () => 1, surukle: (y, px, py) => adimla((py - 112) / 25, 0.1, 0, 8), sure: (y) => otur(y, secici(y.s), 2.4, 0.16), iyi: (y) => Math.abs(y.q - secici(y.s)) <= 0.16,
      fark: (y) => (y.q > secici(y.s) ? "*E* büyük: aşağı saptı" : "*E* küçük: yukarı saptı"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, n = 1 - y.q / secici(s), son = 130 * n, sn = Math.abs(son) > 88 ? Math.sqrt(88 / Math.abs(son)) : 1, yol = (k) => [XA + (XB - XA) * k, YM - son * k * k], k = o.hazir ? 0 : Math.min(u / 2.2, sn), [x, Y] = yol(k);
        for (const [Yy, i] of [[104, 1], [324, -1]]) kutu(ctx, XA, Yy - 8, XB - XA, 16, { renk: yukRengi(i), dolgu: alfaRenk(yukRengi(i), 0.25) }); etiket(ctx, "+", XB + 16, 104, yukRengi(1)); etiket(ctx, "−", XB + 16, 324, yukRengi(-1));
        alanDokusu(ctx, XA + 16, 118, XB, 312, -1, 48, 0.45); if (y.q > 0) for (let i = 0; i < 6; i++) ok(ctx, XA + 34 + 65 * i, 116, XA + 34 + 65 * i, 312, alfaRenk(TC.ivme, 0.3), 1.5);
        kalem(ctx, [[XA, YM], [XB + 40, YM]], alfaRenk(TC.cizgi, 0.5), 1.4, { kesik: [6, 6] }); kalem(ctx, [[XB + 26, 92], [XB + 26, YM - 13]], TC.cizgi, 4); kalem(ctx, [[XB + 26, YM + 13], [XB + 26, 336]], TC.cizgi, 4);
        const uc = 112 + Math.max(25 * y.q, 12); ok(ctx, 50, 112, 50, uc, TC.ivme, 5); if (o.hazir) tutamak(ctx, 50, uc, o.nefes, TC.ivme); etiket(ctx, `*E* = ${say(y.q, 1)}${US5}`, 24, 80, TC.ivme, "leading");
        if (!o.hazir) yorunge(ctx, [], Array.from({ length: 41 }, (_, i) => yol(k * i / 40)), yukRengi(1));
        const bx = o.bitti && o.iyi ? XB + 46 : x; if (!o.bitti) { ok(ctx, x, Y, x, Y - 48, TC.kuvvet, 3.6); etiket(ctx, "*q*·*v*·*B*", x + 12, Y - 42, TC.kuvvet, "leading"); if (y.q > 0) { ok(ctx, x, Y, x, Y + Math.min(48 * y.q / secici(s), 84), TC.ivme, 3.6); etiket(ctx, "*q*·*E*", x + 12, Y + 40, TC.ivme, "leading"); } }
        yukluKure(ctx, bx, Y, 1, 10); etiket(ctx, `*v* = ${s.v}${US6},  *B* = ${nb(s.B, "T")} ⊗`, 330, 362, TC.cizgi);
        return [bx, Y];
      },
      okuma: (y, b) => [{ ad: "Hız *v*", deger: `${y.s.v}·10⁶`, birim: "m/s" }, { ad: "Alan *E*", deger: `${say(y.q, 1)}·10⁵`, birim: "N/C" }, { ad: "Sapmayan hız *E*/*B*", deger: b ? `${say(y.q / y.s.B / 10)}·10⁶` : "?", birim: "m/s" }] },
  ],
});
