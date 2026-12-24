// "Işığı kır" oyunu (11. sınıf Optik, Kırılma; web'e özel, 2026-12-24): Snell yasası, sınır açısı, dalgıca ışık.
import { TC, kalem, etiket, olcuDusey, olcuYatay, saydam } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { lamba, isin, normal, nokta, aciYay, DER } from "../sahneler/_optik.js";
import { kir, sinirAcisi, ortamAlani, yuzey } from "../sahneler/_kirilma.js";
const X = 210, Y = 220, U = 140, T3 = 4 / 3, SC = 92, Y3 = 205, X3 = 70;
const SIN = { 30: "0,5", 37: "0,6", 45: "0,71", 53: "0,8", 60: "0,87" };
export const gelme = (s) => kir(s.r, s.n, 1);
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Işığı kır", formuller: ["*n*₁·sin *i* = *n*₂·sin *r*", "sin *c* = *n*₂ / *n*₁", "sin 30° = 0,5;  sin 37° = 0,6", "sin 45° = 0,71;  sin 53° = 0,8;  sin 60° = 0,87"],
  bolumler: [
    { ad: "Gelme açısı", sayilar: [{ n: 1.6, r: 30, i: 53 }, { n: 1.33, r: 37, i: 53 }, { n: 1.41, r: 30, i: 45 }, { n: 1.2, r: 30, i: 37 }, { n: 1.73, r: 30, i: 60 }], gorev: "Işın alttaki lambaya ulaşsın: gelme açısını ayarla.", dugme: "GÖNDER", basari: "Lamba yandı!", kart: [384, 66, 242],
      ipucu: (s) => [`1·sin *i* = ${say(s.n)}·sin ${s.r}°`, `sin *i* = ${say(s.n)}·${SIN[s.r]} ≈ ${SIN[s.i]}`], cozum: (s) => `sin *i* = ${say(s.n)}·${SIN[s.r]} ≈ ${SIN[s.i]},  *i* = ${s.i}°`, ilk: () => 20, surukle: (y, px, py) => adimla(Math.atan2(X - px, Math.max(Y - py, 1)) / DER, 1, 0, 85), sure: (y) => otur(y, y.s.i, 1.2, 1.01), iyi: (y) => Math.abs(y.q - y.s.i) <= 1.01, fark: (y) => `Işın ${say(kir(y.q, 1, y.s.n), 0)}° ile kırıldı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, r = o.iyi ? s.r : kir(y.q, 1, s.n), A = nokta(X, Y, U, (90 + y.q) * DER), T = nokta(X, Y, U, (270 + s.r) * DER); ortamAlani(ctx, 12, Y, 616, 160); yuzey(ctx, 12, 628, Y); etiket(ctx, "hava", 24, Y - 22, TC.soluk, "leading"); etiket(ctx, `*n* = ${say(s.n)}`, 24, Y + 24, TC.hiz, "leading"); normal(ctx, X, Y, 90 * DER, 150, 140);
        aciYay(ctx, X, Y, 50, 90 * DER, (90 + y.q) * DER, TC.konum); etiket(ctx, `*i* = ${y.q}°`, X + 14, Y - 70, TC.konum, "leading"); aciYay(ctx, X, Y, 60, 270 * DER, (270 + s.r) * DER, TC.soluk); etiket(ctx, `${s.r}°`, ...nokta(X, Y, 88, (270 + s.r * 0.5) * DER), TC.soluk); lamba(ctx, ...T, 13, o.iyi ? 1 : 0); isin(ctx, [A, [X, Y], nokta(X, Y, U, (270 + r) * DER)], o.hazir ? 0.5 : o.bitti ? 1 : Math.max(0.01, Math.min(u / 1.2, 1))); lamba(ctx, ...A, 11); if (o.hazir) tutamak(ctx, ...A, 3 + o.nefes, TC.konum); return T;
      },
      okuma: (y, b) => [{ ad: "Gelme açısı *i*", deger: say(y.q), birim: "°" }, { ad: "Kırma indisi *n*", deger: say(y.s.n), birim: "" }, { ad: "Kırılma açısı *r*", deger: b ? say(kir(y.q, 1, y.s.n), 0) : "?", birim: "°" }] },
    { ad: "Sınır açısı", sayilar: [{ n: 2, c: 30 }, { n: 1.67, c: 37 }, { n: 1.25, c: 53 }, { n: 1.41, c: 45 }, { n: 1.15, c: 60 }], gorev: "Işık dışarı çıkamasın: yeten en küçük açıyı bul.", dugme: "GÖNDER", basari: "Tam sınır açısı!", kart: [384, 250, 242],
      ipucu: (s) => ["sin *c* = *n*₂ / *n*₁", `sin *c* = 1 / ${say(s.n)} ≈ ${SIN[s.c]}`], cozum: (s) => `sin *c* = 1 / ${say(s.n)} ≈ ${SIN[s.c]},  *c* = ${s.c}°`, ilk: () => 12, surukle: (y, px, py) => adimla(Math.atan2(X - px, Math.max(py - 160, 1)) / DER, 1, 0, 80), sure: (y) => otur(y, y.s.c, 1.2, 1.01), iyi: (y) => Math.abs(y.q - y.s.c) <= 1.01, fark: (y) => (y.q < y.s.c ? "Işığın bir kısmı dışarı çıktı" : "Daha küçük açı da yeter"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, Yk = 160, r = o.iyi ? 90 : kir(y.q, s.n, 1), A = nokta(X, Yk, U + 20, (270 - y.q) * DER), R = nokta(X, Yk, U + 10, (270 + y.q) * DER); ortamAlani(ctx, 12, Yk, 616, 222); yuzey(ctx, 12, 628, Yk); etiket(ctx, "hava", 24, Yk - 22, TC.soluk, "leading"); etiket(ctx, `*n* = ${say(s.n)}`, 24, Yk + 24, TC.hiz, "leading"); normal(ctx, X, Yk, 90 * DER, 170, 80); aciYay(ctx, X, Yk, 60, 270 * DER, (270 - y.q) * DER, TC.konum); etiket(ctx, `*i* = ${y.q}°`, X + 14, Yk + 96, TC.konum, "leading");
        const g = o.hazir ? 0 : o.bitti ? 1 : Math.min(u / 1.2, 1); if (o.hazir) isin(ctx, [A, [X, Yk]]); else { isin(ctx, [A, [X, Yk], R], g, { ince: r != null }); if (r != null) isin(ctx, [A, [X, Yk], nokta(X, Yk, r > 80 ? 180 : 95, (90 - r) * DER)], g); } lamba(ctx, ...A, 11); if (o.hazir) tutamak(ctx, ...A, 3 + o.nefes, TC.konum); return [X, Yk];
      },
      okuma: (y, b) => { const r = kir(y.q, y.s.n, 1); return [{ ad: "Gelme açısı *i*", deger: say(y.q), birim: "°" }, { ad: "Kırma indisi *n*₁", deger: say(y.s.n), birim: "" }, { ad: "Çıkış açısı", deger: !b ? "?" : r == null ? "çıkmaz" : say(r, 0), birim: !b || r != null ? "°" : "" }]; } },
    { ad: "Dalgıç", sayilar: [{ h: 1.2, d: 1.6 }, { h: 0.75, d: 1.2 }, { h: 0.9, d: 1.6 }, { h: 1.2, d: 0.8 }, { h: 0.6, d: 1.6 }], gorev: "Işık dalgıca ulaşsın: suya hangi noktadan girsin?", dugme: "GÖNDER", basari: "Dalgıç ışığı gördü!", kart: [384, 62, 242],
      ipucu: () => ["Havada 53°, suda 37°", "tan 53° = 4/3", "tan 37° = 3/4", "*x* = *h*·tan 53°"], cozum: (s) => `*x* = ${say(s.h)}·4/3 = ${nb(s.h * T3, "m")};  suda ${say(s.d)}·3/4 = ${nb(s.d * 0.75, "m")} daha`, ilk: (s) => (s.h < 0.7 ? 1.4 : 0.6), surukle: (y, px) => adimla((px - X3) / SC, 0.1, 0.1, y.s.h * T3 + y.s.d * 0.75), sure: (y) => otur(y, y.s.h * T3, 1.4, 0.06), iyi: (y) => Math.abs(y.q - y.s.h * T3) <= 0.06, fark: (y) => (y.q < y.s.h * T3 ? "Işın dalgıcın solundan geçti" : "Işın dalgıcın sağından geçti"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, L = s.h * T3 + s.d * 0.75, A = [X3, Y3 - SC * s.h], Q = [X3 + SC * y.q, Y3], i = Math.atan(y.q / s.h) / DER, r = kir(i, 1, T3), T = [X3 + SC * L, Y3 + SC * s.d], E = o.iyi ? T : [Q[0] + SC * s.d * Math.tan(r * DER), T[1]]; ortamAlani(ctx, 12, Y3, 616, 176); yuzey(ctx, 12, 628, Y3); normal(ctx, ...Q, 90 * DER, 44, 44); olcuDusey(ctx, 40, A[1], Y3, TC.soluk); etiket(ctx, nb(s.h, "m"), 8, Y3 - 14, TC.soluk, "leading"); olcuDusey(ctx, T[0] + 40, Y3, T[1], TC.soluk); etiket(ctx, nb(s.d, "m"), T[0] + 50, (Y3 + T[1]) / 2, TC.soluk, "leading"); etiket(ctx, "su: *n* = 4/3", 616, Y3 + 24, TC.hiz, "trailing");
        kalem(ctx, [[T[0], Y3], T], TC.soluk, 1.2, { kesik: [5, 5] }); olcuYatay(ctx, Y3 + 62, X3, Q[0], TC.konum); etiket(ctx, `*x* = ${nb(y.q, "m")}`, Math.max((X3 + Q[0]) / 2, 64), Y3 + 86, TC.konum); if (o.hazir) isin(ctx, [A, Q], 1, { kesik: [6, 6], ince: true }); else isin(ctx, [A, Q, E], o.bitti ? 1 : u / 1.4); lamba(ctx, ...A, 11); lamba(ctx, ...T, 12, o.iyi ? 1 : 0); if (o.hazir) tutamak(ctx, ...Q, o.nefes, TC.konum); return T;
      },
      okuma: (y, b) => { const i = Math.atan(y.q / y.s.h) / DER; return [{ ad: "Giriş noktası *x*", deger: say(y.q), birim: "m" }, { ad: "Gelme açısı *i*", deger: b ? say(i, 0) : "?", birim: "°" }, { ad: "Kırılma açısı *r*", deger: b ? say(kir(i, 1, T3), 0) : "?", birim: "°" }]; } },
  ],
});
