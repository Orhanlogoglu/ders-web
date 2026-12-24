// `scientistLine` (9. sınıf Fizik Bilimine Yön Verenler: zaman şeridi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "dogu", duration: 10 }, { name: "avrupa", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = (y) => 40 + 0.455 * (y - 900), V = f === "avrupa"; kalem(ctx, [[30, 210], [556, 210]], TC.cizgi, 3.4); for (let y = 900; y <= 2000; y += 100) { kalem(ctx, [[X(y), 204], [X(y), 216]], TC.cizgi, 1.8); if (y % 200 === 0 || y === 900) m(ctx, 1, `${y}`, X(y), 230, TC.soluk, "center", 13); } const L = [[965, 1040, "İbnülheysem", "ışık ve görme", "goz", 0, 88, 100], [1100, 1200, "Hazini", "duyarlı terazi", "terazi", 0, 150, 312], [1206, 1210, "Cezeri", "otomatik makineler", "otomat", 0, 210, 100], [1564, 1642, "Galileo", "teleskop, ölçüm", "teleskop", 1, 338, 312], [1643, 1727, "Newton", "hareket yasaları", "prizma", 1, 398, 100], [1879, 1955, "Einstein", "görelilik", "egrilik", 1, 508, 312]]; L.forEach(([a, b1, ad, is, r, v, cx, cy], i) => { if (v && !V) return; const n = i % 3, g = v === (V ? 1 : 0) ? e(0.26 * n, 0.26 * n + 0.16) : 0.45; saydam(ctx, g, () => { kalem(ctx, [[X(a), 210], [X(b1), 210]], TC.konum, 9); kalem(ctx, [[X((a + b1) / 2), cy < 200 ? 200 : 240], [cx, cy < 200 ? 176 : 262]], TC.konum, 1.6); resim(ctx, r, cx, cy + (cy < 200 ? -6 : -14), 10 * p, 0.6); }); m(ctx, g, ad, cx, cy + (cy < 200 ? 40 : 32), TC.konum, "center", 16); m(ctx, g, is, cx, cy + (cy < 200 ? 60 : 52), TC.cizgi, "center", 13); });
}
