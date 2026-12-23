// "Çubuğu kaydır" oyunu (11. sınıf, İndüksiyon Akımı; web'e özel, 2026-12-23): raylarda kayan çubuğun hızı ve yönü; ek: dönen çubuk.
// ε = B·ℓ·v, I = ε/R; dönen çubuk ε = ½·B·ω·ℓ². Alan işareti + ⊙, − ⊗. v sağa +, B ⊗ iken çubukta akım yukarı, soldaki dirençte aşağı (+1).
import { TC, kalem, ok, etiket, alfaRenk, kutu, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, alanDokusu, otur } from "./manyetikOrtak.js";
import { yukIsareti } from "../anim/teknikCizim.js";

// ---------- Fizik ----------
/** Dirençteki akım (A), aşağı +. */
export const akim = (s, v) => -Math.sign(s.B) * Math.abs(s.B) * s.l * v / s.R;
export const gerekenHiz = (s) => -Math.sign(s.B) * s.I * s.R / (Math.abs(s.B) * s.l);
export const donenEmk = (B, w, l) => 0.5 * B * w * l * l;
export const gerekenBoy = (s) => Math.sqrt(2 * s.e / (s.B * s.w));

const yonAd = (I) => (I > 0 ? "aşağı" : "yukarı"), OX = 300, OY = 226;
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Çubuğu kaydır", formuller: ["*ε* = *B*·ℓ·*v*", "*I* = *ε* / *R*", "Dönen çubuk: *ε* = ½·*B*·*ω*·ℓ²"],
  bolumler: [
    { ad: "Raylar", sayilar: [{ B: -0.5, l: 0.4, R: 2, I: 0.3 }, { B: -0.5, l: 0.2, R: 1, I: -0.4 }, { B: 0.2, l: 0.5, R: 5, I: 0.1 }, { B: 0.5, l: 0.4, R: 2, I: -0.2 }, { B: -0.4, l: 0.5, R: 3, I: 0.4 }],
      gorev: (s) => `Dirençten ${yonAd(s.I)} doğru ${nb(Math.abs(s.I), "A")} geçsin: hız okunu çek.`, dugme: "KAYDIR", basari: "Doğru hız ve yön!", kart: [400, 236, 226],
      ipucu: (s) => [`*ε* = *I*·*R* = ${nb(Math.abs(s.I) * s.R, "V")}`, `*v* = ${say(Math.abs(s.I) * s.R)} / (${say(Math.abs(s.B))}·${say(s.l)})`, "Yön: sağ el kuralı"],
      cozum: (s) => `*v* = ${say(Math.abs(s.I) * s.R)} / (${say(Math.abs(s.B))}·${say(s.l)}) = ${nb(Math.abs(gerekenHiz(s)), "m/s")},  ${gerekenHiz(s) > 0 ? "sağa" : "sola"} doğru`,
      ilk: (s) => -Math.sign(gerekenHiz(s)), surukle: (y, px) => adimla((px - 350) / 26, 0.5, -8, 8), sure: (y) => otur(y, gerekenHiz(y.s), 2.2, 0.26), iyi: (y) => Math.abs(y.q - gerekenHiz(y.s)) <= 0.26,
      fark: (y) => { const I = akim(y.s, y.q); return I * y.s.I < 0 ? "Akım ters yönde oluştu" : `${nb(Math.abs(I), "A")} geçti: ${Math.abs(I) > Math.abs(y.s.I) ? "hızlı" : "yavaş"}`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, y1 = 128, y2 = 316, x = 350 + (o.hazir ? 0 : (y.q < 0 ? 95 : 150) * Math.sign(y.q) * Math.min(u / 2.2, 1) * Math.min(Math.abs(y.q) / 5 + 0.3, 1)), I = akim(s, y.q), p = o.hazir ? 0 : Math.min(u / 0.6, 1);
        alanDokusu(ctx, 118, 98, 590, 346, s.B, 48, 0.45); for (const Y of [y1, y2]) kalem(ctx, [[90, Y], [590, Y]], TC.cizgi, 4); kalem(ctx, [[90, y1], [90, 180]], TC.cizgi, 3); kalem(ctx, [[90, 264], [90, y2]], TC.cizgi, 3); kutu(ctx, 76, 180, 28, 84); etiket(ctx, "*R*", 60, 222, TC.cizgi, "trailing");
        kalem(ctx, [[x, y1 - 12], [x, y2 + 12]], TC.cisim, 9); if (y.q) ok(ctx, x, 222, x + 26 * y.q * (o.bitti ? 0.01 : 1), 222, TC.hiz, 4.6); if (o.hazir) { tutamak(ctx, x + 26 * y.q, 222, o.nefes, TC.hiz); } etiket(ctx, `*v* = ${nb(Math.abs(y.q), "m/s", 1)}`, x + (y.q < 0 ? -64 : 64), 194, TC.hiz);
        if (p > 0 && I) { const k = Math.sign(I) * 24; ok(ctx, 128, 222 - k, 128, 222 + k, AKIM, 4.5); ok(ctx, 220 + k, y1 - 18, 220 - k, y1 - 18, AKIM, 4); ok(ctx, 220 - k, y2 + 18, 220 + k, y2 + 18, AKIM, 4); etiket(ctx, `*I* = ${nb(Math.abs(I) * p, "A")}`, 142, 290, AKIM, "leading"); }
        etiket(ctx, `*B* = ${nb(Math.abs(s.B), "T")} ${s.B > 0 ? "⊙" : "⊗"},  ℓ = ${nb(s.l, "m")},  *R* = ${nb(s.R, "Ω")}`, 24, 72, TC.cizgi, "leading"); if (o.hazir) { const k = Math.sign(s.I) * 24; kalem(ctx, [[128, 222 - k], [128, 222 + k * 0.6]], alfaRenk(AKIM, 0.6), 2.4, { kesik: [6, 5] }); ok(ctx, 128, 222 + k * 0.6, 128, 222 + k, alfaRenk(AKIM, 0.8), 2.4); etiket(ctx, `istenen ${nb(Math.abs(s.I), "A")}`, 142, 290, AKIM, "leading"); }
        return [x, 222];
      },
      okuma: (y, b) => [{ ad: "Hız *v*", deger: say(Math.abs(y.q), 1), birim: "m/s" }, { ad: "Gerilim *ε*", deger: b ? say(Math.abs(y.s.B) * y.s.l * Math.abs(y.q)) : "?", birim: "V" }, { ad: "Akım *I*", deger: b ? say(Math.abs(akim(y.s, y.q))) : "?", birim: "A" }] },
    { ad: "Ek: dönen çubuk", sayilar: [{ B: 0.5, w: 10, e: 0.4 }, { B: 0.2, w: 20, e: 0.5 }, { B: 0.5, w: 20, e: 0.45 }, { B: 0.4, w: 10, e: 0.72 }, { B: 0.5, w: 10, e: 0.625 }],
      gorev: (s) => `Uçlar arasında ${nb(s.e, "V", 3)} olsun: çubuğu ucundan uzat.`, dugme: "DÖNDÜR", basari: "Doğru boy!", kart: [392, 104, 234],
      ipucu: (s) => ["ℓ² = 2·*ε* / (*B*·*ω*)", `2·${say(s.e, 3)} = ${say(2 * s.e)}`, `ℓ² = ${say(2 * s.e)} / ${say(s.B * s.w)}`], cozum: (s) => `ℓ² = ${say(2 * s.e)} / (${say(s.B)}·${s.w}) = ${say(gerekenBoy(s) ** 2)},  ℓ = ${nb(gerekenBoy(s), "m")}`,
      ilk: () => 0.2, surukle: (y, px, py) => adimla(Math.hypot(px - OX, py - OY) / 210, 0.01, 0.1, 0.65), sure: (y) => otur(y, gerekenBoy(y.s), 2.6, 0.011), iyi: (y) => Math.abs(y.q - gerekenBoy(y.s)) <= 0.011, fark: (y) => `${nb(donenEmk(y.s.B, y.s.w, y.q), "V")} oluştu: çubuk ${y.q > gerekenBoy(y.s) ? "uzun" : "kısa"}`,
      sahne(ctx, w, y, u, o) {
        // B ⊗, çubuk saat yönünün tersinde döner: v×B merkeze doğru, artı yükler eksene gider
        const s = y.s, r = 210 * y.q, a = o.hazir ? 0 : 1.9 * u, x = OX + r * Math.cos(a), Y = OY - r * Math.sin(a), p = o.hazir ? 0 : Math.min(u / 0.8, 1);
        alanDokusu(ctx, 118, 98, 482, 362, -1, 44, 0.4); kalem(ctx, Array.from({ length: 73 }, (_, i) => [OX + r * Math.cos(i * Math.PI / 36), OY - r * Math.sin(i * Math.PI / 36)]), alfaRenk(TC.cizgi, 0.5), 1.4, { kesik: [6, 6] });
        kalem(ctx, [[OX, OY], [x, Y]], TC.cisim, 9); kutu(ctx, OX - 6, OY - 6, 12, 12, { r: 6 }); if (o.hazir) tutamak(ctx, x, Y, o.nefes, TC.hiz); else { ok(ctx, x, Y, x - 46 * Math.sin(a), Y - 46 * Math.cos(a), TC.hiz, 3.6); yukIsareti(ctx, OX, OY, 1, 11, p); yukIsareti(ctx, x, Y, -1, 11, p); }
        etiket(ctx, `*B* = ${nb(s.B, "T")} ⊗,  *ω* = ${nb(s.w, "rad/s")}`, 24, 72, TC.cizgi, "leading"); etiket(ctx, `ℓ = ${nb(y.q, "m")}`, 622, 250, TC.cizgi, "trailing"); etiket(ctx, `istenen ${nb(s.e, "V", 3)}`, 622, 282, AKIM, "trailing"); if (p > 0) etiket(ctx, `*ε* = ${nb(donenEmk(s.B, s.w, y.q) * p, "V", 3)}`, 622, 314, AKIM, "trailing");
        return [OX, OY];
      },
      okuma: (y, b) => [{ ad: "Boy ℓ", deger: say(y.q), birim: "m" }, { ad: "Ucun hızı *ω*·ℓ", deger: say(y.s.w * y.q), birim: "m/s" }, { ad: "Gerilim *ε*", deger: b ? say(donenEmk(y.s.B, y.s.w, y.q), 3) : "?", birim: "V" }] },
  ],
});
