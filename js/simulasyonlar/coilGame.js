// "Makarayı ayarla" oyunu (11. sınıf, Manyetik Alan; web'e özel, 2026-12-23): makaranın boyu, reosta ile akım.
// B = 4πk·N·I/ℓ; π = 3, ℓ cm alınınca B = 0,12·N·I/ℓ (mT). Devre: I = ε/(R + r).
import { TC, kalem, ok, etiket, yaz, alfaRenk, olcuYatay, kutu } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, cetvel, otur } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const makara = (N, I, l) => 0.12 * N * I / l;
export const boy = (N, I, B) => 0.12 * N * I / B;
export const akim = (e, R, r) => e / (R + r);
export const direnc = (s) => s.e / (s.B * s.l / (0.12 * s.N)) - s.r;

// ---------- Çizim ----------
const mT = (v, b = 2) => nb(v, "mT", b);
/** Makara: x0…x1, orta y; n sarım; ön yüz dolu, arka kesikli. alanK 0…1.6: içteki çizgi sayısı/parlaklığı. */
function makaraCiz(ctx, x0, x1, y, R, n, alanK) {
  const a = (x1 - x0) / n, e = Math.min(a * 0.32, 9);
  kutu(ctx, x0 - 6, y - R + 5, x1 - x0 + 12, 2 * R - 10, { renk: alfaRenk(TC.cizgi, 0.5), dolgu: alfaRenk(TC.cizgi, 0.07), kal: 1.4 });
  if (alanK > 0.02) { const m = Math.min(Math.max(Math.round(3 * alanK), 1), 6); for (let i = 0; i < m; i++) { const Y = y + (i - (m - 1) / 2) * (2 * R - 24) / Math.max(m, 2); ok(ctx, x0 - 30, Y, x1 + 34, Y, alfaRenk(ALAN, 0.85), 2.4); } }
  for (let i = 0; i < n; i++) { const x = x0 + a * (i + 0.5); kalem(ctx, Array.from({ length: 17 }, (_, k) => { const t = -Math.PI / 2 + Math.PI * k / 16; return [x + e * Math.cos(t) + (k / 16 - 0.5) * a * 0.5, y + R * Math.sin(t)]; }), AKIM, 3); }
}
function ampermetre(ctx, x, y, metin) { ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); kalem(ctx, Array.from({ length: 33 }, (_, i) => [x + 17 * Math.cos(i * Math.PI / 16), y + 17 * Math.sin(i * Math.PI / 16)]), TC.cizgi, 2); yaz(ctx, "A", x, y, { ag: 700, capa: "center" }); if (metin) etiket(ctx, metin, x - 28, y, AKIM, "trailing"); }
const RX = 250, RW = 30; // reosta: 0…10 Ω

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Makarayı ayarla", formuller: ["*B* = 4π·*k*·*N*·*I* / ℓ", "π = 3 ve ℓ cm ise *B* = 0,12·*N*·*I* / ℓ (mT)", "*I* = *ε* / (*R* + *r*)"],
  bolumler: [
    { ad: "Makaranın boyu", sayilar: [{ N: 100, I: 2, B: 2 }, { N: 200, I: 1, B: 1.2 }, { N: 50, I: 4, B: 2.4 }, { N: 150, I: 2, B: 1.8 }, { N: 100, I: 3, B: 2.4 }],
      gorev: (s) => `Merkezde ${mT(s.B)} olsun: makarayı ucundan çek.`, dugme: "AKIM VER", basari: "Doğru boy!", kart: [296, 66, 330],
      ipucu: (s) => ["ℓ = 0,12·*N*·*I* / *B*", `0,12·${s.N}·${s.I} = ${say(0.12 * s.N * s.I)}`, `ℓ = ${say(0.12 * s.N * s.I)} / ${say(s.B)}`], cozum: (s) => `ℓ = 0,12·${s.N}·${s.I} / ${say(s.B)} = ${nb(boy(s.N, s.I, s.B), "cm")}`,
      ilk: (s) => (boy(s.N, s.I, s.B) > 14 ? 8 : 24), surukle: (y, px) => adimla((px - 70) / 20, 0.5, 6, 25), sure: (y) => otur(y, boy(y.s.N, y.s.I, y.s.B), 1.8, 0.51), iyi: (y) => Math.abs(y.q - boy(y.s.N, y.s.I, y.s.B)) <= 0.51,
      fark: (y) => `${mT(makara(y.s.N, y.s.I, y.q))} oldu: ${y.q > boy(y.s.N, y.s.I, y.s.B) ? "uzun" : "kısa"} kaldı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, x1 = 70 + 20 * y.q, B = makara(s.N, s.I, y.q), p = Math.min(u / 1.2, 1);
        makaraCiz(ctx, 70, x1, 220, 50, 10, o.hazir ? 0 : B / s.B * p); cetvel(ctx, 70, 20, 25, 334, 5, 1, "cm"); olcuYatay(ctx, 312, 70, x1, ALAN); etiket(ctx, `ℓ = ${nb(y.q, "cm", 1)}`, (70 + x1) / 2, 292, ALAN); if (o.hazir) tutamak(ctx, x1, 220, 4 + o.nefes, ALAN);
        etiket(ctx, `*N* = ${s.N} sarım,  *I* = ${nb(s.I, "A")}`, 24, 82, AKIM, "leading"); etiket(ctx, `istenen ${mT(s.B)}`, 24, 114, ALAN, "leading"); if (!o.hazir) etiket(ctx, `*B* = ${mT(B * p)}`, 24, 146, TC.cizgi, "leading");
        return [(70 + x1) / 2, 220];
      },
      okuma: (y, b) => [{ ad: "Sarım sayısı *N*", deger: String(y.s.N), birim: "" }, { ad: "Boy ℓ", deger: say(y.q, 1), birim: "cm" }, { ad: "Merkezde *B*", deger: b ? say(makara(y.s.N, y.s.I, y.q)) : "?", birim: "mT" }] },
    { ad: "Reosta", sayilar: [{ e: 12, r: 1, N: 100, l: 10, B: 2.4 }, { e: 9, r: 1, N: 100, l: 10, B: 3.6 }, { e: 12, r: 2, N: 100, l: 10, B: 1.8 }, { e: 24, r: 1, N: 100, l: 10, B: 3.6 }, { e: 6, r: 1, N: 200, l: 12, B: 1.5 }],
      gorev: (s) => `Merkezde ${mT(s.B)} olsun: reostanın sürgüsünü çek.`, dugme: "KAPAT", basari: "Tam istenen alan!", kart: [24, 66, 290],
      ipucu: (s) => { const I = s.e / (direnc(s) + s.r); return ["*I* = *B*·ℓ / (0,12·*N*)", `*I* = ${nb(I, "A")}`, `*R* + *r* = ${s.e} / ${say(I)} = ${nb(s.e / I, "Ω")}`]; },
      cozum: (s) => { const I = s.e / (direnc(s) + s.r); return `*I* = ${nb(I, "A")},  *R* + *r* = ${nb(s.e / I, "Ω")},  *R* = ${nb(direnc(s), "Ω")}`; },
      ilk: (s) => (direnc(s) > 5 ? 1 : 9), surukle: (y, px) => adimla((px - RX) / RW, 0.5, 0, 10), sure: (y) => otur(y, direnc(y.s), 1.8, 0.26), iyi: (y) => Math.abs(y.q - direnc(y.s)) <= 0.26,
      fark: (y) => `${mT(makara(y.s.N, akim(y.s.e, y.q, y.s.r), y.s.l))} oldu: direnç ${y.q > direnc(y.s) ? "büyük" : "küçük"}`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, I = akim(s.e, y.q, s.r), B = makara(s.N, I, s.l), p = o.hazir ? 0 : Math.min(u / 1.2, 1), tl = (n) => kalem(ctx, n, TC.cizgi, 2.4), Y1 = 206, Y2 = 334, sx = RX + RW * y.q;
        // üst kol: makara; sağ: ampermetre; alt kol: reosta ve anahtar; sol: pil
        tl([[70, 262], [70, Y1 + 44], [70, Y1 + 34], [212, Y1 + 34]]); tl([[428, Y1 + 34], [592, Y1 + 34], [592, Y2], [RX + 10 * RW, Y2]]); tl([[70, 276], [70, Y2], [128, Y2]]); tl([[176, Y2], [RX - 14, Y2], [RX - 14, Y2 - 34], [sx, Y2 - 34]]);
        tl([[52, 262], [88, 262]]); kalem(ctx, [[60, 276], [80, 276]], TC.cizgi, 6); etiket(ctx, `*ε* = ${nb(s.e, "V")}, *r* = ${nb(s.r, "Ω")}`, 98, 270, TC.cizgi, "leading");
        for (const x of [128, 176]) { ctx.beginPath(); ctx.arc(x, Y2, 4.5, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill(); } kalem(ctx, [[128, Y2], o.hazir ? [168, Y2 - 26] : [176, Y2]], TC.cizgi, 3);
        kutu(ctx, RX, Y2 - 13, 10 * RW, 26, { r: 3 }); for (let i = 1; i < 30; i++) kalem(ctx, [[RX + i * RW / 3 - 3, Y2 + 12], [RX + i * RW / 3 + 3, Y2 - 12]], alfaRenk(TC.cizgi, i * RW / 3 > RW * y.q ? 0.35 : 0.35), 1.4);
        ok(ctx, sx, Y2 - 34, sx, Y2 - 12, ALAN, 3.6); if (o.hazir) tutamak(ctx, sx, Y2 - 34, o.nefes, ALAN); etiket(ctx, `*R* = ${nb(y.q, "Ω", 1)}`, Math.min(sx + 26, 480), Y2 - 52, ALAN, "leading"); kalem(ctx, [[sx, Y2 + 20], [RX, Y2 + 20]], alfaRenk(ALAN, 0.9), 3);
        makaraCiz(ctx, 220, 420, Y1, 36, 10, B / s.B * p); ampermetre(ctx, 592, Y2 - 46 - 20, p > 0 ? nb(I * p, "A") : "");
        if (p > 0) { ok(ctx, 100, Y1 + 34, 134, Y1 + 34, AKIM, 3.6); ok(ctx, 470, Y1 + 34, 504, Y1 + 34, AKIM, 3.6); }
        etiket(ctx, `*N* = ${s.N}, ℓ = ${nb(s.l, "cm")}`, 622, 82, AKIM, "trailing"); etiket(ctx, `istenen ${mT(s.B)}`, 622, 112, ALAN, "trailing"); if (p > 0) etiket(ctx, `*B* = ${mT(B * p)}`, 622, 142, TC.cizgi, "trailing");
        return [320, Y1];
      },
      okuma: (y, b) => [{ ad: "Reosta *R*", deger: say(y.q, 1), birim: "Ω" }, { ad: "Akım *I*", deger: b ? say(akim(y.s.e, y.q, y.s.r)) : "?", birim: "A" }, { ad: "Merkezde *B*", deger: b ? say(makara(y.s.N, akim(y.s.e, y.q, y.s.r), y.s.l)) : "?", birim: "mT" }] },
  ],
});
