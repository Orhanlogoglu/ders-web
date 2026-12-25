// Matematik oyunlarının ortak bölümleri (web'e özel, 2026-12-25): dört seçenekli soru ve kaydırmalı değer.
import { TC, etiket, ipucuYeri, kalem } from "../anim/teknikCizim.js";
import { kutucuk } from "../sahneler/_enerjiMavi.js";
import { yz } from "../sahneler/_mat.js";
export { yz, kes, us, dogru, uc, aralik } from "../sahneler/_mat.js";
const KUTU = [0, 1, 2, 3].map((i) => [170 + 300 * (i % 2), 272 + 56 * Math.floor(i / 2)]);
const sec = (y, px, py) => { let e = y.q, d = 1e9; KUTU.forEach(([X, Y], i) => { const u = Math.hypot((px - X) / 2, py - Y); if (u < d) { d = u; e = i; } }); return d < 90 ? e : y.q; };
/** sayilar: [{ m: büyük ifade, a?: üst satır, L: dört seçenek, d: doğru sıra, n: ipucu }] */
export const secMat = ({ ad, sayilar, gorev = "Doğru yanıtı seç.", basari = "Doğru!", yanlis }) => ({
  ad, sayilar, gorev, dugme: "SEÇ", basari, kart: [392, 60, 236], ipucu: (s) => [s.n], cozum: (s) => `${s.m} → ${s.L[s.d]}`,
  ilk: (s) => (s.d + 1 + (s.m.length % 3)) % 4, surukle: sec, sure: () => 0.6, iyi: (y) => y.q === y.s.d, fark: () => yanlis,
  sahne(ctx, w, y, u, o) {
    const s = y.s; if (s.a) yz(ctx, 1, s.a, 320, 112, TC.soluk, 21); yz(ctx, 1, s.m, 320, 170, TC.konum, s.m.length > 34 ? 23 : s.m.length > 22 ? 28 : 38);
    if (o.hazir) ipucuYeri(ctx, KUTU[1][0] - 110, 296, "Birine dokun");
    s.L.forEach((t, i) => { const [X, Y] = KUTU[i], iyi = o.bitti && o.iyi && i === s.d, a = y.q === i || iyi, r = iyi ? TC.konum : a ? TC.ivme : TC.soluk; kutucuk(ctx, X - 142, Y - 23, 284, 46, r, a ? 0.4 : 0.1); etiket(ctx, t, X, Y + 1, a ? TC.cizgi : TC.soluk); });
    return KUTU[s.d];
  },
  okuma: () => [],
});
