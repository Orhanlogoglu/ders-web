// "Tellerin alanı" oyunu (11. sınıf, Manyetik Alan; web'e özel, 2026-12-23): tek telde uzaklık, iki telde sıfır alan, dik alanların bileşkesi, üç tel.
// B = 2k·I/d, k = 10⁻⁷ N/A²; I amper, d cm alınınca B = 20·I/d (μT). Akım işareti: + okuyucuya (⊙), − sayfaya (⊗). ⊙ telin sağında alan yukarı.
import { TC, kalem, ok, etiket, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, sayfaya, cetvel, otur } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const alan = (I, d) => 20 * Math.abs(I) / d;
export const uzaklik = (I, B) => 20 * Math.abs(I) / B;
/** Teller bir eksende; x noktasındaki bileşke alan (yukarı +, μT). teller: [[konum, I]…] */
export const bileske = (x, teller) => teller.reduce((t, [p, I]) => t + 20 * I / (x - p), 0);
export const sifirYeri = ([[p1, I1], [p2, I2]]) => (I1 * p2 + I2 * p1) / (I1 + I2);
export const dikUzaklik = (s) => uzaklik(s.I2, Math.sqrt(s.B ** 2 - alan(s.I1, s.d1) ** 2));
export const ucuncuYer = (s) => 6 + s.I3 / (s.t.reduce((t, [p, I]) => t + I / (6 - p), 0));

// ---------- Çizim ----------
const X0 = 60, PX = 43, YE = 226, X = (v) => X0 + PX * v, uT = (v, b = 1) => nb(v, "μT", b);
const teli = (ctx, v, I, ad, altta = true) => { sayfaya(ctx, X(v), YE, I, 17, AKIM); if (altta) etiket(ctx, `${ad} = ${nb(Math.abs(I), "A")}`, X(v), YE + 40, AKIM); };
/** Noktadaki dik alan okları: her telinki yan yana. */
function oklar(ctx, x, alanlar, p) { const enb = Math.max(...alanlar.map(Math.abs)); alanlar.forEach((b, i) => { const X1 = x + (i - (alanlar.length - 1) / 2) * 17, L = 84 * Math.abs(b) / enb * p; if (L > 5) ok(ctx, X1, YE, X1, YE - Math.sign(b) * L, ALAN, 3.6); }); }
const nokta = (ctx, x, y) => { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = TC.cizgi; ctx.fill(); };
const eksen = (ctx) => { kalem(ctx, [[X(0), YE], [X(12), YE]], alfaRenk(TC.cizgi, 0.45), 1.5, { kesik: [7, 6] }); cetvel(ctx, X0, PX, 12, 340, 2, 1, "cm"); };
const kacin = (v, teller) => { const t = teller.find((a) => Math.abs(v - a[0]) < 0.7); return t ? t[0] + (v < t[0] ? -0.7 : 0.7) : v; };
const yonu = (b) => (b > 0 ? "yukarı" : "aşağı");
const KY = 116, KX = 340, KP = 36; // 3. bölüm: P noktası ve ölçek

// 5. bölüm (öğretmen notu 2026-12-24): aynı düzlemde kesişen tellerin ortası. Akım + çevreyi saat yönünün tersine dolaşır: merkezde ⊙.
const cevreAlan = (s, q) => [...s.I, q].reduce((t, I, i) => t + 20 * I / s.d[i], 0), cevreAkim = (s) => (s.B - cevreAlan(s, 0)) * s.d[s.d.length - 1] / 20;
const isaretli = (b) => (Math.abs(b) < 0.05 ? uT(0) : `${uT(Math.abs(b))} ${b > 0 ? "⊙" : "⊗"}`);
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Tellerin alanı", formuller: ["*B* = 2*k*·*I* / *d*", "*d* cm ise *B* = 20·*I* / *d* (μT)"],
  bolumler: [
    { ad: "Tek tel", sayilar: [{ I: 5, B: 20 }, { I: -2, B: 10 }, { I: 6, B: 15 }, { I: -3, B: 20 }, { I: 10, B: 20 }],
      gorev: (s) => `Ölçer ${uT(s.B)} göstersin: onu doğru uzaklığa sürükle.`, dugme: "ÖLÇ", basari: "Doğru uzaklık!", kart: [296, 66, 330],
      ipucu: (s) => ["Alan uzaklıkla ters orantılı", "*d* = 20·*I* / *B*", `*d* = 20·${Math.abs(s.I)} / ${s.B}`], cozum: (s) => `*d* = 20·${Math.abs(s.I)} / ${s.B} = ${nb(uzaklik(s.I, s.B), "cm")}`,
      ilk: () => 9, surukle: (y, px) => adimla((px - X0) / PX, 0.1, 1, 12), sure: (y) => otur(y, uzaklik(y.s.I, y.s.B), 1.6, 0.21), iyi: (y) => Math.abs(y.q - uzaklik(y.s.I, y.s.B)) <= 0.21,
      fark: (y) => `${uT(alan(y.s.I, y.q))} ölçüldü: ${y.q > uzaklik(y.s.I, y.s.B) ? "uzak" : "yakın"} kaldı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, x = X(y.q), p = Math.min(u / 1.2, 1), b = alan(s.I, y.q) * Math.sign(s.I), yk = Math.sign(s.I);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 62, w, 262); ctx.clip();
        for (const r of [1.4, 2.4, 4, 6.5]) { const R = r * PX; kalem(ctx, Array.from({ length: 73 }, (_, i) => [X0 + R * Math.cos(i * Math.PI / 36), YE - R * Math.sin(i * Math.PI / 36)]), alfaRenk(ALAN, 0.42), 1.5); const a = -0.5, q = a + yk * 0.09; ok(ctx, X0 + R * Math.cos(a), YE - R * Math.sin(a), X0 + R * Math.cos(q), YE - R * Math.sin(q), alfaRenk(ALAN, 0.7), 1.6); }
        ctx.restore(); eksen(ctx); teli(ctx, 0, s.I, "*I*"); olcuYatay(ctx, 308, X0, x, TC.cizgi); etiket(ctx, `*d* = ${nb(y.q, "cm", 1)}`, (X0 + x) / 2 + 26, 290, TC.cizgi);
        if (o.hazir) tutamak(ctx, x, YE, 2 + o.nefes, ALAN); else { const L = Math.min(62 * Math.abs(b) / s.B, 130) * p; if (L > 5) ok(ctx, x, YE, x, YE - Math.sign(b) * Math.min(L, b > 0 ? 130 : 78), ALAN, 4.5); }
        nokta(ctx, x, YE); etiket(ctx, `istenen ${uT(s.B)}`, 150, 78, ALAN, "leading"); if (!o.hazir) etiket(ctx, `*B* = ${uT(Math.abs(b) * p)}`, 150, 108, ALAN, "leading");
        return [x, YE];
      },
      okuma: (y, b) => [{ ad: "Akım *I*", deger: `${Math.abs(y.s.I)}`, birim: "A" }, { ad: "Uzaklık *d*", deger: say(y.q, 1), birim: "cm" }, { ad: "Alan *B*", deger: b ? say(alan(y.s.I, y.q), 1) : "?", birim: "μT" }] },
    { ad: "Sıfır alan", sayilar: [[[2, 1], [8, 2]], [[2, 6], [6, -2]], [[1, 3], [10, 6]], [[4, -1], [8, 3]], [[2, -6], [10, -2]]],
      gorev: "Pusula sapmasın: alanın sıfır olduğu yeri bul.", dugme: "ÖLÇ", basari: "Burada alan sıfır!", kart: [296, 66, 330],
      ipucu: (s) => [s[0][1] * s[1][1] > 0 ? "Aynı yön: tellerin arasında" : "Zıt yön: tellerin dışında", "*I*₁ / *d*₁ = *I*₂ / *d*₂", `*d*₁ : *d*₂ = ${Math.abs(s[0][1])} : ${Math.abs(s[1][1])}`],
      cozum: (s) => { const x = sifirYeri(s), d = s.map((a) => Math.abs(x - a[0])); return `${Math.abs(s[0][1])}/${say(d[0])} = ${Math.abs(s[1][1])}/${say(d[1])}:  alanlar eşit ve zıt yönlü,  *x* = ${nb(x, "cm")}`; },
      ilk: (s) => (s[0][0] + s[1][0]) / 2, surukle: (y, px) => kacin(adimla((px - X0) / PX, 0.1, 0, 12), y.s), sure: (y) => otur(y, sifirYeri(y.s), 1.6, 0.16), iyi: (y) => Math.abs(y.q - sifirYeri(y.s)) <= 0.16,
      fark: (y) => `Bileşke alan ${yonu(bileske(y.q, y.s))}: ${uT(Math.abs(bileske(y.q, y.s)))}`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, x = X(y.q); eksen(ctx); kalem(ctx, [[x, YE + 10], [x, 338]], alfaRenk(ALAN, 0.7), 1.4, { kesik: [4, 5] }); s.forEach(([v, I], i) => teli(ctx, v, I, i ? "*I*₂" : "*I*₁"));
        if (o.hazir) tutamak(ctx, x, YE, 2 + o.nefes, ALAN); else oklar(ctx, x, s.map((t) => bileske(y.q, [t])), Math.min(u / 1.2, 1)); nokta(ctx, x, YE);
        etiket(ctx, `*x* = ${nb(y.q, "cm", 1)}`, 24, 78, ALAN, "leading"); if (o.bitti) etiket(ctx, `*B*₁ = ${uT(Math.abs(bileske(y.q, [s[0]])))},  *B*₂ = ${uT(Math.abs(bileske(y.q, [s[1]])))}`, 24, 108, TC.cizgi, "leading");
        return [x, YE];
      },
      okuma: (y, b) => [{ ad: "Akımlar", deger: `${Math.abs(y.s[0][1])} ve ${Math.abs(y.s[1][1])}`, birim: "A" }, { ad: "Nokta *x*", deger: say(y.q, 1), birim: "cm" }, { ad: "Bileşke alan", deger: b ? say(Math.abs(bileske(y.q, y.s)), 1) : "?", birim: "μT" }] },
    { ad: "Dik alanlar", sayilar: [{ I1: 6, d1: 4, I2: 10, B: 50 }, { I1: 4, d1: 2, I2: 9, B: 50 }, { I1: 3, d1: 2, I2: 8, B: 50 }, { I1: 6, d1: 2, I2: 12, B: 100 }, { I1: 8, d1: 2, I2: 9, B: 100 }],
      gorev: (s) => `P'de bileşke alan ${uT(s.B)} olsun: alttaki teli sürükle.`, dugme: "ÖLÇ", basari: "Bileşke tam istenen kadar!", kart: [24, 230, 260],
      ipucu: (s) => [`*B*₁ = 20·${s.I1} / ${s.d1} = ${uT(alan(s.I1, s.d1))}`, "*B*² = *B*₁² + *B*₂²", `*B*₂ = ${uT(Math.sqrt(s.B ** 2 - alan(s.I1, s.d1) ** 2))}`],
      cozum: (s) => { const b1 = alan(s.I1, s.d1), b2 = Math.sqrt(s.B ** 2 - b1 * b1); return `*B*₂ = √(${s.B}² − ${say(b1)}²) = ${say(b2)},  *d*₂ = 20·${s.I2} / ${say(b2)} = ${nb(dikUzaklik(s), "cm")}`; },
      ilk: () => 2, surukle: (y, px, py) => adimla((py - KY) / KP, 0.1, 1.5, 7), sure: (y) => otur(y, dikUzaklik(y.s), 2, 0.11), iyi: (y) => Math.abs(y.q - dikUzaklik(y.s)) <= 0.11,
      fark: (y) => `Bileşke ${uT(Math.hypot(alan(y.s.I1, y.s.d1), alan(y.s.I2, y.q)))} oldu`,
      sahne(ctx, w, y, u, o) {
        // tel 1 P'nin solunda (⊙): P'de alan yukarı; tel 2 P'nin altında (⊗): P'de alan sağa
        const s = y.s, b1 = alan(s.I1, s.d1), b2 = alan(s.I2, y.q), k = 78 / s.B, p = Math.min(u / 0.9, 1), r = Math.min(Math.max(u / 0.9 - 1, 0), 1), x1 = KX - KP * s.d1, y2 = KY + KP * y.q, PY = KY + 24, L1 = Math.min(b1 * k, 64) , L2 = Math.min(b2 * k, 130);
        const Y = (v) => v + 24;
        kalem(ctx, [[x1, PY], [KX, PY], [KX, Y(y2)]], alfaRenk(TC.cizgi, 0.5), 1.5, { kesik: [6, 6] }); sayfaya(ctx, x1, PY, 1, 16, AKIM); etiket(ctx, `*I*₁ = ${nb(s.I1, "A")}`, x1 - 26, PY, AKIM, "trailing"); etiket(ctx, `*d*₁ = ${nb(s.d1, "cm")}`, (x1 + KX) / 2, PY + 24, TC.cizgi);
        if (o.hazir) tutamak(ctx, KX, Y(y2), 10 + o.nefes, ALAN); sayfaya(ctx, KX, Y(y2), -1, 16, AKIM); etiket(ctx, `*I*₂ = ${nb(s.I2, "A")}`, KX - 30, Y(y2), AKIM, "trailing"); olcuDusey(ctx, KX + 40, PY, Y(y2), ALAN); etiket(ctx, `*d*₂ = ${nb(y.q, "cm", 1)}`, KX + 54, (PY + Y(y2)) / 2 + 12, ALAN, "leading");
        if (!o.hazir) {
          ok(ctx, KX, PY, KX, PY - L1 * p, ALAN, 3.6); ok(ctx, KX, PY, KX + L2 * p, PY, ALAN, 3.6);
          if (r > 0) { kalem(ctx, [[KX, PY - L1], [KX + L2, PY - L1], [KX + L2, PY]], alfaRenk(TC.cizgi, 0.6 * r), 1.4, { kesik: [5, 5] }); ok(ctx, KX, PY, KX + L2 * r, PY - L1 * r, TC.kuvvet, 4.4); }
          etiket(ctx, `*B*₁ = ${uT(b1)}`, 622, 186, ALAN, "trailing"); etiket(ctx, `*B*₂ = ${uT(b2)}`, 622, 216, ALAN, "trailing"); if (r >= 1) etiket(ctx, `*B* = ${uT(Math.hypot(b1, b2))}`, 622, 246, TC.kuvvet, "trailing");
        }
        nokta(ctx, KX, PY); etiket(ctx, "P", KX - 18, PY - 20, TC.cizgi); etiket(ctx, `istenen *B* = ${uT(s.B)}`, 24, 78, TC.kuvvet, "leading");
        return [KX, PY];
      },
      okuma: (y, b) => [{ ad: "*B*₁", deger: b ? say(alan(y.s.I1, y.s.d1), 1) : "?", birim: "μT" }, { ad: "*B*₂", deger: b ? say(alan(y.s.I2, y.q), 1) : "?", birim: "μT" }, { ad: "Bileşke *B*", deger: b ? say(Math.hypot(alan(y.s.I1, y.s.d1), alan(y.s.I2, y.q)), 1) : "?", birim: "μT" }] },
    { ad: "Üç tel", sayilar: [{ t: [[2, 2], [4, 1]], I3: 3 }, { t: [[1, 5], [4, -1]], I3: 2 }, { t: [[3, 6], [4, -2]], I3: 5 }, { t: [[2, 4], [5, 1]], I3: 6 }, { t: [[4, 6], [1, -5]], I3: 8 }],
      gorev: "P'de alan sıfır olsun: üçüncü teli doğru yere sürükle.", dugme: "ÖLÇ", basari: "Üç alan birbirini götürdü!", kart: [296, 66, 330],
      ipucu: (s) => { const e = s.t.map(([p, I]) => 20 * I / (6 - p)); return [`P'de ${uT(Math.abs(e[0]))} ve ${uT(Math.abs(e[1]))}`, e[0] * e[1] > 0 ? "Aynı yönlüler: toplanır" : "Zıt yönlüler: çıkarılır", `Üçüncü telden ${uT(Math.abs(e[0] + e[1]))} gerek`]; },
      cozum: (s) => { const n = Math.abs(s.t.reduce((t, [p, I]) => t + 20 * I / (6 - p), 0)); return `*d*₃ = 20·${s.I3} / ${say(n)} = ${nb(20 * s.I3 / n, "cm")},  *x* = ${nb(ucuncuYer(s), "cm")}`; },
      ilk: () => 7.5, surukle: (y, px) => adimla((px - X0) / PX, 0.1, 7, 12), sure: (y) => otur(y, ucuncuYer(y.s), 1.6, 0.16), iyi: (y) => Math.abs(y.q - ucuncuYer(y.s)) <= 0.16,
      fark: (y) => { const b = bileske(6, [...y.s.t, [y.q, y.s.I3]]); return `Bileşke alan ${yonu(b)}: ${uT(Math.abs(b))}`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, hepsi = [...s.t, [y.q, s.I3]]; eksen(ctx); s.t.forEach(([v, I], i) => { sayfaya(ctx, X(v), YE, I, 17, AKIM); etiket(ctx, `${i ? "*I*₂" : "*I*₁"} = ${nb(Math.abs(I), "A")}`, X(v), YE + (i ? 40 : 68), AKIM); });
        if (o.hazir) tutamak(ctx, X(y.q), YE, 11 + o.nefes, ALAN); sayfaya(ctx, X(y.q), YE, s.I3, 17, AKIM); etiket(ctx, `*I*₃ = ${nb(s.I3, "A")}`, X(y.q), YE + 40, AKIM);
        if (!o.hazir) oklar(ctx, X(6), hepsi.map((t) => bileske(6, [t])), Math.min(u / 1.2, 1)); nokta(ctx, X(6), YE); etiket(ctx, "P", X(6), YE + 98, TC.cizgi);
        etiket(ctx, `üçüncü tel: *x* = ${nb(y.q, "cm", 1)}`, 24, 78, ALAN, "leading");
        return [X(6), YE];
      },
      okuma: (y, b) => [{ ad: "P noktası", deger: "6", birim: "cm" }, { ad: "Üçüncü telin P'ye uzaklığı", deger: say(y.q - 6, 1), birim: "cm" }, { ad: "P'de bileşke", deger: b ? say(Math.abs(bileske(6, [...y.s.t, [y.q, y.s.I3]])), 1) : "?", birim: "μT" }] },
    { ad: "Çevrili nokta", sayilar: [{ n: [30, 150, -90], d: [2, 2, 2], I: [2, 1], B: 0 }, { n: [90, 180, 0, -90], d: [2, 4, 4, 2], I: [3, -2, 4], B: 0 }, { n: [30, 150, -90], d: [2, 2, 2], I: [3, -1], B: 60 }, { n: [90, 180, 0, -90], d: [2, 4, 4, 2], I: [-3, 4, 2], B: 30 }, { n: [30, 150, -90], d: [2, 2, 2], I: [-2, -2], B: 20 }],
      gorev: (s) => `Ortada alan ${isaretli(s.B)} olsun: alttaki telin akımını çek.`, dugme: "ÖLÇ", basari: "Ortadaki alan tam istenen!", kart: [404, 200, 224],
      ipucu: (s) => ["Her tel: 20·*I* / *d*", "⊙ ve ⊗ zıt işaretlidir", `Ötekiler: ${isaretli(cevreAlan(s, 0))}`], cozum: (s) => `Alttaki tel: ${isaretli(s.B - cevreAlan(s, 0))},  *I* = ${nb(Math.abs(cevreAkim(s)), "A")} ${cevreAkim(s) > 0 ? "sağa" : "sola"}`,
      ilk: () => 1, surukle: (y, px) => adimla((px - 210) / 24, 1, -7, 7), sure: () => 1.6, iyi: (y) => Math.abs(y.q - cevreAkim(y.s)) < 0.1, fark: (y) => `Alan ${isaretli(cevreAlan(y.s, y.q))} oldu`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, P = [210, s.n.length === 3 ? 226 : 212], K = s.n.length === 3 ? 36 : 34, p = o.hazir ? 0 : Math.min(u / 1.2, 1);
        s.n.forEach((n, i) => { const a = n * Math.PI / 180, N = [Math.cos(a), -Math.sin(a)], t = [-Math.sin(a), -Math.cos(a)], C = [P[0] + K * s.d[i] * N[0], P[1] + K * s.d[i] * N[1]], son = i === s.n.length - 1, I = son ? y.q : s.I[i], L = s.n.length === 3 ? 140 : n % 180 ? 175 : 112, q = (v) => [C[0] + t[0] * v, C[1] + t[1] * v]; ctx.strokeStyle = TC.alt; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(...q(-L)); ctx.lineTo(...q(L)); ctx.stroke(); kalem(ctx, [q(-L), q(L)], TC.cizgi, 3.4); const k = son ? 24 * I : 26 * Math.sign(I); if (I) ok(ctx, ...q(son ? 0 : -k), ...q(k), AKIM, 5); etiket(ctx, nb(Math.abs(I), "A"), C[0] + N[0] * 30, C[1] + N[1] * 27, AKIM); if (son && o.hazir) tutamak(ctx, ...q(k), o.nefes, AKIM); if (p > 0 && I) sayfaya(ctx, P[0] + N[0] * K * s.d[i] * 0.6, P[1] + N[1] * K * s.d[i] * 0.6, I, 9, alfaRenk(ALAN, p)); });
        const b = cevreAlan(s, y.q); if (o.bitti && Math.abs(b) > 0.05) sayfaya(ctx, ...P, b, 16, TC.kuvvet); else nokta(ctx, ...P);
        etiket(ctx, `istenen ${isaretli(s.B)}`, 622, 92, TC.kuvvet, "trailing"); etiket(ctx, `${s.n.length === 3 ? "uzaklıklar" : "üst ve alt"}: ${nb(s.d[0], "cm")}`, 622, 122, TC.cizgi, "trailing"); if (s.n.length === 4) etiket(ctx, `yanlar: ${nb(s.d[1], "cm")}`, 622, 152, TC.cizgi, "trailing"); if (o.bitti) etiket(ctx, `*B* = ${isaretli(b)}`, 622, 182, ALAN, "trailing");
        return P;
      },
      okuma: (y, b) => [{ ad: "Öteki teller", deger: b ? isaretli(cevreAlan(y.s, 0)) : "?", birim: "" }, { ad: "Alttaki tel", deger: `${Math.abs(y.q)}`, birim: "A" }, { ad: "Ortadaki alan", deger: b ? isaretli(cevreAlan(y.s, y.q)) : "?", birim: "" }] },
  ],
});
