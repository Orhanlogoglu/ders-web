// Resimli dört seçenekli oyun bölümü: resme bak, birine dokun, düğmeye bas (9. sınıf Fizik Bilimi; web'e özel, 2026-12-24).
import { TC, etiket, ipucuYeri } from "../anim/teknikCizim.js";
import { kutucuk } from "../sahneler/_enerjiMavi.js";
import { resim } from "../sahneler/_bilim.js";
const KUTU = [0, 1, 2, 3].map((i) => [170 + 300 * (i % 2), 298 + 48 * Math.floor(i / 2)]);
const sec = (y, px, py) => { let e = y.q, d = 1e9; KUTU.forEach(([X, Y], i) => { const u = Math.hypot((px - X) / 2, py - Y); if (u < d) { d = u; e = i; } }); return d < 90 ? e : y.q; };
/** sayilar: [{ r: resim adı, m: metin, d: doğru sıra, n: ipucu, L?: seçenekler }]; L: bölümün ortak seçenekleri */
export const secBolum = ({ ad, L, sayilar, gorev, basari, yanlis }) => ({
  ad, sayilar, gorev, dugme: "SEÇ", basari, kart: [392, 60, 236], ipucu: (s) => [s.n], cozum: (s) => `${s.m}: ${(s.L ?? L)[s.d]}`,
  ilk: (s) => (s.d + 1 + (s.m.length % 3)) % 4, surukle: sec, sure: () => 0.9, iyi: (y) => y.q === y.s.d, fark: () => yanlis,
  sahne(ctx, w, y, u, o) {
    const s = y.s; resim(ctx, s.r, 250, 148, o.az ? 0.6 : performance.now() / 1000, 1.45); etiket(ctx, s.m, 320, 250, TC.konum);
    if (o.hazir) ipucuYeri(ctx, KUTU[1][0] - 110, 322, "Birine dokun");
    (s.L ?? L).forEach((t, i) => { const [X, Y] = KUTU[i], iyi = o.bitti && o.iyi && i === s.d, a = y.q === i || iyi, r = iyi ? TC.konum : a ? TC.ivme : TC.soluk; kutucuk(ctx, X - 142, Y - 20, 284, 40, r, a ? 0.4 : 0.1); etiket(ctx, t, X, Y + 1, a ? TC.cizgi : TC.soluk); });
    return KUTU[s.d];
  },
  okuma: () => [],
});
