// "Işığı yönlendir" oyunu (11. sınıf Optik, Düzlem Aynalar; web'e özel, 2026-12-24): yansıma noktası, dönen ayna, aynalı oda, açılı aynalar.
import { TC, kalem, etiket, alfaRenk, olcuDusey, olcuYatay, taraliBlok, bilye, saydam } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { otur } from "./coulombGame.js";
import { lamba, isin, ayna, normal, nokta, aciYay, izle, yakin, DER } from "../sahneler/_optik.js";
import { goruntuler } from "../sahneler/angledMirrors.js";

// ---------- Fizik ----------
export const yansimaNoktasi = (s) => s.L * s.a / (s.a + s.b);
/** Geliş d1 ve gidiş d2 birim yönleri → aynanın yatayla açısı (0–180°). */
export function aynaAcisi(P, M, T) { const b = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]); return [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; }, u = b(P, M), v = b(M, T); return (Math.atan2(-(u[1] + v[1]), u[0] + v[0]) / DER + 360) % 180; }
const X1 = 80, P1 = 80, Y1 = 340, MX = 250, MY = 225, HIZ = 520, boy = (nk) => nk.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - nk[i][0], q[1] - nk[i][1]), 0);
function yol1(y) { const s = y.s, S = [X1, Y1 - P1 * s.a], Q = [X1 + P1 * y.q, Y1], m = s.a / y.q, dx = Math.min((s.b + 0.6) / m, 7 - y.q); return [S, Q, [Q[0] + P1 * dx, Y1 - P1 * dx * m]]; }
const yol2 = (y) => { const F = Math.abs(2 * y.q - y.s.f) < 0.1; return [[56, MY], [MX, MY], nokta(MX, MY, F ? 158 : 175, 2 * y.q * DER)]; };
const U = 42, odaCoz = (s) => [aynaAcisi(s.S, s.M[0], s.M[1]), aynaAcisi(s.M[0], s.M[1], s.T)];
const yonS = (s) => { const L = Math.hypot(s.M[0][0] - s.S[0], s.M[0][1] - s.S[1]); return [(s.M[0][0] - s.S[0]) / L, (s.M[0][1] - s.S[1]) / L]; };
function oda(y) { const s = y.s, r = izle(s.S, yonS(s), s.M.map(([x, yy], i) => ({ x, y: yy, a: y.q[i] * DER, u: U })), s.D), k = yakin(r.nk, s.T), iyi = r.vuran.length >= 2 && k.d <= 17; return { nk: iyi ? [...k.nk.slice(0, -1), s.T] : r.nk, iyi }; }
const farkAci = (a, b) => { const d = Math.abs(a - b) % 180; return Math.min(d, 180 - d); };
const kacN = (q) => 360 / q - 1, tam = (q) => Math.abs(360 / q - Math.round(360 / q)) < 1e-6;
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Işığı yönlendir", formuller: ["Yansıma yasası: *i* = *r*", "Açılı aynalar: *n* = 360° / *α* − 1"],
  bolumler: [
    { ad: "Nokta", sayilar: [{ a: 2, b: 1, L: 6 }, { a: 1, b: 3, L: 6 }, { a: 2, b: 2, L: 5 }, { a: 3, b: 1, L: 4 }, { a: 1, b: 2, L: 4.5 }], gorev: "Işın aynanın neresine gelsin ki lambayı yaksın?", dugme: "GÖNDER", basari: "Lamba yandı!", kart: [230, 62, 270],
      ipucu: (s) => ["*i* = *r*: iki üçgen benzerdir", `*x* / ${say(s.a)} = (${say(s.L)} − *x*) / ${say(s.b)}`], cozum: (s) => `*x* / ${say(s.a)} = (${say(s.L)} − *x*) / ${say(s.b)},  *x* = ${nb(yansimaNoktasi(s), "m")}`, ilk: (s) => (Math.abs(yansimaNoktasi(s) - 2) < 0.2 ? 1 : 2),
      surukle: (y, px) => adimla((px - X1) / P1, 0.1, 0.3, y.s.L - 0.2), sure: (y) => { otur(y, yansimaNoktasi(y.s), 1, 0.06); return boy(yol1(y)) / HIZ; }, iyi: (y) => Math.abs(y.q - yansimaNoktasi(y.s)) <= 0.06, fark: (y) => (y.q < yansimaNoktasi(y.s) ? "Işın lambanın üstünden geçti" : "Işın lambanın altından geçti"),
      sahne(ctx, w, y, u, o) {
        const s = y.s, nk = yol1(y), T = [X1 + P1 * s.L, Y1 - P1 * s.b], Q = nk[1]; ayna(ctx, 40, Y1, 610, Y1, 1); kalem(ctx, [nk[0], [X1, Y1]], TC.soluk, 1.2, { kesik: [5, 5] }); kalem(ctx, [T, [T[0], Y1]], TC.soluk, 1.2, { kesik: [5, 5] }); etiket(ctx, nb(s.a, "m"), X1 - 8, (nk[0][1] + Y1) / 2, TC.cizgi, "trailing"); etiket(ctx, nb(s.b, "m"), T[0] + 10, (T[1] + Y1) / 2, TC.cizgi, "leading"); olcuYatay(ctx, 368, X1, T[0], TC.soluk); etiket(ctx, nb(s.L, "m"), T[0] + 18, 368, TC.soluk, "leading");
        normal(ctx, Q[0], Y1, 90 * DER, 0, 70); if (o.hazir) isin(ctx, nk.slice(0, 2), 1, { kesik: [6, 6], ince: true }); else isin(ctx, o.iyi ? [nk[0], Q, T] : nk, o.bitti ? 1 : u * HIZ / boy(nk)); lamba(ctx, ...nk[0], 11); lamba(ctx, ...T, 13, o.iyi ? 1 : 0); etiket(ctx, `*x* = ${nb(y.q, "m")}`, Q[0], 368, TC.hiz); if (o.hazir) tutamak(ctx, Q[0], Y1, o.nefes, TC.hiz); return T;
      },
      okuma: (y, b) => { const i = Math.atan2(y.q, y.s.a) / DER, g = Math.atan2(y.s.L - y.q, y.s.b) / DER; return [{ ad: "Yansıma noktası *x*", deger: say(y.q), birim: "m" }, { ad: "Gelme açısı *i*", deger: b ? say(i, 0) : "?", birim: "°" }, { ad: "Lamba için gereken *r*", deger: b ? say(g, 0) : "?", birim: "°" }]; } },
    { ad: "Döner ayna", sayilar: [{ f: 60 }, { f: 120 }, { f: 90 }, { f: 40 }, { f: 100 }], gorev: (s) => `Işını ${s.f}° saptır, lambaya ulaştır: aynayı döndür.`, dugme: "GÖNDER", basari: "Lamba yandı!", kart: [384, 250, 242],
      ipucu: () => ["Işın 2·*β* sapar", "*β* = sapma / 2"], cozum: (s) => `Sapma = 2·*β*  →  *β* = ${s.f}° / 2 = ${s.f / 2}°`, ilk: () => 5, surukle: (y, px, py) => { const a = (Math.atan2(MY - py, px - MX) / DER + 360) % 180; return adimla(a, 5, 5, 85); }, sure: (y) => boy(yol2(y)) / HIZ, iyi: (y) => Math.abs(2 * y.q - y.s.f) < 0.1, fark: (y) => `Işın ${2 * y.q}° saptı`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, nk = yol2(y), T = nokta(MX, MY, 172, s.f * DER), A = nokta(MX, MY, 70, y.q * DER), B = nokta(MX, MY, -70, y.q * DER); kalem(ctx, [[MX, MY], [MX + 170, MY]], TC.soluk, 1.4, { kesik: [6, 5] }); aciYay(ctx, MX, MY, 118, 0, s.f * DER, TC.soluk); etiket(ctx, `${s.f}°`, ...nokta(MX, MY, 142, s.f * DER / 2 - 0.1), TC.soluk); ayna(ctx, ...B, ...A, 1); aciYay(ctx, MX, MY, 46, 0, y.q * DER, TC.hiz); etiket(ctx, `*β* = ${y.q}°`, MX + 60, MY + 26, TC.hiz, "leading");
        lamba(ctx, ...T, 13, o.iyi ? 1 : 0); isin(ctx, nk, o.hazir ? (MX - 56) / boy(nk) : o.bitti ? 1 : Math.max(u * HIZ / boy(nk), 0.01)); lamba(ctx, 56, MY, 11); if (o.hazir) tutamak(ctx, ...A, o.nefes, TC.hiz); return T;
      },
      okuma: (y, b) => [{ ad: "Ayna açısı *β*", deger: String(y.q), birim: "°" }, { ad: "Gelme açısı *i*", deger: String(90 - y.q), birim: "°" }, { ad: "Sapma", deger: b ? String(2 * y.q) : "?", birim: "°" }] },
    { ad: "Aynalı oda", sayilar: [{ S: [40, 110], M: [[320, 110], [320, 300]], T: [560, 300], D: [[60, 190, 200, 28], [420, 190, 28, 80]] }, { S: [40, 305], M: [[300, 305], [200, 115]], T: [560, 235], D: [[420, 262, 24, 82]] }, { S: [40, 225], M: [[200, 225], [340, 115]], T: [540, 330], D: [[285, 215, 24, 110]] }, { S: [60, 80], M: [[60, 305], [330, 200]], T: [560, 320], D: [[250, 262, 30, 90]] }], gorev: "İki aynayı döndür, ışığı engelin çevresinden dolaştır.", dugme: "GÖNDER", basari: "Işık lambaya ulaştı!", kart: [400, 62, 226],
      ipucu: () => ["Önce 1. aynayı çöz", "Ayna iki ışınla eşit", "açı yapar (*i* = *r*)"], cozum: (s) => { const [a, b] = odaCoz(s); return `Yatayla açılar: 1. ayna ${say(a, 0)}°, 2. ayna ${say(b, 0)}°`; }, ilk: () => [80, 80],
      surukle: (y, px, py) => { const d = y.s.M.map(([a, b]) => Math.hypot(px - a, py - b)), i = d[0] < d[1] ? 0 : 1; if (d[i] < 8 || d[i] > 110) return y.q; const q = [...y.q]; q[i] = Math.round(Math.atan2(y.s.M[i][1] - py, px - y.s.M[i][0]) / DER + 360) % 180; return q; },
      sure: (y) => boy(oda(y).nk) / HIZ, iyi: (y) => oda(y).iyi, fark: () => "Işık lambaya ulaşmadı",
      sahne(ctx, w, y, u, o) {
        const s = y.s, { nk } = oda(y), L = boy(nk); for (const D of s.D) taraliBlok(ctx, ...D); lamba(ctx, ...s.T, 14, o.iyi ? 1 : 0); isin(ctx, nk, o.bitti ? 1 : (o.hazir ? Math.hypot(nk[1][0] - nk[0][0], nk[1][1] - nk[0][1]) + 46 : u * HIZ) / L); lamba(ctx, ...s.S, 11);
        s.M.forEach(([x, yy], i) => { const a = y.q[i] * DER, A = nokta(x, yy, U, a); ayna(ctx, ...nokta(x, yy, -U, a), ...A, 1); if (o.hazir) tutamak(ctx, ...A, o.nefes - 3, TC.hiz); etiket(ctx, `${i + 1}. ayna: ${y.q[i]}°`, x, yy + 54, TC.hiz); }); return s.T;
      },
      okuma: (y) => [{ ad: "1. ayna", deger: String(y.q[0]), birim: "°" }, { ad: "2. ayna", deger: String(y.q[1]), birim: "°" }] },
    { ad: "Görüntü sayısı", sayilar: [{ n: 3 }, { n: 5 }, { n: 2 }, { n: 7 }, { n: 8 }], gorev: (s) => `Tam ${s.n} görüntü oluşsun: aynanın açısını ayarla.`, dugme: "BAK", basari: "Tam istenen sayı!", kart: [400, 80, 226],
      ipucu: (s) => ["*n* = 360° / *α* − 1", `*α* = 360° / (${s.n} + 1)`], cozum: (s) => `*α* = 360° / (${s.n} + 1) = ${360 / (s.n + 1)}°`, ilk: () => 150, surukle: (y, px, py) => adimla((Math.atan2(MY - py, px - MX) / DER + 360) % 360, 5, 20, 180), sure: () => 1.2, iyi: (y) => Math.abs(360 / (y.s.n + 1) - y.q) < 0.1, fark: (y) => (tam(y.q) ? `${kacN(y.q)} görüntü oluştu` : `360° / ${y.q}° tam sayı değil`),
      sahne(ctx, w, y, u, o) {
        const a = y.q * DER, R = 100, A = nokta(MX, MY, 145, a), C = nokta(MX, MY, R, a / 2); kalem(ctx, Array.from({ length: 49 }, (_, i) => nokta(MX, MY, R, i * Math.PI / 24)), alfaRenk(TC.cizgi, 0.25), 1.2, { kesik: [4, 5] }); ayna(ctx, MX, MY, MX + 145, MY, 1); ayna(ctx, MX, MY, ...A, -1); aciYay(ctx, MX, MY, 40, 0, a, TC.hiz); etiket(ctx, `*α* = ${y.q}°`, MX + 160, MY + 4, TC.hiz, "leading"); bilye(ctx, ...C, 12);
        if (!o.hazir && tam(y.q)) { const L = goruntuler(y.q); L.forEach((q, i) => saydam(ctx, Math.min(Math.max(u * L.length / 1 - i, 0), 1), () => { bilye(ctx, ...nokta(MX, MY, R, q * DER), 11, TC.hiz, { dolu: false }); etiket(ctx, String(i + 1), ...nokta(MX, MY, R + 26, q * DER), TC.hiz); })); } if (o.hazir) tutamak(ctx, ...A, o.nefes, TC.hiz); return C;
      },
      okuma: (y, b) => [{ ad: "Açı *α*", deger: String(y.q), birim: "°" }, { ad: "360° / *α*", deger: say(360 / y.q), birim: "" }, { ad: "Görüntü sayısı", deger: b && tam(y.q) ? String(kacN(y.q)) : "?", birim: "" }] },
  ],
});
/** Sınama: doğru tahmine götüren sürükleme noktaları (bölüm sırası → noktalar). */
export const model = { suruk: { 2: (s) => odaCoz(s).map((a, i) => nokta(...s.M[i], 45, (a > 90 && s.M[i][1] < 150 ? a - 180 : a) * DER)) } };
