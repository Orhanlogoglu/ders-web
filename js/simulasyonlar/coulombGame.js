// "Yükleri dengele" oyunu (11. sınıf, Elektriksel Kuvvet; web'e özel, 2026-12-23): istenen kuvveti veren uzaklık, havada duran yüklü top, iki yük arasında denge.
// F = k·q₁·q₂/d²; q μC, d cm alınınca F = 90·q₁·q₂/d² (N). g = 10 m/s².
import { TC, kalem, ok, etiket, yaz, alfaRenk, olcuYatay, disk, yukRengi, yukIsareti } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";

// ---------- Fizik ----------
export const kuvvet = (q1, q2, d) => 90 * Math.abs(q1 * q2) / (d * d);
export const uzaklik = (q1, q2, F) => Math.sqrt(90 * Math.abs(q1 * q2) / F);
/** q₁ (x = 0) ile q₂ (x = L) arasında üçüncü yüke etki eden net kuvvetin sıfır olduğu yer. */
export const denge = (q1, q2, L) => L / (1 + Math.sqrt(q2 / q1));
/** Sönümlü 1B hareketin konum dizisi (kare başına 1/60 s). */
function izle(x0, ivme, en, cok, sonum, T) {
  const a = [x0]; let x = x0, v = 0;
  for (let i = 0; i < T * 60; i++) { for (let k = 0; k < 20; k++) { v += (ivme(x) - sonum * v) / 1200; x += v / 1200; if (x < en) { x = en; v = -0.3 * v; } if (x > cok) { x = cok; v = -0.3 * v; } } a.push(x); }
  return a;
}
const an = (dizi, u) => dizi[Math.min(Math.floor(u * 60), dizi.length - 1)];

// ---------- Çizim ----------
export function yukluKure(ctx, x, y, isaret, r = 18) { disk(ctx, x, y, r, yukRengi(isaret)); yukIsareti(ctx, x, y, isaret, r * 0.62); }
const isaretli = (q) => (q > 0 ? "+" : "−") + nb(Math.abs(q), "μC");
/** Yatay cetvel: 0…en, her `adim`da yazı. */
export function cetvel(ctx, x0, px, en, y, adim, ara, birim) {
  kalem(ctx, [[x0, y], [x0 + en * px, y]], TC.cizgi, 2);
  for (let i = 0; i * ara <= en + 1e-9; i++) { const v = i * ara, buyuk = Math.abs(v / adim - Math.round(v / adim)) < 1e-6; kalem(ctx, [[x0 + v * px, y], [x0 + v * px, y + (buyuk ? 11 : 6)]], TC.cizgi, 1.5); if (buyuk) yaz(ctx, say(v), x0 + v * px, y + 24, { renk: TC.cizgi, capa: "center" }); }
  yaz(ctx, birim, x0 + en * px + 14, y + 4, { renk: TC.soluk ?? TC.cizgi });
}
/** Kabul edilen küçük sürükleme payını doğru değere oturtur; oynatma süresini döner. */
export function otur(y, dogru, T, pay = 1.01) { if (Math.abs(y.q - dogru) <= pay) y.q = dogru; return T; }
const kisa = (L, cok) => Math.min(L, cok);
const X1 = 130, P1 = 7.4, Y1 = 236;

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Yükleri dengele", formuller: ["*F* = *k*·*q*₁·*q*₂ / *d*²", "*q* μC, *d* cm ise *F* = 90·*q*₁·*q*₂ / *d*² (N)"],
  bolumler: [
    { ad: "Uzaklık", sayilar: [{ a: 1, b: 4, F: 0.4 }, { a: 2, b: -2, F: 0.9 }, { a: 4, b: 4, F: 0.9 }, { a: -2, b: 5, F: 1 }, { a: -1, b: -4, F: 0.9 }],
      gorev: (s) => `Kuvvet ${nb(s.F, "N")} olsun: sağdaki yükü doğru uzaklığa sürükle.`, dugme: "ÖLÇ", basari: "Tam istenen kuvvet!", kart: [296, 66, 330],
      ipucu: (s) => ["*d*² = 90·*q*₁·*q*₂ / *F*", `90·${Math.abs(s.a)}·${Math.abs(s.b)} = ${say(90 * Math.abs(s.a * s.b))}`, `*d*² = ${say(90 * Math.abs(s.a * s.b) / s.F)}`],
      cozum: (s) => `*d*² = ${say(90 * Math.abs(s.a * s.b))} / ${say(s.F)} = ${say(90 * Math.abs(s.a * s.b) / s.F)},  *d* = ${nb(uzaklik(s.a, s.b, s.F), "cm")}`,
      ilk: () => 50, surukle: (y, px) => adimla((px - X1) / P1, 1, 8, 60), sure: (y) => otur(y, uzaklik(y.s.a, y.s.b, y.s.F), 1.6), iyi: (y) => Math.abs(y.q - uzaklik(y.s.a, y.s.b, y.s.F)) <= 1.01,
      fark: (y) => `${nb(kuvvet(y.s.a, y.s.b, y.q), "N")} ölçüldü: ${y.q > uzaklik(y.s.a, y.s.b, y.s.F) ? "uzak" : "yakın"} kaldı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, x2 = X1 + y.q * P1, yon = s.a * s.b > 0 ? 1 : -1, F = kuvvet(s.a, s.b, y.q), p = Math.min(u / 1.2, 1), L = kisa(70 * F / s.F, 125) * p;
        cetvel(ctx, X1, P1, 60, 330, 10, 5, "cm");
        for (const x of [X1, x2]) kalem(ctx, [[x, Y1 + 20], [x, 328]], alfaRenk(TC.cizgi, 0.45), 1.4, { kesik: [4, 5] });
        olcuYatay(ctx, 298, X1, x2, TC.konum); etiket(ctx, `*d* = ${nb(y.q, "cm")}`, (X1 + x2) / 2, 278, TC.konum);
        if (L > 6) { ok(ctx, X1, Y1 - 40, X1 - yon * L, Y1 - 40, TC.kuvvet, 4); ok(ctx, x2, Y1 - 40, x2 + yon * L, Y1 - 40, TC.kuvvet, 4); }
        if (o.hazir) tutamak(ctx, x2, Y1, 12 + o.nefes, TC.konum);
        yukluKure(ctx, X1, Y1, Math.sign(s.a)); yukluKure(ctx, x2, Y1, Math.sign(s.b));
        etiket(ctx, `*q*₁ = ${isaretli(s.a)}`, 24, 78, yukRengi(s.a), "leading"); etiket(ctx, `*q*₂ = ${isaretli(s.b)}`, 24, 108, yukRengi(s.b), "leading");
        etiket(ctx, `istenen ${nb(s.F, "N")}`, 24, 138, TC.kuvvet, "leading"); if (!o.hazir) etiket(ctx, `*F* = ${nb(F * p, "N")}`, 24, 168, TC.kuvvet, "leading");
        return [x2, Y1];
      },
      okuma: (y, b) => [{ ad: "Yükler", deger: `${say(Math.abs(y.s.a))} ve ${say(Math.abs(y.s.b))}`, birim: "μC" }, { ad: "Uzaklık *d*", deger: say(y.q), birim: "cm" }, { ad: "Kuvvet *F*", deger: b ? say(kuvvet(y.s.a, y.s.b, y.q)) : "?", birim: "N" }] },
    { ad: "Havada tut", sayilar: [{ a: 2, b: 2, m: 40 }, { a: 1, b: 4, m: 90 }, { a: 2, b: 3, m: 60 }, { a: 1, b: 4, m: 10 }, { a: 4, b: 4, m: 90 }],
      gorev: "Top havada dursun: onu doğru yüksekliğe sürükle.", dugme: "BIRAK", basari: "Top havada duruyor!", kart: [296, 66, 330],
      ipucu: (s) => ["Denge: *F* = *m*·*g*", `*m*·*g* = ${nb(s.m / 100, "N")}`, `90·${s.a}·${s.b} / *d*² = ${say(s.m / 100)}`],
      cozum: (s) => `*d*² = ${say(90 * s.a * s.b)} / ${say(s.m / 100)} = ${say(9000 * s.a * s.b / s.m)},  *d* = ${nb(uzaklik(s.a, s.b, s.m / 100), "cm")}`,
      ilk: (s) => (uzaklik(s.a, s.b, s.m / 100) > 45 ? 25 : 50), surukle: (y, px, py) => adimla((346 - py) / 4.2, 1, 10, 62), sure: (y) => otur(y, uzaklik(y.s.a, y.s.b, y.s.m / 100), 3.4), iyi: (y) => Math.abs(y.q - uzaklik(y.s.a, y.s.b, y.s.m / 100)) <= 1.01,
      fark: (y) => (y.q > uzaklik(y.s.a, y.s.b, y.s.m / 100) ? "Uzaktı: top aşağı indi" : "Yakındı: top yukarı itildi"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, X = 210, Y = (d) => 346 - 4.2 * d, mg = s.m / 100, iyi = Math.abs(y.q - uzaklik(s.a, s.b, mg)) <= 1.01;
        // yavaş çekim: gerçek salınım 0,4 hızla; uzunluk cm, süre s
        if (!o.hazir && !y.veri) y.veri = iyi ? [y.q] : izle(y.q, (d) => 160 * (kuvvet(s.a, s.b, Math.max(d, 4)) / mg - 1), 8.6, 64, 0.9, 3.4);
        const d = o.hazir ? y.q : an(y.veri, u), F = kuvvet(s.a, s.b, d), k = 46 / mg;
        kalem(ctx, [[X - 26, 366], [X - 26, 72]], alfaRenk(TC.cizgi, 0.55), 1.8); kalem(ctx, [[X + 26, 366], [X + 26, 72]], alfaRenk(TC.cizgi, 0.55), 1.8); kalem(ctx, [[X - 60, 368], [X + 60, 368]], TC.cizgi, 2.4);
        kalem(ctx, [[96, 346], [96, Y(60)]], TC.konum, 2); for (let q = 0; q <= 60; q += 5) { kalem(ctx, [[96, Y(q)], [q % 10 ? 90 : 85, Y(q)]], TC.konum, 1.5); if (q % 20 === 0) yaz(ctx, say(q), 78, Y(q), { renk: TC.konum, capa: "trailing" }); } yaz(ctx, "cm", 78, Y(60) - 24, { renk: TC.konum, capa: "trailing" });
        kalem(ctx, [[96, Y(d)], [X - 22, Y(d)]], TC.konum, 1.8, { kesik: [6, 5] });
        yukluKure(ctx, X, 346, 1, 17); if (o.hazir) tutamak(ctx, X, Y(d), 10 + o.nefes, TC.konum); yukluKure(ctx, X, Y(d), 1, 17);
        ok(ctx, X + 44, Y(d), X + 44, Y(d) + 46, TC.kuvvet, 4); etiket(ctx, "*m*·*g*", X + 56, Y(d) + 34, TC.kuvvet, "leading");
        if (!o.hazir) { const L = kisa(F * k, 80); if (L > 5) ok(ctx, X + 44, Y(d), X + 44, Y(d) - L, TC.kuvvet, 4); etiket(ctx, "*F*", X + 56, Y(d) - 26, TC.kuvvet, "leading"); }
        [[`alttaki yük ${isaretli(s.a)}`, yukRengi(1)], [`topun yükü ${isaretli(s.b)}`, yukRengi(1)], [`topun kütlesi ${nb(s.m, "g")}`, TC.cizgi], [`*d* = ${nb(y.q, "cm")}`, TC.konum]].forEach(([m, r], i) => etiket(ctx, m, 400, 236 + 32 * i, r, "leading"));
        return [X, Y(d)];
      },
      okuma: (y, b) => [{ ad: "Topun ağırlığı", deger: b ? say(y.s.m / 100) : "?", birim: "N" }, { ad: "Yükseklik *d*", deger: say(y.q), birim: "cm" }, { ad: "İlk anda *F*", deger: b ? say(kuvvet(y.s.a, y.s.b, y.q)) : "?", birim: "N" }] },
    { ad: "Arada denge", sayilar: [{ a: 1, b: 4, L: 60 }, { a: 4, b: 1, L: 60 }, { a: 1, b: 9, L: 60 }, { a: 4, b: 9, L: 50 }, { a: 9, b: 1, L: 40 }],
      gorev: "Boncuk bırakılınca kaymasın: iki yükün arasında yerini bul.", dugme: "BIRAK", basari: "Boncuk dengede!", kart: [296, 66, 330],
      ipucu: (s) => ["İki itme kuvveti eşit olmalı", "*q*₁ / *x*² = *q*₂ / (*L* − *x*)²", `(*L* − *x*) / *x* = √${s.b} / √${s.a}`],
      cozum: (s) => { const x = denge(s.a, s.b, s.L); return `${s.a}/*x*² = ${s.b}/(${s.L} − *x*)²  →  *x* = ${nb(x, "cm")},  öteki yüke ${nb(s.L - x, "cm")}`; },
      ilk: (s) => s.L / 2, surukle: (y, px) => adimla((px - 70) * y.s.L / 500, 1, 5, y.s.L - 5), sure: (y) => otur(y, denge(y.s.a, y.s.b, y.s.L), 3.2), iyi: (y) => Math.abs(y.q - denge(y.s.a, y.s.b, y.s.L)) <= 1.01,
      fark: (y) => (y.q > denge(y.s.a, y.s.b, y.s.L) ? "Boncuk sola kaydı" : "Boncuk sağa kaydı"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, X = (v) => 70 + 500 * v / s.L, Yk = 220, e = denge(s.a, s.b, s.L), F0 = s.a / (e * e), iyi = Math.abs(y.q - e) <= 1.01;
        if (!o.hazir && !y.veri) y.veri = iyi ? [y.q] : izle(y.q, (v) => 120 * (s.a / (v * v) - s.b / ((s.L - v) ** 2)) / F0, 4, s.L - 4, 5, 3.2);
        const x = o.hazir ? y.q : an(y.veri, u), f1 = s.a / (x * x) / F0, f2 = s.b / ((s.L - x) ** 2) / F0;
        kalem(ctx, [[X(0), Yk], [X(s.L), Yk]], TC.cizgi, 3); cetvel(ctx, 70, 500 / s.L, s.L, 326, 10, 5, "cm");
        for (const v of [0, s.L]) kalem(ctx, [[X(v), Yk + 22], [X(v), 324]], alfaRenk(TC.cizgi, 0.4), 1.3, { kesik: [4, 5] });
        olcuYatay(ctx, 290, X(0), X(x), TC.konum); etiket(ctx, `*x* = ${nb(x, "cm", 0)}`, (X(0) + X(x)) / 2, 268, TC.konum);
        if (!o.hazir) { ok(ctx, X(x), Yk - 40, X(x) + kisa(60 * f1, 140), Yk - 40, TC.kuvvet, 4); ok(ctx, X(x), Yk - 58, X(x) - kisa(60 * f2, 140), Yk - 58, TC.kuvvet, 4); }
        yukluKure(ctx, X(0), Yk, 1, 20); yukluKure(ctx, X(s.L), Yk, 1, 20);
        etiket(ctx, `*q*₁ = ${isaretli(s.a)}`, 40, Yk - 40, yukRengi(1), "leading"); etiket(ctx, `*q*₂ = ${isaretli(s.b)}`, 604, Yk - 40, yukRengi(1), "trailing");
        if (o.hazir) tutamak(ctx, X(x), Yk, 6 + o.nefes, TC.konum); yukluKure(ctx, X(x), Yk, 1, 13); etiket(ctx, `*L* = ${nb(s.L, "cm")}`, 24, 78, TC.cizgi, "leading");
        return [X(x), Yk];
      },
      okuma: (y, b) => [{ ad: "*q*₁ ve *q*₂", deger: `${y.s.a} ve ${y.s.b}`, birim: "μC" }, { ad: "Bırakılan yer *x*", deger: say(y.q), birim: "cm" }, { ad: "Denge yeri", deger: b ? say(denge(y.s.a, y.s.b, y.s.L)) : "?", birim: "cm" }] },
  ],
});
