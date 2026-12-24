// "Prizmayla yönlendir" oyunu (11. sınıf Optik, Prizmalar; web'e özel, 2026-12-24): dik çıkış, sapma, tam yansıma.
import { TC, kalem, etiket, saydam } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { lamba, isin, normal, aciYay, nokta, DER } from "../sahneler/_optik.js";
import { kir } from "../sahneler/_kirilma.js";
import { cam } from "../sahneler/_prizma.js";
const X = 230, T = 100, SURE = 1.3, SIN = { 30: "0,5", 37: "0,6", 45: "0,71", 50: "0,77", 53: "0,8", 60: "0,87" }, SET = [{ A: 30, n: 1.6, i: 53 }, { A: 30, n: 1.41, i: 45 }, { A: 37, n: 1.33, i: 53 }, { A: 30, n: 1.2, i: 37 }, { A: 30, n: 1.73, i: 60 }];
const oran = (u, o) => (o.hazir ? 0 : o.bitti ? 1 : Math.max(0.01, Math.min(u / SURE, 1)));
const govde = (ctx, s) => { cam(ctx, [[X, T], [X, 330], [X + 230 * Math.tan(s.A * DER), 330]]); etiket(ctx, `*A* = ${s.A}°`, X - 12, T + 6, TC.cizgi, "trailing"); etiket(ctx, `*n* = ${say(s.n)}`, X + 12, 312, TC.hiz, "leading"); };
/** y yüksekliğinden, yatayla r derece yukarı giden iç ışının sağ yüze değdiği nokta. */
const deg = (A, y, r) => { const s = (y - T) * Math.sin(A * DER) / Math.cos((A - r) * DER); return nokta(X, y, s, r * DER); };
const nx = (v) => 400 + 210 * (v - 1);
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Prizmayla yönlendir", formuller: ["*r*₁ + *i*₂ = *A*", "*δ* = *i*₁ + *e* − *A*", "sin *c* = 1 / *n*", "sin 30° = 0,5;  sin 37° = 0,6;  sin 45° = 0,71", "sin 50° = 0,77;  sin 53° = 0,8;  sin 60° = 0,87"],
  bolumler: [
    { ad: "Dik çıkış", sayilar: SET, gorev: "Işın lambaya ulaşsın: ikinci yüzeyden dik çıkmalı.", dugme: "GÖNDER", basari: "Lamba yandı!", kart: [404, 230, 222], ipucu: (s) => [`*i*₂ = 0,  *r*₁ = *A* = ${s.A}°`, `sin *i*₁ = ${say(s.n)}·sin ${s.A}°`], cozum: (s) => `sin *i*₁ = ${say(s.n)}·${SIN[s.A]} ≈ ${SIN[s.i]},  *i*₁ = ${s.i}°`,
      ilk: () => 15, surukle: (y, px, py) => adimla(Math.atan2(py - 235, Math.max(X - px, 1)) / DER, 1, 0, 80), sure: (y) => otur(y, y.s.i, SURE, 1.01), iyi: (y) => Math.abs(y.q - y.s.i) <= 1.01, fark: (y) => (y.q < y.s.i ? "Işın lambanın altından geçti" : "Işın lambanın üstünden geçti"),
      sahne(ctx, w, y, u, o) { const s = y.s, P = [X, 235], r = o.iyi ? s.A : kir(y.q, 1, s.n), Q = deg(s.A, 235, r), c = s.A + (kir(r - s.A, s.n, 1) ?? 90), L = nokta(...deg(s.A, 235, s.A), 150, s.A * DER), A = nokta(...P, 145, (180 + y.q) * DER); govde(ctx, s); normal(ctx, ...P, 180 * DER, 150, 40); if (y.q > 5) aciYay(ctx, ...P, 60, 180 * DER, (180 + y.q) * DER, TC.konum); etiket(ctx, `*i*₁ = ${y.q}°`, 130, 213, TC.konum); lamba(ctx, ...L, 13, o.iyi ? 1 : 0); if (o.hazir) isin(ctx, [A, P]); else isin(ctx, [A, P, Q, nokta(...Q, 150, c * DER)], oran(u, o)); lamba(ctx, ...A, 11); if (o.hazir) tutamak(ctx, ...A, 3 + o.nefes, TC.konum); return L; },
      okuma: (y, b) => { const r = kir(y.q, 1, y.s.n); return [{ ad: "Gelme açısı *i*₁", deger: say(y.q), birim: "°" }, { ad: "Kırılma açısı *r*₁", deger: b ? say(r, 0) : "?", birim: "°" }, { ad: "İkinci yüzeyde *i*₂", deger: b ? say(Math.abs(y.s.A - r), 0) : "?", birim: "°" }]; } },
    { ad: "Sapma", sayilar: SET, gorev: "Işın yüzeye dik giriyor. Lambayı yoluna yerleştir.", dugme: "GÖNDER", basari: "Lamba yandı!", kart: [384, 66, 242], ipucu: (s) => [`*r*₁ = 0,  *i*₂ = *A* = ${s.A}°`, `sin *e* = ${say(s.n)}·sin ${s.A}°`, "*δ* = *e* − *A*"], cozum: (s) => `sin *e* = ${say(s.n)}·${SIN[s.A]} ≈ ${SIN[s.i]},  *e* = ${s.i}°,  *δ* = ${s.i}° − ${s.A}° = ${s.i - s.A}°`,
      ilk: () => 40, surukle: (y, px, py) => { const Q = deg(y.s.A, 200, 0); return adimla(Math.atan2(py - Q[1], Math.max(px - Q[0], 1)) / DER, 1, 0, 42); }, sure: (y) => otur(y, y.s.i - y.s.A, SURE, 1.01), iyi: (y) => Math.abs(y.q - y.s.i + y.s.A) <= 1.01, fark: (y) => (y.q > y.s.i - y.s.A ? "Işın lambanın üstünden geçti" : "Işın lambanın altından geçti"),
      sahne(ctx, w, y, u, o) { const s = y.s, Q = deg(s.A, 200, 0), L = nokta(...Q, 235, -y.q * DER), C = nokta(...Q, 275, -(o.iyi ? y.q : s.i - s.A) * DER); govde(ctx, s); kalem(ctx, [Q, [Q[0] + 270, 200]], TC.soluk, 1.6, { kesik: [6, 6] }); if (y.q > 3) aciYay(ctx, ...Q, 130, 0, -y.q * DER, TC.ivme); etiket(ctx, `*δ* = ${y.q}°`, Q[0] + 190, 180, TC.ivme); isin(ctx, [[60, 200], [X, 200]]); if (!o.hazir) isin(ctx, [[X, 200], Q, C], oran(u, o)); lamba(ctx, 60, 200, 11); lamba(ctx, ...L, 13, o.iyi ? 1 : 0); if (o.hazir) tutamak(ctx, ...L, 3 + o.nefes, TC.konum); return L; },
      okuma: (y, b) => [{ ad: "Lambanın açısı", deger: say(y.q), birim: "°" }, { ad: "Çıkış açısı *e*", deger: b ? say(y.s.i) : "?", birim: "°" }, { ad: "Sapma *δ*", deger: b ? say(y.s.i - y.s.A) : "?", birim: "°" }] },
    { ad: "Tam yansıma", sayilar: [{ f: 45, n: 1.41 }, { f: 53, n: 1.25 }, { f: 37, n: 1.67 }, { f: 60, n: 1.15 }, { f: 50, n: 1.3 }], gorev: "Işık eğik yüzeyden çıkmasın: yeten en küçük *n*?", dugme: "GÖNDER", basari: "Tam yansıma!", kart: [404, 62, 222], ipucu: (s) => ["sin *c* = 1 / *n*", `*n* = 1 / sin ${s.f}°`, `sin ${s.f}° = ${SIN[s.f]}`], cozum: (s) => `*n* = 1 / sin ${s.f}° = 1 / ${SIN[s.f]} ≈ ${say(s.n)}`,
      ilk: () => 1.05, surukle: (y, px) => adimla(1 + (px - 400) / 210, 0.01, 1.02, 2), sure: (y) => otur(y, y.s.n, SURE, 0.0151), iyi: (y) => Math.abs(y.q - y.s.n) <= 0.0151, fark: (y) => (y.q < y.s.n ? "Işık yüzeyden dışarı çıktı" : "Daha küçük *n* de yeter"),
      sahne(ctx, w, y, u, o) {
        const f = y.s.f, t = Math.tan(f * DER), H = [120 + 100 * t, 190], e = y.q > y.s.n - 0.0151 ? null : kir(f, y.q, 1), d = [-Math.cos(2 * f * DER), Math.sin(2 * f * DER)], B = [H[0] + 100 * d[0] / d[1], 290], a = kir(Math.atan2(d[0], d[1]) / DER, y.q, 1); cam(ctx, [[120, 90], [120, 290], [120 + 200 * t, 290]]); normal(ctx, ...H, f * DER, 50, 50); etiket(ctx, `${f}°`, H[0] - 62, 208, TC.konum); isin(ctx, [[40, 190], H]);
        if (!o.hazir) { const g = oran(u, o); if (e != null) isin(ctx, [H, nokta(...H, 120, (f - e) * DER)], g); saydam(ctx, e == null ? 1 : 0.35, () => isin(ctx, [H, B, ...(a == null ? [] : [nokta(...B, 45, (-90 + a) * DER)])], g)); } lamba(ctx, 40, 190, 11);
        kalem(ctx, [[400, 350], [610, 350]], TC.cizgi, 2); for (const v of [1, 1.5, 2]) { kalem(ctx, [[nx(v), 344], [nx(v), 356]], TC.cizgi, 2); etiket(ctx, say(v), nx(v), 374, TC.soluk); } etiket(ctx, `*n* = ${say(y.q)}`, Math.min(nx(y.q), 580), 322, TC.hiz); tutamak(ctx, nx(y.q), 350, o.hazir ? o.nefes : 0, TC.hiz); return H;
      },
      okuma: (y, b) => [{ ad: "Kırma indisi *n*", deger: say(y.q), birim: "" }, { ad: "Yüzeye gelme açısı", deger: say(y.s.f), birim: "°" }, { ad: "Sınır açısı *c*", deger: b ? say(Math.asin(1 / y.q) / DER, 0) : "?", birim: "°" }] },
  ],
});
