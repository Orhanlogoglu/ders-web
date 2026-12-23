// "Alanı ayarla" oyunu (11. sınıf, Elektriksel Alan; web'e özel, 2026-12-23): deneme yükünün yeri, alanın sıfır olduğu yer; ek: levhalar arasında duran damla, kapıdan geçen parçacık.
// E = 9·Q/d² (N/C; Q nC, d m), F = q·E (nN). Levhalar: a = q·E/m; μg ile nC alınınca q/m birimi C/kg olur.
import { TC, kalem, ok, etiket, yaz, alfaRenk, olcuYatay, yukRengi, yukIsareti, kutu, yorunge } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { yukluKure, cetvel, otur } from "./coulombGame.js";

// ---------- Fizik ----------
export const alan = (Q, d) => 9 * Math.abs(Q) / (d * d);
export const yer = (Q, E) => Math.sqrt(9 * Math.abs(Q) / E);
/** Eksen üzerinde x noktasındaki bileşke alan (+x yönü artı). yukler: [[konum, Q]…] */
export const bileske = (x, yukler) => yukler.reduce((t, [p, Q]) => t + 9 * Q * Math.sign(x - p) / ((x - p) ** 2), 0);
/** Zıt işaretli iki yükün dışında, alanın sıfır olduğu yer (küçük yükün tarafında). */
export function sifirYeri([[p1, Q1], [p2, Q2]]) { const [k, K] = Math.abs(Q1) < Math.abs(Q2) ? [[p1, Q1], [p2, Q2]] : [[p2, Q2], [p1, Q1]], L = Math.abs(p2 - p1); return k[0] + Math.sign(k[0] - K[0]) * L / (Math.sqrt(Math.abs(K[1] / k[1])) - 1); }
export const dengeAlani = (m, q) => 10 * m / q;                                  // kN/C; m mg, q nC, g = 10 m/s²
const SURE = 0.2 / 100;                                                           // 20 cm'lik levha, 100 m/s
export const sapma = (q, m, E) => 100 * 0.5 * (q / m) * E * 1000 * SURE * SURE;    // cm; q nC, m μg, E kN/C
export const sapmaAlani = (q, m, y) => y / sapma(q, m, 1);

// ---------- Çizim ----------
const isaretli = (q, b) => (q > 0 ? "+" : "−") + nb(Math.abs(q), b);
function levha(ctx, x0, x1, y, isaret) { kutu(ctx, x0, y - 9, x1 - x0, 18, { renk: yukRengi(isaret), dolgu: alfaRenk(yukRengi(isaret), 0.2) }); const n = Math.round((x1 - x0) / 40); for (let i = 0; i < n; i++) yukIsareti(ctx, x0 + (i + 0.5) * (x1 - x0) / n, y, isaret, 6); }
function duzgunAlan(ctx, x0, x1, y0, y1) { const n = Math.round((x1 - x0) / 50); for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; ok(ctx, x, y0, x, y1, alfaRenk(TC.konum, 0.3), 1.5); } }
const X0 = 92, P = 80, YK = 236;
const E0 = 50, PE = 54, YE = 226; // 2. bölümün ekseni

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Alanı ayarla", formuller: ["*E* = *k*·*Q* / *d*²", "*F* = *q*·*E*", "*Q* nC, *d* m ise *E* = 9·*Q* / *d*² (N/C)"],
  bolumler: [
    { ad: "Deneme yükü", sayilar: [{ Q: 4, q: 2, F: 18 }, { Q: 9, q: 3, F: 27 }, { Q: -4, q: 3, F: 12 }, { Q: 8, q: 2, F: 4 }, { Q: -1, q: 1, F: 9 }],
      gorev: (s) => `Deneme yüküne ${nb(s.F, "nN")} etki etsin: doğru yere sürükle.`, dugme: "ÖLÇ", basari: "Doğru yer!", kart: [296, 66, 330],
      ipucu: (s) => [`Önce alan: *E* = *F* / *q* = ${say(s.F)} / ${s.q}`, `*E* = ${nb(s.F / s.q, "N/C")}`, `*d*² = 9·${Math.abs(s.Q)} / ${say(s.F / s.q)}`],
      cozum: (s) => `*E* = ${s.F}/${s.q} = ${nb(s.F / s.q, "N/C")},  *d*² = ${9 * Math.abs(s.Q)}/${say(s.F / s.q)} = ${say(9 * Math.abs(s.Q) * s.q / s.F)},  *d* = ${nb(yer(s.Q, s.F / s.q), "m")}`,
      ilk: () => 4.5, surukle: (y, px) => adimla((px - X0) / P, 0.1, 0.6, 6.4), sure: (y) => otur(y, yer(y.s.Q, y.s.F / y.s.q), 1.6, 0.11), iyi: (y) => Math.abs(y.q - yer(y.s.Q, y.s.F / y.s.q)) <= 0.11,
      fark: (y) => `${nb(y.s.q * alan(y.s.Q, y.q), "nN", 1)} ölçüldü: ${y.q > yer(y.s.Q, y.s.F / y.s.q) ? "uzak" : "yakın"} kaldı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, x = X0 + y.q * P, yon = Math.sign(s.Q), E = alan(s.Q, y.q), k = E * s.q / s.F, p = Math.min(u / 1.2, 1);
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.26, c = Math.cos(a), t = Math.sin(a), n = [[24, 56], [56, 24]][yon > 0 ? 0 : 1]; ok(ctx, X0 + c * n[0], YK + t * n[0], X0 + c * n[1], YK + t * n[1], alfaRenk(TC.konum, 0.6), 1.8); }
        cetvel(ctx, X0, P, 6, 334, 1, 0.5, "m"); for (const q of [X0, x]) kalem(ctx, [[q, YK + 22], [q, 332]], alfaRenk(TC.cizgi, 0.4), 1.3, { kesik: [4, 5] });
        olcuYatay(ctx, 312, X0, x, TC.konum); etiket(ctx, `*d* = ${nb(y.q, "m", 1)}`, (X0 + x) / 2, 290, TC.konum);
        if (!o.hazir) { const L = Math.min(62 * k, 120) * p; if (L > 5) { ok(ctx, x, YK - 38, x + yon * L, YK - 38, TC.kuvvet, 4); } }
        if (o.hazir) tutamak(ctx, x, YK, 6 + o.nefes, TC.konum); yukluKure(ctx, X0, YK, yon, 21); yukluKure(ctx, x, YK, 1, 13);
        [[`*Q* = ${isaretli(s.Q, "nC")}`, yukRengi(yon)], [`deneme yükü *q* = +${nb(s.q, "nC")}`, yukRengi(1)], [`istenen *F* = ${nb(s.F, "nN")}`, TC.kuvvet]].forEach(([m, r], i) => etiket(ctx, m, 24, 76 + 29 * i, r, "leading"));
        if (!o.hazir) { etiket(ctx, `*E* = ${nb(E * p, "N/C", 1)}`, 604, 92, TC.konum, "trailing"); etiket(ctx, `*F* = ${nb(E * s.q * p, "nN", 1)}`, 604, 122, TC.kuvvet, "trailing"); }
        return [x, YK];
      },
      okuma: (y, b) => [{ ad: "Uzaklık *d*", deger: say(y.q, 1), birim: "m" }, { ad: "Alan *E*", deger: b ? say(alan(y.s.Q, y.q), 1) : "?", birim: "N/C" }, { ad: "Kuvvet *F*", deger: b ? say(y.s.q * alan(y.s.Q, y.q), 1) : "?", birim: "nN" }] },
    { ad: "Sıfır alan", sayilar: [[[1, 4], [4, -1]], [[6, -1], [9, 4]], [[1, 9], [5, -1]], [[7, 1], [9, -4]], [[1, -9], [3, 4]]],
      gorev: "Alanın sıfır olduğu yeri bul: noktayı eksende sürükle.", dugme: "ÖLÇ", basari: "Burada alan sıfır!", kart: [296, 66, 330],
      ipucu: (s) => { const [k, K] = [...s].map((a) => Math.abs(a[1])).sort((a, b) => a - b); return ["Aranan yer yüklerin dışında", "Küçük yükün tarafına bak", `Uzaklıkların oranı √${K} : √${k}`]; },
      cozum: (s) => { const x = sifirYeri(s), d = s.map((a) => Math.abs(x - a[0])); return `${Math.abs(s[0][1])}/${say(d[0])}² = ${Math.abs(s[1][1])}/${say(d[1])}²:  alanlar eşit ve zıt yönlü,  *x* = ${nb(x, "m")}`; },
      ilk: (s) => (s[0][0] + s[1][0]) / 2, surukle(y, px) { const v = adimla((px - E0) / PE, 0.1, 0, 10), c = y.s.find((a) => Math.abs(v - a[0]) < 0.6); return c ? c[0] + (v < c[0] ? -0.6 : 0.6) : v; }, sure: (y) => otur(y, sifirYeri(y.s), 1.6, 0.11), iyi: (y) => Math.abs(y.q - sifirYeri(y.s)) <= 0.11,
      fark: (y) => `Bileşke alan ${bileske(y.q, y.s) > 0 ? "sağa" : "sola"} doğru`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, X = (v) => E0 + PE * v, x = X(y.q), p = Math.min(u / 1.2, 1), e = s.map(([a, Q]) => 9 * Q * Math.sign(y.q - a) / ((y.q - a) ** 2)), enb = Math.max(Math.abs(e[0]), Math.abs(e[1])), L = (v) => Math.sign(v) * 95 * Math.abs(v) / enb * p * Math.min(1, ((v < 0 ? x : w - x) - 14) / 95);
        kalem(ctx, [[X(0), YE], [X(10), YE]], alfaRenk(TC.cizgi, 0.5), 1.6, { kesik: [7, 6] }); cetvel(ctx, E0, PE, 10, 330, 1, 0.5, "m"); kalem(ctx, [[x, YE + 14], [x, 328]], TC.konum, 1.5, { kesik: [4, 5] });
        for (const [a, Q] of s) { yukluKure(ctx, X(a), YE, Math.sign(Q), 20); etiket(ctx, isaretli(Q, "nC"), X(a), YE + 42, yukRengi(Q)); }
        if (!o.hazir) e.forEach((v, i) => { const q = L(v), Y = YE - 40 - 30 * i; if (Math.abs(q) > 5) { ok(ctx, x, Y, x + q, Y, yukRengi(s[i][1]), 4); } etiket(ctx, i ? "*E*₂" : "*E*₁", x - Math.sign(v) * 22, Y, yukRengi(s[i][1])); });
        if (o.hazir) tutamak(ctx, x, YE, o.nefes, TC.konum); ctx.beginPath(); ctx.arc(x, YE, 6, 0, 7); ctx.fillStyle = TC.konum; ctx.fill();
        etiket(ctx, `*x* = ${nb(y.q, "m", 1)}`, 24, 78, TC.konum, "leading"); if (o.bitti) etiket(ctx, `*E*₁ = ${nb(Math.abs(e[0]), "N/C", 1)},  *E*₂ = ${nb(Math.abs(e[1]), "N/C", 1)}`, 24, 108, TC.cizgi, "leading");
        return [x, YE];
      },
      okuma: (y, b) => [{ ad: "Yükler", deger: y.s.map((a) => (a[1] > 0 ? "+" : "−") + Math.abs(a[1])).join(" ve "), birim: "nC" }, { ad: "Nokta *x*", deger: say(y.q, 1), birim: "m" }, { ad: "Bileşke alan", deger: b ? say(Math.abs(bileske(y.q, y.s)), 1) : "?", birim: "N/C" }] },
    { ad: "Ek: damla", sayilar: [{ m: 2, q: 1 }, { m: 6, q: 2 }, { m: 3, q: 3 }, { m: 8, q: 2 }, { m: 4, q: 1 }],
      gorev: "Damla havada dursun: sarı alan okunu çek.", dugme: "BIRAK", basari: "Damla havada duruyor!", kart: [24, 116, 280],
      ipucu: (s) => ["Denge: *q*·*E* = *m*·*g*", `*m*·*g* = ${s.m}·10⁻⁶·10 = ${s.m}·10⁻⁵${"\u202f"}N`, `*E* = ${s.m}·10⁻⁵ / (${s.q}·10⁻⁹)`],
      cozum: (s) => `*E* = *m*·*g* / *q* = ${s.m}·10⁻⁵ / (${s.q}·10⁻⁹) = ${say(dengeAlani(s.m, s.q))}·10³${"\u202f"}N/C`,
      ilk: () => 5, surukle: (y, px, py) => adimla((330 - py) / 4.6, 1, 0, 50), sure: (y) => otur(y, dengeAlani(y.s.m, y.s.q), 2.4), iyi: (y) => Math.abs(y.q - dengeAlani(y.s.m, y.s.q)) <= 1.01,
      fark: (y) => (y.q > dengeAlani(y.s.m, y.s.q) ? "Alan büyük: damla yükseldi" : "Alan küçük: damla düştü"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, r = y.q / dengeAlani(s.m, s.q), iyi = Math.abs(y.q - dengeAlani(s.m, s.q)) <= 1.01, X = 330, Y = Math.min(Math.max(222 - (iyi ? 0 : 55 * (r - 1) * u * u), 124), 320);
        levha(ctx, 120, 480, 98, -1); levha(ctx, 120, 480, 346, 1); if (y.q > 0) duzgunAlan(ctx, 120, 480, 332, 114);
        ok(ctx, 590, 330, 590, 330 - Math.max(4.6 * y.q, 12), TC.konum, 5); etiket(ctx, `*E* = ${say(y.q)}·10³${"\u202f"}N/C`, 622, 362, TC.konum, "trailing"); if (o.hazir) tutamak(ctx, 590, 330 - Math.max(4.6 * y.q, 12), o.nefes, TC.konum);
        ok(ctx, X, Y, X, Y + 58, TC.kuvvet, 4); etiket(ctx, "*m*·*g*", X + 14, Y + 40, TC.kuvvet, "leading"); if (!o.hazir && r > 0.05) { ok(ctx, X, Y, X, Y - Math.min(58 * r, 90, Y - 88), TC.kuvvet, 4); etiket(ctx, "*q*·*E*", X + 14, Y - 34, TC.kuvvet, "leading"); }
        yukluKure(ctx, X, Y, 1, 12); etiket(ctx, `*m* = ${nb(s.m, "mg")}`, 24, 250, TC.cizgi, "leading"); etiket(ctx, `*q* = +${nb(s.q, "nC")}`, 24, 280, yukRengi(1), "leading");
        return [X, Y];
      },
      okuma: (y, b) => [{ ad: "Kütle *m*", deger: say(y.s.m), birim: "mg" }, { ad: "Alan *E*", deger: say(y.q), birim: "kN/C" }, { ad: "Gereken alan", deger: b ? say(dengeAlani(y.s.m, y.s.q)) : "?", birim: "kN/C" }] },
    { ad: "Ek: kapı", sayilar: [{ q: 1, m: 1, y: 2 }, { q: -1, m: 1, y: 4 }, { q: 1, m: 2, y: 3 }, { q: -2, m: 1, y: 4 }, { q: 3, m: 1, y: 3 }],
      gorev: "Parçacık kapıdan geçsin: sarı alan okunu çek.", dugme: "GÖNDER", basari: "Kapıdan geçti!", kart: [140, 116, 340],
      ipucu: (s) => ["*t* = 0,2 / 100 = 2·10⁻³ s,  *y* = ½·*a*·*t*²", `*a* = 2·${say(s.y / 100)} / (2·10⁻³)² = ${say(s.y / 2)}·10⁴${"\u202f"}m/s²`, "*E* = *m*·*a* / *q*"],
      cozum: (s) => `*a* = ${say(s.y / 2)}·10⁴${"\u202f"}m/s²,  *E* = *m*·*a* / *q* = ${say(sapmaAlani(Math.abs(s.q), s.m, s.y))}·10³${"\u202f"}N/C`,
      ilk: () => 2, surukle: (y, px, py) => adimla((py - 112) / 5, 1, 0, 42), sure: () => 2.2, iyi: (y) => Math.abs(y.q - sapmaAlani(Math.abs(y.s.q), y.s.m, y.s.y)) <= 0.6,
      fark: (y) => (y.q > sapmaAlani(Math.abs(y.s.q), y.s.m, y.s.y) ? "Alan büyük: fazla saptı" : "Alan küçük: az saptı"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, yon = Math.sign(s.q), xa = 130, xb = 530, Y0 = 214, son = sapma(Math.abs(s.q), s.m, y.q), sn = son > 4.4 ? Math.sqrt(4.4 / son) : 1, f = Math.min(u / 2, sn), yol = (k) => [xa + (xb - xa) * k, Y0 + yon * 20 * son * k * k], [px, py] = yol(o.hazir ? 0 : f), kY = Y0 + yon * 20 * s.y;
        levha(ctx, xa, xb, 104, 1); levha(ctx, xa, xb, 324, -1); if (y.q > 0) duzgunAlan(ctx, xa, xb, 118, 308);
        kalem(ctx, [[xa, Y0], [xb, Y0]], alfaRenk(TC.cizgi, 0.45), 1.4, { kesik: [6, 6] });
        kalem(ctx, [[546, 96], [546, kY - 14]], TC.cizgi, 5); kalem(ctx, [[546, kY + 14], [546, 334]], TC.cizgi, 5); kalem(ctx, [[552, Y0], [574, Y0]], TC.cizgi, 1.4); kalem(ctx, [[552, kY], [574, kY]], TC.cizgi, 1.4); etiket(ctx, `*y* = ${nb(s.y, "cm")}`, 556, (Y0 + kY) / 2, TC.konum, "leading");
        ok(ctx, 44, 112, 44, 112 + Math.max(5 * y.q, 12), TC.konum, 5); if (o.hazir) tutamak(ctx, 44, 112 + Math.max(5 * y.q, 12), o.nefes, TC.konum); etiket(ctx, `*E* = ${say(y.q)}·10³${"\u202f"}N/C`, 24, 78, TC.konum, "leading");
        if (!o.hazir) yorunge(ctx, Array.from({ length: 41 }, (_, i) => yol(sn * i / 40)), Array.from({ length: 41 }, (_, i) => yol(f * i / 40)), yukRengi(yon));
        const bx = o.bitti && o.iyi ? 562 : px; if (o.hazir) ok(ctx, xa + 14, Y0, xa + 66, Y0, TC.hiz, 3.6); yukluKure(ctx, bx, py, yon, 10);
        etiket(ctx, `*q* = ${isaretli(s.q, "nC")},  *m* = ${nb(s.m, "μg")},  *v* = ${nb(100, "m/s")}`, 330, 362, TC.cizgi); 
        return [bx, py];
      },
      okuma: (y, b) => [{ ad: "Levha boyu", deger: "20", birim: "cm" }, { ad: "Alan *E*", deger: say(y.q), birim: "kN/C" }, { ad: "Sapma", deger: b ? say(Math.min(sapma(Math.abs(y.s.q), y.s.m, y.q), 4.4), 1) : "?", birim: "cm" }] },
  ],
});
